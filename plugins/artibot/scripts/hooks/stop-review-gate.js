#!/usr/bin/env node
/**
 * Stop hook — Review Gate.
 * Analyzes recent changes for quality issues before session ends.
 * Checks: bracket mismatch, pattern violations, sensitive files, missing tests.
 * @module scripts/hooks/stop-review-gate
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { atomicWriteSync, getPluginRoot, parseJSON, readStdin, writeStdout } from '../utils/index.js';
import { createErrorHandler, hasExtension, isArtibotRepo, isSkippablePath } from '../../lib/core/hook-utils.js';
import { getHeadSha, getRepoRoot } from '../../lib/git/repo-root-cache.js';
import { GATE_FILES, payloadCwdOf, treeGateDir } from '../../lib/project-state/gate-markers.js';
import { isMainEntry } from './_main-entry.js';

const HOOK_NAME = 'stop-review-gate';
// The loop-guard memory is per WORKING TREE and lives in the project's store
// (`<store>/gates/trees/<tree>/`, see lib/project-state/gate-markers.js), not in
// the plugin root: that directory is shared by every project and replaced on
// every plugin update. A tree rather than a session because the fingerprint
// describes a tree's state — scoping it by session would make each new session
// block once more over an unchanged state.
const STATE_FILE = GATE_FILES.reviewGateFingerprint;
const log = (msg) => process.stderr.write(`[artibot:${HOOK_NAME}] ${msg}\n`);

const CODE_EXTENSIONS = new Set([
  '.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs',
  '.py', '.rb', '.go', '.java', '.cs', '.php', '.rs',
]);

const TEST_EXTENSIONS = new Set(['.js', '.ts', '.mjs', '.jsx', '.tsx']);

const SENSITIVE_PATTERNS = [
  /\.env($|\.)/i, /credentials/i, /\.pem$/i, /\.key$/i,
  /\.p12$/i, /\.pfx$/i, /secrets?\./i, /\.secret$/i,
  /id_rsa/i, /id_ed25519/i, /token\.json$/i,
  /service.account\.json$/i, /\.npmrc$/i, /\.netrc$/i,
];

const SENSITIVE_FILENAMES = new Set([
  '.env', '.env.local', '.env.production', '.env.development',
  'credentials.json', 'secrets.json', 'serviceAccountKey.json',
]);

// -------------------------------------------------------------------------
// Git Helpers
// -------------------------------------------------------------------------
// getRepoRoot / getHeadSha imported from lib/git/repo-root-cache.js
// (process-scoped memoize — see v4.7.3 perf-auditor A1).

/** @returns {string[]} Changed file paths relative to repo root */
function getChangedFiles(cwd) {
  // Use --diff-filter=ACMR to exclude deleted (D) and only include
  // Added/Copied/Modified/Renamed entries — deletions cause existsSync
  // gates downstream to noisy-skip and previously created review-gate
  // loops on autopilot squash/cleanup commits.
  // --name-status -z: `-z` is NOT just a separator swap here. Without it git
  // emits "<STATUS>\t<path>" and applies `core.quotepath`, so a non-ASCII path
  // arrives as "lib/\355\225\234...". Those paths go straight into
  // existsSync/readFileSync below (:152, :381), so a C-quoted path names
  // nothing on disk and the file drops out of the review silently — the gate
  // does not approve it, it never sees it.
  //
  // With -z the status and the path are SEPARATE NUL fields:
  //   M NUL <path> NUL            (A, C, M, T, U, X and friends: one path)
  //   R100 NUL <old> NUL <new> NUL (R and C: two paths, the new one wins)
  // So we walk field-by-field, consuming a count driven by the status letter
  // rather than splitting on tabs. Counting by field keeps a path that happens
  // to look like a status token from desynchronising the parse.
  const parse = (output) => {
    const fields = String(output ?? '').split('\0');
    const files = [];
    let i = 0;
    while (i < fields.length) {
      const status = fields[i];
      // Trailing NUL leaves an empty final field; skip empties defensively.
      if (!status) { i += 1; continue; }
      const pathCount = /^[RC]/.test(status) ? 2 : 1;
      if (i + pathCount >= fields.length) break; // truncated output
      const chosen = fields[i + pathCount]; // last path: new name for R/C
      if (chosen) files.push(chosen);
      i += pathCount + 1;
    }
    return files;
  };
  // Try HEAD~1..HEAD first (post-commit diff). Fall back to working-tree
  // diff vs HEAD when no parent commit exists (initial commit, shallow
  // clone). execFileSync (no shell) avoids POSIX-only `2>/dev/null || ...`
  // chaining that silently failed on Windows cmd.exe and emitted no diff
  // for any changed file — see issue-scanner W4 P1-1.
  const opts = {
    cwd,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'ignore'],
    timeout: 5000,
    windowsHide: true,
  };
  for (const args of [
    ['diff', '--name-status', '-z', '--diff-filter=ACMR', 'HEAD~1', 'HEAD'],
    ['diff', '--name-status', '-z', '--diff-filter=ACMR', 'HEAD'],
  ]) {
    try {
      return parse(execFileSync('git', args, opts));
    } catch {
      // try next variant
    }
  }
  return [];
}

// -------------------------------------------------------------------------
// Fingerprint Cache (loop-guard)
// -------------------------------------------------------------------------
// Mirrors dev-verify-gate.js pattern (scripts/hooks/dev-verify-gate.js:120-186)
// to prevent self-loops where the same persistent issue triggers `decision:
// "block"` on every Stop event. The `stop_hook_active` guard only catches
// immediate Claude Code retries, not a sequence of separate Stop events with
// identical working-tree state.

/**
 * Build the cache fingerprint: repoHash + HEAD + sorted(changed_files).
 * @param {string} repoRoot
 * @param {string} sha
 * @param {string[]} files
 * @returns {string}
 */
function buildFingerprint(repoRoot, sha, files) {
  const repoHash = createHash('sha1').update(repoRoot).digest('hex').slice(0, 8);
  return `${repoHash}|${sha}|${files.slice().sort().join(',')}`;
}

/**
 * @param {string} stateDir this working tree's gate directory
 * @returns {string}
 */
function readLastFingerprint(stateDir) {
  try {
    const filePath = path.join(stateDir, STATE_FILE);
    if (!existsSync(filePath)) return '';
    return readFileSync(filePath, 'utf-8').trim();
  } catch {
    return '';
  }
}

/**
 * @param {string} stateDir this working tree's gate directory
 * @param {string} fingerprint
 */
function saveFingerprint(stateDir, fingerprint) {
  try {
    const filePath = path.join(stateDir, STATE_FILE);
    atomicWriteSync(filePath, fingerprint + '\n');
  } catch {
    // best-effort persistence
  }
}

/**
 * True if any changed file's mtime is newer than the cache file (real new
 * edits since last gate fire). False means HEAD/working-tree drift but no
 * actual edits — same break-the-loop pattern as dev-verify-gate.js:167-186.
 *
 * @param {string} stateDir this working tree's gate directory
 * @param {string} repoRoot
 * @param {string[]} changedFiles
 * @returns {boolean}
 */
function hasNewerEdits(stateDir, repoRoot, changedFiles) {
  const cachePath = path.join(stateDir, STATE_FILE);
  if (!existsSync(cachePath)) return true;
  let cacheMtime;
  try {
    cacheMtime = statSync(cachePath).mtimeMs;
  } catch {
    return true;
  }
  for (const file of changedFiles) {
    const abs = path.join(repoRoot, file);
    if (!existsSync(abs)) continue;
    try {
      if (statSync(abs).mtimeMs > cacheMtime) return true;
    } catch {
      // skip unreadable
    }
  }
  return false;
}

// -------------------------------------------------------------------------
// Quality Checks
// -------------------------------------------------------------------------

/**
 * Check for syntax errors (including bracket mismatch) in a JS/MJS/CJS file.
 * Delegates to Node's own parser via `node --check` for accurate results —
 * this avoids hand-rolled parser false positives on template literals,
 * regex literals, and nested `${...}` interpolation.
 *
 * Returns a short message on failure, or null on success.
 *
 * @param {string} absPath - Absolute path to the file to check.
 * @param {string} ext - File extension (only .js/.mjs/.cjs are checked).
 * @returns {string|null}
 */
function checkBracketMismatch(absPath, ext) {
  if (!['.js', '.mjs', '.cjs'].includes(ext)) return null;
  try {
    // Argv-array form avoids shell quoting issues on Windows + paths with
    // non-ASCII (e.g., Korean) or whitespace components.
    execFileSync(process.execPath, ['--check', absPath], {
      stdio: ['ignore', 'ignore', 'pipe'],
      timeout: 5000,
    });
    return null;
  } catch (err) {
    const stderr = String(err.stderr || err.message || '').trim();
    // Extract the first error line for a terse message.
    const firstLine = stderr.split('\n').find((l) => /SyntaxError\b/.test(l));
    return firstLine ? firstLine.slice(0, 120) : 'syntax error';
  }
}


/**
 * Strip block-comment text from one line, carrying the open/closed state
 * across lines. Returns the code that remains on the line (possibly empty)
 * and the state to carry into the next line.
 *
 * Rules, in order:
 *   1. Inside an open block: drop everything up to the closer (or the whole
 *      line when there is none).
 *   2. A whole-line `//` comment yields nothing — and a slash-star inside it
 *      is prose, not an opener (`// … autopilot/* artifacts`).
 *   3. Closed spans (open and close on the same line, alone or after code)
 *      are removed wherever they sit. This is the retro #44/#45 fix: the
 *      previous heuristic matched such a line neither as "opens a block" nor
 *      as "inside a block", so a TODO/FIXME inside it was reported.
 *   4. An unterminated opener starts a block ONLY when it begins the line
 *      (optional whitespace, then slash-star), as the previous heuristic
 *      did. A slash-star later in a line is far more often a glob (the
 *      star-star-slash-star of a file pattern, a `docs/PRD/` wildcard) than
 *      a comment: opening on it swallowed 242 real code lines in 12 files and
 *      left 6 files open to EOF (lib+scripts, 509 files, 2026-09-04
 *      17:28Z) — so a mid-line unterminated opener is deliberately NOT
 *      supported, and the code before/after it is scanned as code.
 *
 * Still a heuristic: a line that BEGINS with a slash-star inside a template
 * string opens a block here, exactly as before.
 *
 * Exported for the self-check in tests/hooks/stop-review-gate.test.js, which
 * runs it over lib+scripts and asserts no file is left open at EOF.
 *
 * @param {string} line
 * @param {boolean} inBlock — true when a block comment is open from a prior line
 * @returns {{ code: string, inBlock: boolean }}
 */
export function stripBlockComments(line, inBlock) {
  let text = line;
  if (inBlock) {
    const close = text.indexOf('*/');
    if (close < 0) return { code: '', inBlock: true };
    text = text.slice(close + 2);
  }
  if (/^\s*\/\//.test(text)) return { code: '', inBlock: false };
  // Closed spans on this line (there may be several).
  text = text.replace(/\/\*[\s\S]*?\*\//g, '');
  // Unterminated opener at the start of the line starts a block.
  if (/^\s*\/\*/.test(text)) return { code: '', inBlock: true };
  return { code: text, inBlock: false };
}

/**
 * Check for pattern violations (console.log, TODO/FIXME).
 * @param {string} content
 * @param {string} filename
 * @returns {string[]}
 */
function checkPatternViolations(content, filename) {
  const warnings = [];
  const lines = content.split('\n');

  const consolePattern = /\bconsole\.(log|debug|info)\s*\(/;
  const todoPattern = /\b(TODO|FIXME|HACK|XXX)\b/;
  const jsdocLine = /^\s*\*(?!\/)/; // matches JSDoc continuation lines
  const singleLineComment = /^\s*\/\//;

  const consoleHits = [];
  const todoHits = [];
  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    const stripped = stripBlockComments(lines[i], inBlockComment);
    inBlockComment = stripped.inBlock;
    const line = stripped.code;
    if (line.trim() === '') continue;
    // Skip JSDoc continuation lines and single-line comments
    if (jsdocLine.test(line) || singleLineComment.test(line)) continue;
    if (consolePattern.test(line)) consoleHits.push(i + 1);
    if (todoPattern.test(line)) todoHits.push(i + 1);
  }

  if (consoleHits.length > 0) {
    warnings.push(`${filename}: console.log at line(s) ${consoleHits.slice(0, 5).join(', ')}`);
  }
  if (todoHits.length > 0) {
    warnings.push(`${filename}: TODO/FIXME at line(s) ${todoHits.slice(0, 5).join(', ')}`);
  }
  return warnings;
}

/**
 * Check if a file path is sensitive.
 * @param {string} filePath
 * @returns {boolean}
 */
function isSensitiveFile(filePath) {
  const basename = path.basename(filePath);
  if (SENSITIVE_FILENAMES.has(basename)) return true;
  return SENSITIVE_PATTERNS.some((p) => p.test(basename));
}

/** A test file: `<stem>.test.<ext>` or `<stem>.spec.<ext>`. Group 1 is the stem. */
const TEST_FILE_RE = /^(.+?)\.(?:test|spec)\.(?:js|mjs|cjs|ts|tsx|jsx)$/;

/**
 * The one tests directory this gate knows, as repo-relative path segments. Tests
 * are collected from here (name match and import fallback), and only files under
 * it are exempt as test support. A `tests` directory anywhere else is ordinary
 * code to this gate — an allowlist, so a future lib/x/tests/y.js is still checked.
 */
const TESTS_ROOT = Object.freeze(['plugins', 'artibot', 'tests']);

/**
 * Recursively walk a directory and collect every `*.test.*` / `*.spec.*` file.
 * One walk serves both the name match (stems) and the import fallback (paths).
 *
 * @param {string} rootDir
 * @returns {{ full: string, stem: string }[]}
 */
function collectTestFiles(rootDir) {
  const found = [];
  const stack = [rootDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile()) {
        const match = entry.name.match(TEST_FILE_RE);
        if (match) found.push({ full, stem: match[1] });
      }
    }
  }
  return found;
}

/**
 * True when the path sits under TESTS_ROOT, compared segment by segment from
 * the repo root. Helpers and fixtures there (plugins/artibot/tests/firewall/
 * frontmatter-tools.js) are test support, not code that needs a test of its own.
 * Not exempt: `tests/x.js` at the repo root, `lib/foo/tests/x.js`, another
 * plugin's `tests/`, and names that merely contain "tests" (`lib/contests/x.js`).
 *
 * @param {string} file repo-relative path
 * @returns {boolean}
 */
function isUnderTestsRoot(file) {
  const parts = file.split(/[\\/]/);
  return parts.length > TESTS_ROOT.length && TESTS_ROOT.every((seg, i) => parts[i] === seg);
}

/**
 * Whether a changed file is code that must have a test. Everything not excluded
 * here is checked.
 *
 * @param {string} f repo-relative path
 * @returns {boolean}
 */
function needsTestPair(f) {
  return hasExtension(f, TEST_EXTENSIONS)
    && !f.includes('.test.')
    && !f.includes('.spec.')
    && !f.includes('__tests__')
    && !isUnderTestsRoot(f)
    // CLI entry scripts and one-shot utilities don't need tests:
    && !/\/scripts\/hooks\//.test(f)
    && !/\/scripts\/(validate-|migrate-|audit-|generate-|phase\d+-audit|inject-)/.test(f)
    // Config files (eslint.config.js, vitest.config.js, prettier.config.js, etc.):
    && !/\.config\.(js|mjs|cjs|ts)$/.test(f)
    // Smoke / scratch tools (anywhere under */smoke/* or with leading underscore):
    && !/\/smoke\//.test(f)
    && !path.basename(f).startsWith('_');
}

/**
 * The name match: a test whose stem is the file's basename, a test stem of the
 * form `<baseName>-<suffix>`, or a `.test` / `.spec` file beside it.
 *
 * @param {string} file repo-relative path
 * @param {string} repoRoot
 * @param {Set<string>} testStems
 * @returns {boolean}
 */
function hasNamedTest(file, repoRoot, testStems) {
  const ext = path.extname(file);
  const base = file.slice(0, -ext.length);
  const baseName = path.basename(base);

  // Fast path: any test file anywhere under tests/** with matching basename.
  if (testStems.has(baseName)) return true;

  // Suffix-test variants: foo.js -> foo-security.test.js, foo-edge-cases.test.js, etc.
  // A test stem of the form "<baseName>-<suffix>" is treated as coverage of the
  // source file. The `-` boundary prevents false positives like "auth" matching
  // "authentication" while accepting domain-narrowed test files split for clarity.
  const prefix = `${baseName}-`;
  for (const stem of testStems) {
    if (stem.startsWith(prefix)) return true;
  }

  // Sibling-path variants: foo.js -> foo.test.js
  return [`${base}.test${ext}`, `${base}.spec${ext}`]
    .some((t) => existsSync(path.join(repoRoot, t)));
}

/**
 * Module specifiers a test file names, in the forms that load a module:
 * `import … from` / `export … from`, a bare `import '…'`, `import('…')` and
 * `require('…')`. Deliberately absent: `vi.mock('…')`, `vi.importActual('…')`
 * and anything computed — mocking a module does not test it.
 */
const IMPORT_SPECIFIER_RES = [
  /\bfrom\s*['"]([^'"\n]+)['"]/g,
  /\bimport\s*['"]([^'"\n]+)['"]/g,
  /\bimport\s*\(\s*['"]([^'"\n]+)['"]\s*\)/g,
  /\brequire\s*\(\s*['"]([^'"\n]+)['"]\s*\)/g,
];

/**
 * The import fallback: which of `candidates` a test file loads by a relative
 * specifier that resolves to exactly that file. Exact path equality is the
 * boundary — `oauth.js` is not `auth.js`, and `lib/b/index.js` is not
 * `lib/a/index.js`.
 *
 * Cost: called only for files the name match left unpaired, and only when there
 * is at least one. It reads test files until every candidate is found; a test
 * whose text does not contain a candidate's file name is not parsed.
 *
 * What this cannot see, so those files stay flagged: a test that reaches the
 * file through another module, a computed specifier (path.join, a template
 * string, pathToFileURL), a spawned script path, and an extensionless or
 * directory specifier ('../lib/x', '../lib/x/').
 *
 * What it counts although it should not — it is a text scan, not a parser:
 * - a comment line shaped exactly like `from '<that relative path>'`;
 * - the same shapes inside a string literal: "x from '../lib/f.js'" and
 *   "require('../lib/f.js')" both pass f.js;
 * - an import of a path the same test also hands to `vi.mock(…)`: the test
 *   gets the mock, yet the import counts (vi.mock alone does not).
 * Even a real import shows the test references the file, not that it covers it.
 *
 * @param {string[]} candidates repo-relative paths
 * @param {{ full: string }[]} testFiles
 * @param {string} repoRoot
 * @returns {Set<string>} the candidates some test imports
 */
function filesImportedByTests(candidates, testFiles, repoRoot) {
  const wanted = new Map(candidates.map((f) => [path.resolve(repoRoot, f), f]));
  const names = [...new Set(candidates.map((f) => path.basename(f)))];
  const covered = new Set();
  for (const { full } of testFiles) {
    if (covered.size === wanted.size) break;
    let text;
    try {
      text = readFileSync(full, 'utf-8');
    } catch {
      continue;
    }
    if (!names.some((n) => text.includes(n))) continue;
    for (const re of IMPORT_SPECIFIER_RES) {
      for (const [, spec] of text.matchAll(re)) {
        if (!spec.startsWith('./') && !spec.startsWith('../')) continue;
        const hit = wanted.get(path.resolve(path.dirname(full), spec));
        if (hit) covered.add(hit);
      }
    }
  }
  return covered;
}

/**
 * Changed code files with no test. needsTestPair decides what is code (files
 * under TESTS_ROOT are not, alongside its older exclusions). A code file then
 * passes only if a test pairs with it by name (hasNamedTest) or a test imports
 * it (filesImportedByTests). Every other code file is reported.
 *
 * Only tests under `<repo>/plugins/artibot/tests` (TESTS_ROOT) count, for both
 * the name match and the import fallback. A repo without that directory gets
 * the sibling check only, as before, and nothing in it is exempt as a helper.
 *
 * @param {string[]} files - Changed file paths
 * @param {string} repoRoot
 * @returns {string[]} Files without tests
 */
function checkMissingTests(files, repoRoot) {
  const testsRoot = path.join(repoRoot, ...TESTS_ROOT);
  const testFiles = existsSync(testsRoot) ? collectTestFiles(testsRoot) : [];
  const testStems = new Set(testFiles.map((t) => t.stem));

  const unpaired = files.filter(needsTestPair).filter((file) => {
    // Skip deleted files: `git diff HEAD~1 HEAD` includes deletions, but a
    // deleted source file with no sibling test would be falsely flagged as
    // "code without tests" — causing review-gate loops after autopilot
    // squash/cleanup commits.
    if (!existsSync(path.join(repoRoot, file))) return false;
    return !hasNamedTest(file, repoRoot, testStems);
  });
  if (unpaired.length === 0) return [];

  const imported = filesImportedByTests(unpaired, testFiles, repoRoot);
  return unpaired.filter((file) => !imported.has(file));
}

/**
 * Load codex.mode from artibot.config.json.
 * @returns {string|null}
 */
function loadCodexMode() {
  try {
    const configPath = path.join(getPluginRoot(), 'artibot.config.json');
    if (!existsSync(configPath)) return null;
    const config = JSON.parse(readFileSync(configPath, 'utf-8'));
    return config?.codex?.mode ?? null;
  } catch {
    return null;
  }
}

// -------------------------------------------------------------------------
// Analysis Pipeline
// -------------------------------------------------------------------------

/**
 * Analyze changed files for quality issues.
 * @param {string[]} changedFiles
 * @param {string} repoRoot
 * @returns {{ sensitiveFiles: string[], bracketWarnings: string[], patternWarnings: string[] }}
 */
function analyzeChangedFiles(changedFiles, repoRoot) {
  const sensitiveFiles = [];
  const bracketWarnings = [];
  const patternWarnings = [];

  for (const file of changedFiles) {
    if (isSkippablePath(file)) continue;

    if (isSensitiveFile(file)) sensitiveFiles.push(file);
    if (!hasExtension(file, CODE_EXTENSIONS)) continue;

    const absPath = path.join(repoRoot, file);
    if (!existsSync(absPath)) continue;

    try {
      const content = readFileSync(absPath, 'utf-8');
      const basename = path.basename(file);
      const ext = path.extname(file);
      const bracketIssue = checkBracketMismatch(absPath, ext);
      if (bracketIssue) bracketWarnings.push(`${basename}: ${bracketIssue}`);
      // Pattern checks are advisory only; skip for files where console output
      // and TODO/FIXME references are legitimate: CLI scripts under scripts/**,
      // test files, the review-gate itself (isSelfFile), and CJS one-shots.
      const isCliScript = /\/scripts\//.test(file);
      const isTestFile = /\/tests\//.test(file) || /\.test\.|\.spec\./.test(file);
      const isSelfFile = file.endsWith('stop-review-gate.js');
      const isCjs = file.endsWith('.cjs');
      if (!isCliScript && !isTestFile && !isSelfFile && !isCjs) {
        patternWarnings.push(...checkPatternViolations(content, basename));
      }
    } catch {
      // Skip unreadable files
    }
  }

  return { sensitiveFiles, bracketWarnings, patternWarnings };
}

/**
 * Aggregate analysis results into a flat issues array.
 * @param {{ sensitiveFiles: string[], bracketWarnings: string[], patternWarnings: string[] }} analysis
 * @param {string[]} missingTests
 * @returns {string[]}
 */
function aggregateIssues(analysis, missingTests) {
  const issues = [];
  const { sensitiveFiles, bracketWarnings, patternWarnings } = analysis;

  if (sensitiveFiles.length > 0) {
    issues.push(`Sensitive files changed: ${sensitiveFiles.join(', ')}`);
  }
  if (bracketWarnings.length > 0) {
    issues.push(`Bracket mismatch: ${bracketWarnings.join('; ')}`);
  }
  if (patternWarnings.length > 0) {
    issues.push(`Pattern violations: ${patternWarnings.join('; ')}`);
  }
  if (missingTests.length > 0) {
    issues.push(`Code without tests: ${missingTests.slice(0, 5).join(', ')}`);
  }
  return issues;
}

/**
 * Build the final review gate result and write to stdout.
 *
 * Loop-guard: when issues exist but the fingerprint matches the prior gate
 * fire (same HEAD + same changed files), downgrade `block` to advisory log.
 * Without this the gate would block every Stop event for persistent issues
 * — same UX lock-up that motivated dev-verify-gate.js's fingerprint cache.
 *
 * @param {string[]} issues
 * @param {string[]} changedFiles
 * @param {string|null} codexMode
 * @param {{ duplicate: boolean, fingerprint: string|null, stateDir: string|null }} cacheCtx
 *   `fingerprint` and `stateDir` are set together, and only when there are issues
 */
function buildResult(issues, changedFiles, codexMode, cacheCtx) {
  void codexMode; // reserved for future cross-check

  if (issues.length === 0) {
    const reason = `All ${changedFiles.length} changed file(s) passed review gate`;
    log(reason);
    writeStdout({ decision: 'approve', reason });
    return;
  }

  const reason = `Review gate found ${issues.length} issue(s):\n${issues.map((i) => `  - ${i}`).join('\n')}`;

  if (cacheCtx.duplicate) {
    // Same fingerprint as last gate fire — downgrade to silent advisory to
    // avoid blocking the user repeatedly for issues they've already seen.
    log(`(advisory, duplicate fingerprint) ${reason}`);
    return;
  }

  log(reason);
  if (cacheCtx.fingerprint) saveFingerprint(cacheCtx.stateDir, cacheCtx.fingerprint);
  writeStdout({ decision: 'block', reason });
}

// -------------------------------------------------------------------------
// Main
// -------------------------------------------------------------------------

export async function main() {
  const raw = await readStdin();
  const hookData = parseJSON(raw) ?? {};

  // Stop-hook recursion guard: if Claude is replaying a Stop event that this
  // hook itself triggered, skip the gate to avoid infinite loops.
  if (hookData.stop_hook_active === true) {
    return;
  }

  // The project comes from the payload's `cwd` (the process cwd only when the
  // payload names none), as in dev-verify-gate.js: both gates answer the same Stop
  // and must be talking about the same repository.
  const repoRoot = getRepoRoot(payloadCwdOf(hookData) ?? undefined);
  if (!repoRoot) {
    log('Not in a git repository, skipping review gate');
    return;
  }

  // v4.7.4 hotfix: skip silently when running in a non-Artibot repo.
  // Artibot installs globally to ~/.claude/, so this Stop hook fires for
  // every Claude Code session. The review gate's rules (mirror tests under
  // plugins/artibot/tests/**, etc.) are Artibot-specific and produce false
  // positives elsewhere. Same guard as dev-verify-gate.js:242.
  if (!isArtibotRepo(repoRoot)) return;

  const changedFiles = getChangedFiles(repoRoot);
  if (changedFiles.length === 0) {
    log('No changed files detected');
    writeStdout({ decision: 'approve', reason: 'No changes to review' });
    return;
  }

  const analysis = analyzeChangedFiles(changedFiles, repoRoot);
  const missingTests = checkMissingTests(changedFiles, repoRoot);
  const issues = aggregateIssues(analysis, missingTests);

  // Fingerprint cache + mtime guard (mirrors dev-verify-gate.js loop fix).
  // Only relevant when issues exist — clean runs always emit `approve`.
  let cacheCtx = { duplicate: false, fingerprint: null, stateDir: null };
  if (issues.length > 0) {
    const stateDir = treeGateDir(repoRoot);
    const headSha = getHeadSha(repoRoot) || 'unknown';
    const fingerprint = buildFingerprint(repoRoot, headSha, changedFiles);
    const sameFingerprint = readLastFingerprint(stateDir) === fingerprint;
    const noNewerEdits = !hasNewerEdits(stateDir, repoRoot, changedFiles);
    cacheCtx = {
      duplicate: sameFingerprint && noNewerEdits,
      fingerprint,
      stateDir,
    };
  }

  buildResult(issues, changedFiles, loadCodexMode(), cacheCtx);
  void hookData;
}

// Direct-run guard: importing this module (tests) must not execute the hook.
// main() blocks on stdin, so an import both hangs the importer and fires the
// hook's side effects. Production is unaffected — the dispatcher (or Claude
// Code) spawns this file as argv[1], so the guard passes there.
if (isMainEntry(import.meta.url)) {
  main().catch(createErrorHandler(HOOK_NAME, { exit: true }));
}
