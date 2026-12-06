#!/usr/bin/env node
/**
 * Git Autopilot — SessionStart hook.
 * On every new Claude Code session:
 *   1. Reads .git/autopilot.json config (skip if missing or disabled)
 *   2. Auto-pulls latest changes from remote (with conflict auto-resolution)
 *   3. Switches to or creates the autopilot working branch
 * When the pull leaves unmerged paths behind (e.g. re-applying the autostash
 * conflicted), it warns on stdout and does neither the base-branch sync nor 3.
 * @module scripts/hooks/git-autopilot-session
 */

import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { parseJSON, readStdin, writeStdout } from '../utils/index.js';
import { createErrorHandler } from '../../lib/core/hook-utils.js';
import { atomicWriteJsonSync } from '../../lib/core/file.js';
import { autoResolveAll } from './git-autopilot-merge.js';
import { isAutopilotAllowed } from '../../lib/autopilot/repo-identity.js';
import { BUILTIN_WORKTREE_BRANCH_PREFIX, isSplitLimbBranch } from '../../lib/git/repo-identity.js';
import { resolveBaseBranch } from '../../lib/git/resolve-base.js';
import { gitPath } from '../../lib/git/git-dir.js';
import { isMainEntry } from './_main-entry.js';

// Throttle: skip `git pull` if a successful pull happened within this window.
// 5 minutes is aggressive enough to save ~800ms on every rapid-fire session
// restart while still picking up remote changes reasonably quickly in practice.
const PULL_THROTTLE_MS = 5 * 60 * 1000;

// The unmerged-path warning names at most this many files and counts the rest.
const MAX_NAMED_CONFLICTS = 5;

// -------------------------------------------------------------------------
// Helpers
// -------------------------------------------------------------------------

/**
 * Run git with argv-array (shell-free) and return trimmed stdout.
 *
 * @param {string[]} args
 * @param {object} [opts]
 * @returns {string}
 */
function gitRun(args, opts = {}) {
  return execFileSync('git', args, {
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'ignore'],
    ...opts,
  }).trim();
}

/**
 * Run git silently (no captured output); throws on non-zero exit.
 *
 * @param {string[]} args
 * @param {object} [opts]
 * @returns {void}
 */
function gitSilent(args, opts = {}) {
  execFileSync('git', args, { stdio: 'ignore', ...opts });
}

/**
 * Get the repo root via git rev-parse.
 * @returns {string|null}
 */
function getRepoRoot() {
  try {
    return gitRun(['rev-parse', '--show-toplevel']);
  } catch {
    return null;
  }
}

/**
 * Load .git/autopilot.json config.
 * @param {string} repoRoot
 * @returns {object|null} Parsed config or null if not found / disabled
 */
function loadConfig(repoRoot) {
  const configPath = gitPath(repoRoot, 'autopilot.json');
  if (!existsSync(configPath)) return null;
  try {
    const config = JSON.parse(readFileSync(configPath, 'utf-8'));
    return config.enabled === false ? null : config;
  } catch {
    return null;
  }
}

/**
 * Get the current git branch name.
 * @param {string} cwd
 * @returns {string}
 */
function getCurrentBranch(cwd) {
  try {
    return gitRun(['branch', '--show-current'], { cwd });
  } catch {
    return '';
  }
}

/**
 * Pull latest changes. Returns true if git exited 0 — which does NOT mean the
 * index is clean: git 2.51 exits 0 when re-applying the autostash conflicts
 * (measured 2026-12-06). `detectUnmerged` reads the index for that.
 * @param {string} cwd
 * @returns {boolean}
 */
function gitPull(cwd) {
  try {
    gitSilent(['pull', '--rebase', '--autostash'], { cwd });
    return true;
  } catch {
    return false;
  }
}

/**
 * Check whether a recent pull was made. Avoids redundant network round-trips
 * on rapid session restarts. Reads `lastPullAt` from `.git/autopilot.json`.
 *
 * @param {string} repoRoot
 * @returns {boolean} true if pull should be skipped (recent enough)
 */
function isPullThrottled(repoRoot) {
  try {
    const configPath = gitPath(repoRoot, 'autopilot.json');
    const config = JSON.parse(readFileSync(configPath, 'utf-8'));
    if (!config.lastPullAt) return false;
    const age = Date.now() - new Date(config.lastPullAt).getTime();
    return age < PULL_THROTTLE_MS;
  } catch {
    return false;
  }
}

/**
 * Persist the last-pull timestamp into `.git/autopilot.json`.
 * Errors are swallowed — throttling is advisory, not critical.
 *
 * Written atomically (tmp sibling + rename): this file is also the autopilot
 * CONFIG, so an in-place write torn part way (disk full, killed process) left
 * it unparseable and loadConfig() turned autopilot off for the repo without a
 * word. Exported for tests/hooks/git-autopilot-session-pull-timestamp.test.js.
 *
 * @param {string} repoRoot
 */
export function recordPullTimestamp(repoRoot) {
  try {
    const configPath = gitPath(repoRoot, 'autopilot.json');
    const config = JSON.parse(readFileSync(configPath, 'utf-8'));
    config.lastPullAt = new Date().toISOString();
    // The atomic writer creates missing parents; a hook must never create a
    // git directory, so write only into one that is already there.
    if (!existsSync(path.dirname(configPath))) return;
    atomicWriteJsonSync(configPath, config);
  } catch {
    // Ignore — throttling will fall back to pulling next time
  }
}

/**
 * Check whether git is currently in an active rebase state.
 * @param {string} cwd
 * @returns {boolean}
 */
function isRebaseInProgress(cwd) {
  try {
    const gitDir = gitRun(['rev-parse', '--git-dir'], { cwd });
    const rebaseMerge = path.join(cwd, gitDir, 'rebase-merge');
    const rebaseApply = path.join(cwd, gitDir, 'rebase-apply');
    return existsSync(rebaseMerge) || existsSync(rebaseApply);
  } catch {
    return false;
  }
}

/**
 * Tip of `refs/stash`, or '' when the repository has no stash.
 *
 * Read just before and just after the pull: a different tip afterwards is an
 * entry made during the pull — `--autostash` leaves its entry in the stash
 * list when re-applying it conflicts. `refs/stash` is shared by every worktree
 * of the repository, so a position such as `stash@{0}` holds only at this
 * moment; the SHA is the identity (tests/firewall/stash-ref-isolation.test.js).
 *
 * @param {string} cwd
 * @returns {string}
 */
function readStashTip(cwd) {
  try {
    return gitRun(['rev-parse', '--verify', '--quiet', 'refs/stash'], { cwd });
  } catch {
    return '';
  }
}

/**
 * Paths with unmerged index entries, each once, in index order.
 *
 * `ls-files --unmerged -z` is plumbing: NUL-terminated
 * `<mode> <object> <stage>\t<path>` records, one per stage, so a conflicted
 * path appears up to three times. A git failure reads as "none", which leaves
 * the hook doing exactly what it did before this check existed.
 *
 * @param {string} cwd
 * @returns {string[]}
 */
function listUnmergedPaths(cwd) {
  let raw;
  try {
    raw = gitRun(['ls-files', '--unmerged', '-z'], { cwd });
  } catch {
    return [];
  }
  const paths = new Set();
  for (const record of raw.split('\0')) {
    const tab = record.indexOf('\t');
    if (tab !== -1) paths.add(record.slice(tab + 1));
  }
  return [...paths];
}

/**
 * What the pull attempt left in the index: the unmerged paths, plus the stash
 * entry the pull made if it made one. null when nothing is unmerged.
 *
 * Reads the index instead of trusting the pull's exit code (see `gitPull`). A
 * rebase that is still stopped stays with the auto-resolve path
 * (`recoverFailedPull`): both ask the same `isRebaseInProgress`, so every state
 * belongs to exactly one of them.
 *
 * @param {string} cwd
 * @param {string} stashBefore `readStashTip` from just before the pull
 * @returns {{ files: string[], stash: string|null }|null} `stash` is the short
 *   SHA of the new entry, or null when `refs/stash` did not move
 */
function detectUnmerged(cwd, stashBefore) {
  const files = listUnmergedPaths(cwd);
  if (files.length === 0 || isRebaseInProgress(cwd)) return null;
  const stashAfter = readStashTip(cwd);
  if (!stashAfter || stashAfter === stashBefore) return { files, stash: null };
  let stash;
  try {
    stash = gitRun(['rev-parse', '--short', stashAfter], { cwd });
  } catch {
    stash = stashAfter.slice(0, 12);
  }
  return { files, stash };
}

/**
 * The warning, in the `[artibot:…]` banner shape. It states only what the hook
 * saw — which paths are unmerged, whether the pull exited 0, and the stash
 * entry made during the pull. Whether that entry holds every local change is
 * left for the person resolving to check, so the steps compare before dropping.
 *
 * @param {{ files: string[], stash: string|null, pulled: boolean }} unmerged
 * @returns {string}
 */
function pullConflictWarning({ files, stash, pulled }) {
  const named = files.slice(0, MAX_NAMED_CONFLICTS).map((f) => `\`${f}\``).join(', ');
  const rest = files.length - MAX_NAMED_CONFLICTS;
  const parts = [
    `[artibot:autopilot-pull-conflict — 세션 시작 자동 pull ${pulled ? '은 끝났지만' : '이 실패했고'}`
      + ` 인덱스에 해소되지 않은 충돌이 있습니다: ${named}${rest > 0 ? ` 외 ${rest}개` : ''}.`,
  ];
  if (stash) {
    parts.push(
      `로컬 변경이 보관된 곳: stash@{0} (${stash}) — 이번 pull 중에 새로 생긴 항목(--autostash).`,
      '할 일: ① 충돌 파일에서 양쪽 변경을 모두 살려 충돌 표시를 정리하고 `git add <파일>`'
        + ` ② \`git stash show -p ${stash}\` 와 대조해 로컬 변경이 빠짐없이 들어갔는지 확인`
        + ' ③ 손실이 없을 때만 `git stash drop` 으로 그 항목을 지우세요'
        + ' (번호는 다른 stash 가 쌓이면 밀리니 지우기 직전에 다시 확인).',
    );
  } else {
    parts.push('할 일: 충돌 파일에서 양쪽 변경을 모두 살려 충돌 표시를 정리하고 `git add <파일>`.');
  }
  parts.push('이번 세션은 기준 브랜치 병합과 autopilot 브랜치 전환을 건너뛰었습니다.]');
  return parts.join(' ');
}

/**
 * Merge new commits from the canonical base branch (e.g. `origin/master`)
 * into the current autopilot working branch. Solves the "another computer
 * pushed v4.7.5 to master, this computer's `artibot/master` never sees it"
 * problem: `git pull` only fetches `origin/<current-branch>`, so releases
 * pushed directly to the base branch from another machine are invisible
 * until the user manually merges.
 *
 * Behavior:
 *   - Only runs on autopilot branches (prefix-matched)
 *   - Skips when current branch IS the base branch
 *   - Verifies `origin/<base>` exists before merge attempt
 *   - On conflict: aborts the merge (workspace stays clean) and logs
 *
 * @param {string} cwd
 * @param {string} currentBranch
 * @param {object} config
 * @returns {{ merged: number, conflict: boolean }}
 */
function syncFromBaseBranch(cwd, currentBranch, config) {
  const branchPrefix = config.branchPrefix ?? 'artibot/';
  if (!currentBranch.startsWith(branchPrefix)) return { merged: 0, conflict: false };

  const base = resolveBaseBranch(cwd, config);
  if (!base || base === currentBranch) return { merged: 0, conflict: false };

  const remoteRef = base.startsWith('origin/') ? base : `origin/${base}`;
  try {
    gitSilent(['rev-parse', '--verify', '--quiet', remoteRef], { cwd });
  } catch {
    return { merged: 0, conflict: false };
  }

  let ahead;
  try {
    ahead = parseInt(gitRun(['rev-list', '--count', `HEAD..${remoteRef}`], { cwd }), 10);
  } catch {
    return { merged: 0, conflict: false };
  }
  if (!Number.isFinite(ahead) || ahead <= 0) return { merged: 0, conflict: false };

  try {
    gitSilent(['merge', remoteRef, '--no-edit', '--no-ff'], { cwd });
    return { merged: ahead, conflict: false };
  } catch {
    try { gitSilent(['merge', '--abort'], { cwd }); } catch { /* ignore */ }
    return { merged: 0, conflict: true };
  }
}

/**
 * Branch-name shape the hook is allowed to relocate HEAD away from.
 *
 * This is an allowlist by construction: only a name whose autopilot sibling
 * is derivable byte-for-byte (`main` → `artibot/main`) qualifies. A namespaced
 * branch (`ci/release-v4.46.0`, `release/1.2`, `chore/deps`) would have to be
 * rewritten into `artibot/ci-release-v4-46-0` — a lossy, collision-prone
 * mapping, and in practice those namespaces carry human landing flows that the
 * hook must not take over. Stating it as "which names may move" rather than
 * "which prefixes to skip" makes an unfamiliar prefix fail closed (stay put)
 * instead of fail open (relocate).
 *
 * Also rejects the empty string, i.e. detached HEAD, where the derived name
 * would be a bare `artibot/` that git refuses.
 */
const RELOCATABLE_BRANCH_NAME = /^[A-Za-z0-9_-]+$/;

/**
 * Ensure the autopilot branch exists and is checked out.
 * Creates from current HEAD if new.
 *
 * Two guards keep HEAD where the operator put it:
 *   - Direct-on-base: when the working branch IS the repo's base/default
 *     branch (e.g. `master`), we do NOT relocate onto an `artibot/<base>`
 *     sibling. Workflows that commit directly to the default branch would
 *     otherwise have HEAD silently yanked away on every SessionStart, risking
 *     commits landing on a stale sibling base.
 *   - Name allowlist: see {@link RELOCATABLE_BRANCH_NAME}.
 *   - Built-in worktree: a `worktree-*` branch belongs to whoever asked for
 *     the worktree (`/split` limbs, agent worktrees) and is the ref their own
 *     status/landing machinery reads by name. See below.
 *
 * @param {string} cwd
 * @param {string} branchPrefix
 * @param {string} currentBranch
 * @param {object} [config] - Parsed autopilot config (for base-branch resolution)
 * @returns {string} Name of the branch switched to (or current if already correct)
 */
function ensureAutopilotBranch(cwd, branchPrefix, currentBranch, config) {
  if (currentBranch.startsWith(branchPrefix)) return currentBranch;

  // Only branch names the hook may take over — everything else stays put.
  if (!RELOCATABLE_BRANCH_NAME.test(currentBranch)) return currentBranch;

  // A branch the built-in worktree provider created stays put. The name gate
  // above cannot catch these: `worktree-<name>` is pure `[A-Za-z0-9_-]`, so
  // it is mechanically derivable and passes. But derivability is not
  // ownership — whoever asked for the worktree owns that branch, and several
  // readers resolve it BY NAME, so an `artibot/` prefix silently orphans it.
  //
  // Two measured relocations on 2026-09-04, which is why the rule is the
  // PREFIX and not just the limb predicate:
  //   - `/split` limbs: a full-repo `vitest` run fired this hook inside four
  //     `/split` worktrees and moved all four. `isSplitLimbBranch` then
  //     rejected the moved name, so `/split status` showed no limbs and
  //     `land` reported `no-commits` on finished work (gotchas #18, #22).
  //   - Agent worktrees, in a LIVE `claude -p` run with no test involved:
  //     reflog 14:42:38 "moving from worktree-agent-a3725b933da90230d to
  //     artibot/worktree-agent-a3725b933da90230d". Limb-only was too narrow.
  //
  // `isSplitLimbBranch` is subsumed by the prefix today (every limb branch
  // starts with it) and is kept deliberately: it names WHY limbs must not
  // move, and `tests/firewall/split-branch-prefix-guard.test.js` pins the tie
  // to the module that owns the naming, so a future narrowing of the prefix
  // cannot silently drop limbs. Both are asked here rather than folded into
  // RELOCATABLE_BRANCH_NAME: that regex answers "is this name derivable", and
  // a second copy of the worktree shape would drift from repo-identity.js.
  if (isSplitLimbBranch(currentBranch)) return currentBranch;
  if (currentBranch.startsWith(BUILTIN_WORKTREE_BRANCH_PREFIX)) return currentBranch;

  // Stay put when already on the canonical base/default branch.
  const base = resolveBaseBranch(cwd, config);
  const baseLocal = base && base.startsWith('origin/') ? base.slice('origin/'.length) : base;
  if (baseLocal && currentBranch === baseLocal) return currentBranch;

  const autopilotBranch = `${branchPrefix}${currentBranch}`;

  try {
    // Check if branch already exists
    gitSilent(
      ['show-ref', '--verify', '--quiet', `refs/heads/${autopilotBranch}`],
      { cwd }
    );
    // Branch exists — switch to it
    gitSilent(['checkout', autopilotBranch], { cwd });
  } catch {
    // Branch does not exist — create from current HEAD
    gitSilent(['checkout', '-b', autopilotBranch], { cwd });
  }

  return autopilotBranch;
}

// -------------------------------------------------------------------------
// Step 1 — pull
// -------------------------------------------------------------------------

/**
 * A failed pull: attempt conflict auto-resolution only when a rebase is in
 * progress. Moved out of main() unchanged on 2026-12-06 (same checks, same
 * order, same messages) so main() could take the unmerged check.
 *
 * @param {string} repoRoot
 * @param {(msg: string) => void} log
 */
function recoverFailedPull(repoRoot, log) {
  if (!isRebaseInProgress(repoRoot)) {
    log('git pull failed (no rebase in progress) — skipping conflict resolution');
  } else {
    log('git pull failed — attempting conflict auto-resolution');
    const { results, allResolved } = autoResolveAll(repoRoot);
    if (allResolved && results.length > 0) {
      log(`Auto-resolved ${results.length} conflict(s)`);
      try {
        gitSilent(['rebase', '--continue'], { cwd: repoRoot });
      } catch {
        log('rebase --continue failed — manual resolution may be required');
        gitSilent(['rebase', '--abort'], { cwd: repoRoot });
      }
    } else if (!allResolved) {
      const unresolved = results.filter((r) => !r.resolved).map((r) => r.filePath);
      log(`Could not auto-resolve: ${unresolved.join(', ')} — manual resolution required`);
    } else {
      // rebase in progress but no conflicted files — abort stale rebase
      log('Rebase in progress but no conflicts found — aborting stale rebase');
      gitSilent(['rebase', '--abort'], { cwd: repoRoot });
    }
  }
}

/**
 * Pull, then sync from the base branch — the sync only when the pull left no
 * unmerged path behind.
 *
 * The timestamp is recorded whether or not the pull succeeded (the throttle
 * protects against repeated attempts, which cost ~800ms each) — with one
 * exception: a pull that leaves unmerged paths does not arm the throttle.
 * Otherwise the next session inside the window skips the pull, never checks,
 * and Step 2 moves HEAD with the conflict in tow (measured 2026-12-06). The
 * retry is cheap: git refuses a pull on an unmerged index before fetching
 * (exit 128, no fetch spawned; measured on 2.51), and then the check reports
 * the conflict again.
 *
 * @param {string} repoRoot
 * @param {string} currentBranch
 * @param {object} config
 * @param {(msg: string) => void} log
 * @returns {{ files: string[], stash: string|null, pulled: boolean }|null}
 *   what the pull left unmerged, or null when nothing is
 */
function pullAndSync(repoRoot, currentBranch, config, log) {
  const stashBefore = readStashTip(repoRoot);
  const pulled = gitPull(repoRoot);
  let unmerged = null;
  try {
    if (!pulled) recoverFailedPull(repoRoot, log);
    unmerged = detectUnmerged(repoRoot, stashBefore);
  } finally {
    // `finally`, so a throw from the auto-resolve path is still throttled, as before.
    if (!unmerged) recordPullTimestamp(repoRoot);
  }
  if (unmerged) return { ...unmerged, pulled };

  if (pulled) {
    log(`Pulled latest changes on "${currentBranch}"`);
    const sync = syncFromBaseBranch(repoRoot, currentBranch, config);
    if (sync.merged > 0) {
      log(`Merged ${sync.merged} commit(s) from base branch into "${currentBranch}"`);
    } else if (sync.conflict) {
      log('Base-branch sync had conflicts — aborted; resolve manually with `git merge origin/<base>`');
    }
  }
  return null;
}

/**
 * Report what the pull left unmerged: one stderr line, and one stdout JSON for
 * the dispatcher to merge (`_dispatcher-utils.js#mergeResults`).
 *
 * `additionalContext` reaches the model and is concatenated across handlers.
 * `systemMessage` is for the user; mergeResults keeps only the LAST value of a
 * top-level key, and no other SessionStart handler writes this one (pinned by
 * tests/hooks/git-autopilot-session-pull-conflict.test.js), so nothing is lost.
 *
 * @param {{ files: string[], stash: string|null, pulled: boolean }} unmerged
 * @param {(msg: string) => void} log
 */
function reportUnmerged(unmerged, log) {
  const { files, stash, pulled } = unmerged;
  log(`${pulled ? 'git pull exited 0 but' : 'after the failed git pull,'} ${files.length} path(s) are unmerged: `
    + `${files.slice(0, MAX_NAMED_CONFLICTS).join(', ')}${stash ? ` (new stash entry ${stash})` : ''}`
    + ' — skipping base-branch sync and autopilot branch switch');
  const text = pullConflictWarning(unmerged);
  writeStdout({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
    systemMessage: text,
  });
}

// -------------------------------------------------------------------------
// Main
// -------------------------------------------------------------------------

export async function main() {
  const raw = await readStdin();
  const hookData = parseJSON(raw) ?? {};

  const repoRoot = getRepoRoot();
  if (!repoRoot) return; // Not a git repo — skip silently

  // Capture-only gate: do not auto-pull, branch-switch, or modify config
  // in repos outside the allowlist. Learning capture remains unaffected.
  if (!isAutopilotAllowed(repoRoot)) return;

  const config = loadConfig(repoRoot);
  if (!config) return; // Autopilot disabled or not set up

  const currentBranch = getCurrentBranch(repoRoot);
  const log = (msg) => process.stderr.write(`[artibot:git-autopilot-session] ${msg}\n`);

  // Step 1: Auto-pull (throttled — skip if last pull attempt was within PULL_THROTTLE_MS).
  if (config.autoPullOnSession && !isPullThrottled(repoRoot)) {
    const unmerged = pullAndSync(repoRoot, currentBranch, config, log);
    if (unmerged) {
      // Report and stop: Step 2 must not run on an unmerged index. Measured
      // 2026-12-06 on git 2.51: `checkout -b artibot/<b>` succeeds and carries
      // the conflict onto the new branch; `checkout <existing>` refuses and
      // the `checkout -b` fallback then throws.
      reportUnmerged(unmerged, log);
      return;
    }
  }

  // Step 2: Ensure autopilot branch
  const branchPrefix = config.branchPrefix ?? 'artibot/';
  const activeBranch = ensureAutopilotBranch(repoRoot, branchPrefix, currentBranch, config);
  if (activeBranch !== currentBranch) {
    log(`Switched to autopilot branch "${activeBranch}"`);
  }

  // hookData is unused; the only stdout this hook writes is reportUnmerged's.
  void hookData;
}

// Direct-run guard: importing this module (tests, or anything reaching for
// `git-autopilot-merge.js` through here) must not execute a real SessionStart —
// main() blocks on stdin and, past its gates, relocates HEAD (`checkout`) and
// rewrites history (`pull --rebase`, `merge`). Production is unaffected:
// `_sessionstart-dispatcher.js` spawns this file as argv[1].
if (isMainEntry(import.meta.url)) {
  main().catch(createErrorHandler('git-autopilot-session', { exit: true }));
}
