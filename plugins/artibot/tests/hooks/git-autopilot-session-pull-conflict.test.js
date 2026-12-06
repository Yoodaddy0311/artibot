/**
 * git-autopilot-session.js — when the session-start pull leaves unmerged
 * paths, the hook must say so on stdout (for the model and the user) and must
 * not go on to merge the base branch or switch branches.
 *
 * INCIDENT 2026-12-06 22:55 KST (measured by the /team leader and the main
 * session, not here): the hook's `git pull --rebase --autostash`
 * fast-forwarded d1f189b2 -> 32c05a90; re-applying the autostash conflicted in
 * plugins/artibot/CHANGELOG.md (UU); git 2.51.0.windows.1 exited 0; the hook
 * wrote "Pulled latest changes" to stderr and nothing to stdout. The local
 * edit was left in the stash list as an `autostash` entry. The first case
 * below rebuilds that shape; on the unfixed hook it saw exactly that — exit 0,
 * `UU notes.md`, one `autostash` entry, empty stdout.
 *
 * HOW. The real hook is spawned the way the SessionStart dispatcher spawns it,
 * with its cwd inside a throwaway repository: a bare origin, plus a seed clone
 * that pushes a line into the spot the local clone then edits without
 * committing. fixtures/count-git-spawns.mjs logs every git process the hook
 * starts, so "no merge, no checkout" is read from that argv log rather than
 * inferred from the end state.
 *
 * THE ALLOWLIST GATE is passed the way bash-risk-guard-identity.test.js passes
 * it: a sandbox HOME whose autopilot-allowlist.json lists Owner/Proj, and an
 * origin URL of https://github.com/Owner/Proj.git. `url.<bare>.insteadOf`
 * points the fetch at the bare repository, and GIT_ALLOW_PROTOCOL=file turns a
 * fetch that escaped the rewrite into a failure instead of a network request.
 * Every inherited GIT_* variable is dropped, so a git hook running this suite
 * (GIT_DIR, GIT_INDEX_FILE, ...) cannot aim these commands at the real repo.
 *
 * WHAT THIS FILE CANNOT SEE (rules §9):
 *   - Other git versions. The hook reads the index instead of trusting the
 *     exit code, but "exit 0 on a conflicted autostash" was observed on 2.51.
 *   - Whether the host shows `systemMessage` or `additionalContext` for
 *     SessionStart. That needs a live session.
 *   - A conflict that appears while an earlier CLEAN pull holds the 5-minute
 *     throttle (say, a manual merge): that session does not pull, so it does
 *     not check either (pinned in git-autopilot-session.test.js). A pull that
 *     leaves unmerged paths does not arm the throttle — covered below.
 *   - A rebase that stops part way (the auto-resolve path), which this change
 *     leaves alone (also pinned in git-autopilot-session.test.js).
 */

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { loadDispatchTable } from '../../lib/dispatcher/dispatch-table-loader.js';

// Every case builds three repositories and starts at least one hook process.
vi.setConfig({ testTimeout: 120_000, hookTimeout: 120_000 });

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const HOOK = path.join(PLUGIN_ROOT, 'scripts', 'hooks', 'git-autopilot-session.js');
const COUNTER = path.join(PLUGIN_ROOT, 'tests', 'hooks', 'fixtures', 'count-git-spawns.mjs');
const COUNTER_URL = `file://${COUNTER.split(path.sep).join('/')}`;
const REMOTE_URL = 'https://github.com/Owner/Proj.git';
const NOTES = ['# notes', 'one', 'two', 'three', 'four', ''].join('\n');

let base;
let env;
let hookRuns = 0;

/** Run git in `cwd`. stderr is captured so a failed setup step says why. */
function git(cwd, args) {
  return execFileSync('git', args, {
    cwd, env, encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true,
  }).trim();
}

/** git(), but '' instead of a throw — for refs that may not exist. */
function gitOr(cwd, args) {
  try {
    return git(cwd, args);
  } catch {
    return '';
  }
}

/** Insert `line` after the line "two" of `file`. */
function insertAfterTwo(file, line) {
  const lines = readFileSync(file, 'utf-8').split('\n');
  lines.splice(lines.indexOf('two') + 1, 0, line);
  writeFileSync(file, lines.join('\n'));
}

beforeAll(() => {
  base = mkdtempSync(path.join(os.tmpdir(), 'artibot-ap-pull-conflict-'));
  const home = path.join(base, 'home');
  mkdirSync(path.join(home, '.claude', 'artibot'), { recursive: true });
  writeFileSync(
    path.join(home, '.claude', 'artibot', 'autopilot-allowlist.json'),
    JSON.stringify({ version: 1, repos: ['Owner/Proj'] }),
    'utf-8',
  );
  env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_'))),
    HOME: home,
    USERPROFILE: home,
    GIT_AUTHOR_NAME: 'pull-conflict-test',
    GIT_AUTHOR_EMAIL: 'pull-conflict-test@example.invalid',
    GIT_COMMITTER_NAME: 'pull-conflict-test',
    GIT_COMMITTER_EMAIL: 'pull-conflict-test@example.invalid',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_ALLOW_PROTOCOL: 'file',
    GIT_TERMINAL_PROMPT: '0',
  };
  delete env.ARTIBOT_STATE_DIR;
  delete env.ARTIBOT_STATE_DIR_HOME;
  delete env.CLAUDE_PLUGIN_ROOT;
});

afterAll(() => {
  try {
    rmSync(base, { recursive: true, force: true });
  } catch { /* best effort */ }
});

/**
 * A bare origin, a seed clone, and the clone under test (`local`) on `branch`.
 *
 * The seed pushes `UPSTREAM` after line "two" of every file in `files` on
 * `branch`; with `mainAhead` it also pushes an unrelated commit to `main`, so
 * an autopilot branch has base commits to merge. `localEdit` is then applied
 * to `local` WITHOUT a commit — the state the session hook pulls into:
 *   'same-spot' — `LOCAL` after line "two" of the same files (autostash conflicts)
 *   'elsewhere' — a new last line in other.md (autostash re-applies cleanly)
 *
 * @param {{ branch: string, files?: string[], localEdit?: 'same-spot'|'elsewhere', mainAhead?: boolean }} opts
 * @returns {{ local: string, gitDir: string }}
 */
function scenario({ branch, files = ['notes.md'], localEdit = 'same-spot', mainAhead = false }) {
  const dir = mkdtempSync(path.join(base, 'repo-'));
  const origin = path.join(dir, 'origin.git');
  const seed = path.join(dir, 'seed');
  git(dir, ['init', '-q', '--bare', '-b', 'main', origin]);
  git(dir, ['clone', '-q', origin, seed]);
  for (const f of files) writeFileSync(path.join(seed, f), NOTES);
  writeFileSync(path.join(seed, 'other.md'), 'other\n');
  git(seed, ['add', '.']);
  git(seed, ['commit', '-qm', 'init']);
  git(seed, ['push', '-q', 'origin',
    'HEAD:refs/heads/main', 'HEAD:refs/heads/develop', 'HEAD:refs/heads/artibot/develop']);

  const local = mkdtempSync(path.join(dir, 'local-'));
  git(dir, ['clone', '-q', origin, local]);
  git(local, ['remote', 'set-url', 'origin', REMOTE_URL]);
  git(local, ['config', `url.${origin.split(path.sep).join('/')}.insteadOf`, REMOTE_URL]);
  if (branch !== 'main') git(local, ['checkout', '-q', '-b', branch, '--track', `origin/${branch}`]);
  const gitDir = path.resolve(local, git(local, ['rev-parse', '--git-dir']));
  writeFileSync(
    path.join(gitDir, 'autopilot.json'),
    JSON.stringify({ enabled: true, autoPullOnSession: true, branchPrefix: 'artibot/' }, null, 2),
  );

  git(seed, ['checkout', '-q', '-B', branch, `origin/${branch}`]);
  for (const f of files) insertAfterTwo(path.join(seed, f), 'UPSTREAM');
  git(seed, ['commit', '-qam', 'upstream edit']);
  git(seed, ['push', '-q', 'origin', `HEAD:refs/heads/${branch}`]);
  if (mainAhead) {
    git(seed, ['checkout', '-q', '-B', 'main', 'origin/main']);
    writeFileSync(path.join(seed, 'main-only.md'), 'main only\n');
    git(seed, ['add', 'main-only.md']);
    git(seed, ['commit', '-qm', 'main ahead']);
    git(seed, ['push', '-q', 'origin', 'HEAD:refs/heads/main']);
  }

  if (localEdit === 'same-spot') {
    for (const f of files) insertAfterTwo(path.join(local, f), 'LOCAL');
  } else {
    writeFileSync(path.join(local, 'other.md'), 'other\nlocal tail\n');
  }
  return { local, gitDir };
}

/**
 * Spawn the hook in `local` with an empty SessionStart payload; report what it
 * printed and every git command it ran (argv joined by spaces).
 *
 * @param {string} local
 * @returns {{ status: number|null, stdout: string, stderr: string, gitCalls: string[] }}
 */
function runHook(local) {
  hookRuns += 1;
  const log = path.join(base, `git-spawns-${hookRuns}.log`);
  const out = spawnSync(process.execPath, ['--import', COUNTER_URL, HOOK], {
    cwd: local,
    input: '{}',
    env: { ...env, GIT_SPAWN_LOG: log },
    encoding: 'utf-8',
    windowsHide: true,
    timeout: 60_000,
  });
  const gitCalls = existsSync(log)
    ? readFileSync(log, 'utf-8').split('\n').filter(Boolean).map((line) => JSON.parse(line).join(' '))
    : [];
  return { status: out.status, stdout: out.stdout, stderr: out.stderr, gitCalls };
}

const branchOf = (local) => git(local, ['branch', '--show-current']);

/** Unmerged paths, each once (`ls-files --unmerged` lists one line per stage). */
const unmergedPaths = (local) => [...new Set(
  git(local, ['ls-files', '--unmerged']).split('\n').filter(Boolean).map((line) => line.split('\t')[1]),
)];

/** Every stash entry, newest first, as full SHAs — [] when refs/stash does not exist. */
const stashShas = (local) => gitOr(local, ['reflog', 'show', '--format=%H', 'refs/stash'])
  .split('\n').filter(Boolean);

/** The hook's stdout JSON, or {} when it printed nothing. */
const parsed = (r) => (r.stdout ? JSON.parse(r.stdout) : {});
const contextOf = (r) => parsed(r).hookSpecificOutput?.additionalContext ?? '';

describe('a session-start pull that leaves unmerged paths', () => {
  it('warns on stdout naming the file and the stash entry this pull made (2026-12-06 shape: fast-forward on the base branch)', () => {
    const { local } = scenario({ branch: 'main' });
    const r = runHook(local);

    expect(r.status).toBe(0);
    expect(r.stdout, 'nothing on stdout is the silent pre-fix behaviour').not.toBe('');
    const out = parsed(r);
    const ctx = contextOf(r);
    const [stash] = stashShas(local);
    const short = git(local, ['rev-parse', '--short', stash]);
    expect(out.hookSpecificOutput.hookEventName).toBe('SessionStart');
    expect(ctx).toMatch(/^\[artibot:autopilot-pull-conflict — /);
    expect(ctx).toContain('`notes.md`');
    expect(ctx).toContain(`stash@{0} (${short})`);
    expect(ctx).toContain('git stash drop');
    // The same line reaches the user; no other SessionStart handler writes
    // systemMessage (pinned at the end of this file).
    expect(out.systemMessage).toBe(ctx);

    // (b) HEAD stays, (c) the stash entry survives, and the conflict is left
    // for a person to resolve.
    expect(branchOf(local)).toBe('main');
    expect(stashShas(local)).toEqual([stash]);
    expect(unmergedPaths(local)).toEqual(['notes.md']);
    // The pull really ran — the warning is not about a pull that never happened.
    expect(git(local, ['log', '-1', '--format=%s'])).toBe('upstream edit');
    // stderr must not report the pull as a plain success.
    expect(r.stderr).not.toContain('Pulled latest changes');
    expect(r.stderr).toContain('unmerged');
  });

  it('does not switch a relocatable branch to its artibot/ sibling while paths are unmerged', () => {
    // On an unmerged index `git checkout -b artibot/develop` still succeeds and
    // carries the conflict along (measured on git 2.51 before this fix).
    const { local } = scenario({ branch: 'develop' });
    const r = runHook(local);

    expect(branchOf(local)).toBe('develop');
    expect(r.gitCalls.filter((c) => c.startsWith('checkout'))).toEqual([]);
    expect(gitOr(local, ['branch', '--list', 'artibot/*'])).toBe('');
    expect(r.stderr).not.toContain('Switched to autopilot branch');
    expect(contextOf(r)).toContain('`notes.md`');
  });

  it('does not merge the base branch into an autopilot branch while paths are unmerged', () => {
    // Before this fix the merge was refused (exit 128) and the hook logged
    // "Base-branch sync had conflicts — aborted", blaming a merge it never made.
    const { local } = scenario({ branch: 'artibot/develop', mainAhead: true });
    const r = runHook(local);

    expect(r.gitCalls.filter((c) => c.startsWith('merge'))).toEqual([]);
    expect(r.stderr).not.toContain('Base-branch sync had conflicts');
    expect(branchOf(local)).toBe('artibot/develop');
    expect(unmergedPaths(local)).toEqual(['notes.md']);
    expect(contextOf(r)).toContain('`notes.md`');
  });

  it('names at most five conflicted files and counts the rest', () => {
    const files = ['f1.md', 'f2.md', 'f3.md', 'f4.md', 'f5.md', 'f6.md', 'f7.md'];
    const { local } = scenario({ branch: 'main', files });
    const r = runHook(local);
    const ctx = contextOf(r);

    expect(unmergedPaths(local)).toEqual(files);
    for (const f of files.slice(0, 5)) expect(ctx).toContain(`\`${f}\``);
    expect(ctx).not.toContain('`f6.md`');
    expect(ctx).toContain('외 2개');
  });

  it('does not let a conflicted pull arm the throttle: the very next session pulls, warns without a stash it did not make, and stays put', () => {
    // Measured before this rule existed: a second session inside the 5-minute
    // throttle skipped the pull, so it never checked, and Step 2 moved
    // `develop` to `artibot/develop` with the conflict in tow. git refuses a
    // pull on an unmerged index before fetching (exit 128, no fetch spawned),
    // so retrying every session costs no network.
    const { local, gitDir } = scenario({ branch: 'develop' });
    runHook(local);
    const [stash] = stashShas(local);
    expect(JSON.parse(readFileSync(path.join(gitDir, 'autopilot.json'), 'utf-8')).lastPullAt).toBeUndefined();

    const r = runHook(local);
    const ctx = contextOf(r);

    expect(r.gitCalls).toContain('pull --rebase --autostash');
    expect(r.stderr).toContain('git pull failed');
    expect(ctx).toContain('`notes.md`');
    expect(ctx).toContain('pull 이 실패');
    expect(ctx).not.toContain('stash@{');
    expect(branchOf(local)).toBe('develop');
    expect(r.gitCalls.filter((c) => c.startsWith('checkout'))).toEqual([]);
    expect(stashShas(local)).toEqual([stash]);
  });

  it('stays silent on stdout when the autostash re-applies cleanly (unchanged path)', () => {
    const { local, gitDir } = scenario({ branch: 'main', localEdit: 'elsewhere' });
    const r = runHook(local);

    expect(r.status).toBe(0);
    expect(r.stdout).toBe('');
    expect(r.stderr).toContain('Pulled latest changes on "main"');
    expect(git(local, ['log', '-1', '--format=%s'])).toBe('upstream edit');
    expect(unmergedPaths(local)).toEqual([]);
    expect(stashShas(local)).toEqual([]);
    expect(git(local, ['status', '--porcelain'])).toBe('M other.md');
    const config = JSON.parse(readFileSync(path.join(gitDir, 'autopilot.json'), 'utf-8'));
    expect(config.lastPullAt).toEqual(expect.any(String));
  });
});

describe('the user-facing channel', () => {
  // mergeResults (scripts/hooks/_dispatcher-utils.js) concatenates
  // additionalContext across handlers but keeps only the LAST value of any
  // other top-level key, so systemMessage is safe to write only while no other
  // SessionStart handler writes it. This reads each handler's own source; it
  // cannot see the key built at runtime or written by a module a handler imports.
  it('is written by no other SessionStart handler', () => {
    const handlers = loadDispatchTable('SessionStart');
    expect(handlers.length).toBeGreaterThan(5);
    const writers = handlers
      .filter((h) => readFileSync(h.script, 'utf-8').includes('systemMessage'))
      .map((h) => h.name);
    expect(writers).toEqual(['git-autopilot-session']);
  });
});
