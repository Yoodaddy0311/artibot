import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * stop-review-gate.js — Stop hook that scans recent diffs for quality issues.
 *
 * Phase 2c P0 fixes covered by this test file:
 *   B-1 getChangedFiles: --diff-filter=ACMR excludes deletions; renames return new path only
 *   B-2 main(): hookData.stop_hook_active=true triggers immediate return (recursion guard)
 */

const mockState = {
  readStdinResult: Promise.resolve('{}'),
  /** Map keyed by command string (substring match) -> string output or Error to throw. */
  execSyncResponses: [],
  execLog: [],
  existsSyncResults: {},
  readFileSyncImpl: () => { throw new Error('ENOENT'); },
  writeStdoutCalls: [],
  /**
   * Optional virtual file tree (see `makeVfs`). When set, existsSync and readdirSync
   * answer from it instead of the substring map, so the paths the hook builds with
   * `path.join` match on Windows (`\repo\…`) as well as on Linux (`/repo/…`).
   */
  vfs: null,
};

vi.mock('../../scripts/utils/index.js', () => ({
  readStdin: vi.fn(() => mockState.readStdinResult),
  parseJSON: vi.fn((str) => {
    try { return JSON.parse(str); }
    catch { return null; }
  }),
  writeStdout: vi.fn((payload) => {
    mockState.writeStdoutCalls.push(payload);
  }),
  getPluginRoot: vi.fn(() => '/plugin/root'),
  toFileUrl: vi.fn((p) => `file:///${p}`),
}));

vi.mock('../../lib/core/hook-utils.js', () => ({
  createErrorHandler: vi.fn(() => () => {}),
  hasExtension: vi.fn((file, set) => {
    const idx = file.lastIndexOf('.');
    if (idx < 0) return false;
    return set.has(file.slice(idx));
  }),
  isSkippablePath: vi.fn(() => false),
  // v4.7.4: hook now imports isArtibotRepo from hook-utils. Reuse the same
  // existsSync-substring map already driving the gate so each test can
  // toggle the Artibot-repo signal independently.
  isArtibotRepo: vi.fn((cwd) => {
    if (!cwd) return false;
    for (const [key, val] of Object.entries(mockState.existsSyncResults)) {
      if (key === 'CLAUDE.md' && val) return true;
      if (key === 'artibot.config.json' && val) return true;
    }
    return false;
  }),
  logHookError: vi.fn(),
}));

vi.mock('node:child_process', () => ({
  execSync: vi.fn((cmd /*, opts */) => {
    mockState.execLog.push(cmd);
    for (const [matcher, response] of mockState.execSyncResponses) {
      if (cmd.includes(matcher)) {
        if (response instanceof Error) throw response;
        return typeof response === 'function' ? response(cmd) : response;
      }
    }
    throw new Error(`no-mock: ${cmd.slice(0, 60)}`);
  }),
  // v4.7.2 (P1-1): getChangedFiles switched to execFileSync (shell-free).
  // Map argv-array form ['git', 'diff', '--name-status', '--diff-filter=ACMR', ...]
  // to the same matcher list by joining argv into a virtual command string.
  execFileSync: vi.fn((file, args /*, opts */) => {
    const cmd = [file, ...(Array.isArray(args) ? args : [])].join(' ');
    mockState.execLog.push(cmd);
    for (const [matcher, response] of mockState.execSyncResponses) {
      if (cmd.includes(matcher)) {
        if (response instanceof Error) throw response;
        return typeof response === 'function' ? response(cmd) : response;
      }
    }
    throw new Error(`no-mock: ${cmd.slice(0, 60)}`);
  }),
}));

vi.mock('node:fs', async () => {
  const actual = await vi.importActual('node:fs');
  return {
    ...actual,
    existsSync: vi.fn((p) => {
      if (mockState.vfs) return mockState.vfs.exists(p);
      for (const [key, val] of Object.entries(mockState.existsSyncResults)) {
        if (String(p).includes(key)) return val;
      }
      return false;
    }),
    readFileSync: vi.fn((...args) => mockState.readFileSyncImpl(...args)),
    readdirSync: vi.fn((dir) => (mockState.vfs ? mockState.vfs.readdir(dir) : [])),
  };
});

function reset() {
  mockState.readStdinResult = Promise.resolve('{}');
  mockState.execSyncResponses = [];
  mockState.execLog = [];
  // v4.7.4: default to Artibot repo so existing tests still exercise the gate.
  // The new "skips silently when not in Artibot repo" test overrides this to {}.
  mockState.existsSyncResults = { 'artibot.config.json': true };
  mockState.readFileSyncImpl = () => { throw new Error('ENOENT'); };
  mockState.writeStdoutCalls = [];
  mockState.vfs = null;
}

let stderrSpy;

beforeEach(() => {
  vi.resetModules();
  reset();
  stderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
});

afterEach(() => {
  stderrSpy.mockRestore();
  vi.clearAllMocks();
});

/**
 * Import the hook and run its entry point. The module carries a direct-run
 * guard, so importing it no longer executes `main()` — the call has to be
 * explicit here, exactly as the spawned production process makes it.
 *
 * @returns {Promise<void>}
 */
async function runHook() {
  const mod = await import('../../scripts/hooks/stop-review-gate.js');
  await mod.main();
}

// ---------------------------------------------------------------------------
// B-2 stop_hook_active recursion guard
// ---------------------------------------------------------------------------
describe('stop-review-gate — stop_hook_active recursion guard', () => {
  it('returns immediately without writing stdout when stop_hook_active=true', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({ stop_hook_active: true }));
    // No execSync responses defined — if main() proceeds it will throw.
    await runHook();
    expect(mockState.writeStdoutCalls).toHaveLength(0);
    const logs = stderrSpy.mock.calls.map(([m]) => m).join('');
    // No "Not in a git repository" / "No changed files" / "Review gate" log either.
    expect(logs).not.toContain('Review gate');
    expect(logs).not.toContain('No changed files');
  });

  it('proceeds normally when stop_hook_active is absent (negative control)', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['git rev-parse --show-toplevel', '/repo'],
      // No changed files -> fast-path approve.
      ['git diff --name-status', ''],
    ];
    await runHook();
    expect(mockState.writeStdoutCalls).toHaveLength(1);
    expect(mockState.writeStdoutCalls[0].decision).toBe('approve');
  });
});

// ---------------------------------------------------------------------------
// B-1 getChangedFiles diff filter (deletions + renames)
// ---------------------------------------------------------------------------
describe('stop-review-gate — getChangedFiles --diff-filter=ACMR', () => {
  it('excludes deleted files and uses --diff-filter=ACMR in the git diff command', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      // Source builds:
      //   `git diff --name-status -z --diff-filter=ACMR HEAD~1 HEAD ...`
      // 후속 19 (#11): -z 라 status 와 path 가 별개 NUL 필드다 ("M" NUL path NUL).
      // Deletion entries (D) would be filtered out by git itself; we simulate
      // that by NOT emitting any "D" rows.  Bracket-mismatch / pattern checks
      // pass on the trivial body returned by readFileSync.
      ['diff --name-status', 'M\0plugins/artibot/lib/foo.js\0A\0plugins/artibot/lib/bar.js\0'],
    ];
    mockState.existsSyncResults = {
      'plugins/artibot/lib/foo.js': true,
      'plugins/artibot/lib/bar.js': true,
      'plugins/artibot/tests': false,
      // v4.7.4: isArtibotRepo gate signal — must pass for the gate to proceed.
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    mockState.readFileSyncImpl = () => 'export const x = 1;\n';

    await runHook();
    // Source MUST embed --diff-filter=ACMR in its diff command (B-1 invariant).
    const diffCmds = mockState.execLog.filter((c) => c.includes('diff --name-status'));
    expect(diffCmds.length).toBeGreaterThan(0);
    expect(diffCmds.every((c) => c.includes('--diff-filter=ACMR'))).toBe(true);
    expect(mockState.writeStdoutCalls).toHaveLength(1);
  });

  it('returns the new path only for renamed entries (R<score> old new)', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      // 후속 19 (#11) -z 형태:
      //   rename → "R100" NUL "old" NUL "new" NUL  (경로 2개, 새 이름을 취한다)
      //   modify → "M" NUL "path" NUL
      ['diff --name-status', () => {
        return 'R100\0old/foo.js\0new/foo.js\0M\0plugins/artibot/lib/regular.js\0';
      }],
    ];
    // Exists only for the new path (the old path no longer exists in HEAD).
    mockState.existsSyncResults = {
      'new/foo.js': true,
      'plugins/artibot/lib/regular.js': true,
      // ensure we don't claim old/foo.js exists
      'old/foo.js': false,
      'plugins/artibot/tests': false,
      // v4.7.4: isArtibotRepo gate signal — must pass for the gate to proceed.
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    // readFileSync should only be called for files reported as changed.
    mockState.readFileSyncImpl = (p) => {
      // record which file was opened
      const s = String(p);
      if (s.includes('new/foo.js') || s.includes('regular.js')) return 'export const x = 1;\n';
      throw new Error(`unexpected read: ${s}`);
    };

    // Spy on the writeStdout call to inspect the post-aggregation file count.
    await runHook();
    expect(mockState.writeStdoutCalls).toHaveLength(1);
    const payload = mockState.writeStdoutCalls[0];
    // The payload may use 'reason' or 'message' depending on decision path.
    const text = payload.reason || payload.message || JSON.stringify(payload);
    // Core invariant: the rename's old path (old/foo.js) must NOT appear.
    expect(text).not.toContain('old/foo.js');
    // If approved, the file count should reflect 2 changed files (new/foo.js + regular.js).
    // If blocked (e.g., "Code without tests"), that's also valid — the rename parsing still worked.
    if (payload.decision === 'approve') {
      const receivedFiles = text.match(/(\d+)\s+changed file/);
      expect(receivedFiles?.[1]).toBe('2');
    }
  });
});

// ---------------------------------------------------------------------------
// v4.7.4 hotfix — isArtibotRepo guard (silent skip in non-Artibot repos)
// ---------------------------------------------------------------------------
describe('stop-review-gate — isArtibotRepo guard', () => {
  it('skips silently when not in Artibot repo (no plugins/artibot/CLAUDE.md, no artibot.config.json)', async () => {
    // Override default Artibot-repo mock with empty existsSync — every path
    // returns false → isArtibotRepo() returns false → main() returns silently.
    mockState.existsSyncResults = {};
    mockState.execSyncResponses = [
      ['git rev-parse --show-toplevel', '/some/other/repo'],
      // No diff mock — if main() proceeds past isArtibotRepo it will throw.
    ];
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));

    await runHook();

    expect(mockState.writeStdoutCalls).toHaveLength(0);
    const logs = stderrSpy.mock.calls.map(([m]) => m).join('');
    // Should not log review-gate messages — completely silent.
    expect(logs).not.toContain('Review gate');
    expect(logs).not.toContain('changed files');
  });

  it('proceeds when in Artibot repo (plugins/artibot/CLAUDE.md present)', async () => {
    mockState.existsSyncResults = { 'CLAUDE.md': true };
    mockState.execSyncResponses = [
      ['git rev-parse --show-toplevel', '/artibot/repo'],
      ['git diff --name-status', ''],
    ];
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));

    await runHook();

    // No-changes path emits an approve decision.
    expect(mockState.writeStdoutCalls).toHaveLength(1);
    expect(mockState.writeStdoutCalls[0].decision).toBe('approve');
  });
});

// ---------------------------------------------------------------------------
// v4.8.0 R2 — suffix-test variant recognition
// Source `foo.js` is considered covered if any test stem starts with `foo-`
// (e.g. foo-security.test.js, foo-edge-cases.test.js). Prevents false-positive
// "Code without tests" warnings for source files split into domain-narrowed
// test files. Regression for git-backend.js / git-backend-security.test.js.
// ---------------------------------------------------------------------------
describe('stop-review-gate — checkMissingTests suffix variant', () => {
  it('does not flag code as missing tests when only a hyphen-suffixed test exists', async () => {
    // git-backend.js has only git-backend-security.test.js — must NOT be flagged.
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', 'M\0plugins/artibot/lib/swarm/git-backend.js\0'],
    ];
    mockState.existsSyncResults = {
      'plugins/artibot/lib/swarm/git-backend.js': true,
      // tests/ directory must exist so collectTestBasenames is invoked.
      'plugins/artibot/tests': true,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    mockState.readFileSyncImpl = () => 'export const x = 1;\n';

    // Override readdirSync ONLY for this test to emit a single suffixed test file.
    const fs = await import('node:fs');
    fs.readdirSync.mockImplementation((dir) => {
      if (String(dir).includes('plugins/artibot/tests')
          || String(dir).includes('plugins\\artibot\\tests')) {
        return [{
          name: 'git-backend-security.test.js',
          isFile: () => true,
          isDirectory: () => false,
        }];
      }
      return [];
    });

    await runHook();

    expect(mockState.writeStdoutCalls).toHaveLength(1);
    const payload = mockState.writeStdoutCalls[0];
    const reason = String(payload.reason ?? '');
    // The contract under test: hyphen-suffixed tests count toward the
    // missing-test gate. The only invariant we assert is that the
    // "Code without tests" warning does NOT fire for this case.
    //
    // The previous version also asserted `reason` could not contain the
    // string 'git-backend.js' at all. That was over-specified: other
    // detectors (e.g. Bracket mismatch syntax check) are free to flag the
    // same file for unrelated reasons, and on CI Linux one such detector
    // did, producing "Bracket mismatch: git-backend.js: syntax error" and
    // failing the assertion even though the missing-test gate worked
    // correctly. Windows local did not exhibit the same detector path,
    // hiding the over-specification until CI surfaced it.
    expect(reason).not.toContain('Code without tests');
  });

});

// ---------------------------------------------------------------------------
// getChangedFiles — --name-status -z 파서 (후속 19 #11, stop-review-gate.js:79-80)
// ---------------------------------------------------------------------------
//
// 이 자리는 12자리 중 **유일한 파서 재작성**이다. `--name-status` 는 `-z` 를
// 붙이면 단순히 구분자만 바뀌는 게 아니라 **필드 구조가 달라진다**:
//
//   개행형  "M\tpath"              · rename "R100\told\tnew"
//   -z 형   "M" NUL "path" NUL      · rename "R100" NUL "old" NUL "new" NUL
//
// 즉 status 와 path 가 **별개 NUL 필드**이고, R/C 만 경로가 2개다. 탭 분해로는
// 읽을 수 없으므로 상태별 필드 수를 세는 파서가 필요하다.
//
// 실제 피해: 여기서 나온 경로는 existsSync/readFileSync 로 곧장 넘어간다.
// C-quote 된 경로는 존재하지 않으므로 **한글 경로 파일은 리뷰 대상에서 조용히
// 빠진다** — 게이트가 통과시키는 것이 아니라 아예 보지 못한다.
describe('stop-review-gate — --name-status -z 파서 (후속 19 #11)', () => {
  const KO = 'plugins/artibot/lib/한글폴더/설계문서.js';
  const SPACE = 'plugins/artibot/lib/with space/파일 이름.js';
  const KO_CQ =
    '"plugins/artibot/lib/\\355\\225\\234\\352\\270\\200\\355\\217\\264\\353\\215\\224/'
    + '\\354\\204\\244\\352\\263\\204\\353\\254\\270\\354\\204\\234.js"';

  // -z 유무로 형태를 가른다 — 옛 코드가 -z 를 넘기지 않는 사실 자체가 RED.
  const dual = (zForm, plainForm) => (cmd) => (cmd.includes(' -z ') ? zForm : plainForm);

  function readPaths() {
    const seen = [];
    mockState.readFileSyncImpl = (p) => {
      seen.push(String(p));
      return 'export const x = 1;\n';
    };
    return seen;
  }

  it('두 diff 변형 모두 -z 를 넘긴다', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', dual('M\0plugins/artibot/lib/a.js\0', 'M\tplugins/artibot/lib/a.js\n')],
    ];
    mockState.existsSyncResults = {
      'a.js': true,
      'tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    readPaths();

    await runHook();

    const diffCmds = mockState.execLog.filter((c) => c.includes('diff --name-status'));
    // 자기검증: 호출이 없으면 아래 단언은 공허하다.
    expect(diffCmds.length).toBeGreaterThan(0);
    expect(diffCmds.every((c) => c.includes(' -z '))).toBe(true);
    // -z 를 넣어도 B-1 불변식(ACMR)은 유지된다.
    expect(diffCmds.every((c) => c.includes('--diff-filter=ACMR'))).toBe(true);
  });

  it('한글·공백 경로를 실제 경로로 읽는다', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', dual(
        `M\0${KO}\0M\0${SPACE}\0`,
        `M\t${KO_CQ}\nM\t"plugins/artibot/lib/with space/..."\n`,
      )],
    ];
    mockState.existsSyncResults = {
      '한글폴더': true,
      'with space': true,
      'plugins/artibot/tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    const seen = readPaths();

    await runHook();

    const joined = seen.join('|');
    expect(joined).toContain('설계문서.js');
    expect(joined).toContain('파일 이름.js');
    // C-quote 잔재가 파일 경로로 새지 않는다.
    expect(joined).not.toMatch(/\\[0-7]{3}/);
  });

  it('rename 은 3필드 — 새 경로만 취한다', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', dual(
        'R100\0plugins/artibot/lib/old.js\0plugins/artibot/lib/new.js\0'
        + 'M\0plugins/artibot/lib/regular.js\0',
        'R100\tplugins/artibot/lib/old.js\tplugins/artibot/lib/new.js\n'
        + 'M\tplugins/artibot/lib/regular.js\n',
      )],
    ];
    mockState.existsSyncResults = {
      'old.js': false,
      'new.js': true,
      'regular.js': true,
      'tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    const seen = readPaths();

    await runHook();

    const joined = seen.join('|');
    expect(joined).toContain('new.js');
    expect(joined).toContain('regular.js');
    // 옛 경로도, 상태 토큰도 파일명으로 새지 않는다.
    expect(joined).not.toContain('old.js');
    expect(seen.every((p) => !/(^|[\\/])R100$/.test(p))).toBe(true);
  });

  it('상태 토큰을 파일 경로로 세지 않는다', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', dual(
        'M\0plugins/artibot/lib/a.js\0A\0plugins/artibot/lib/b.js\0',
        'M\tplugins/artibot/lib/a.js\nA\tplugins/artibot/lib/b.js\n',
      )],
    ];
    mockState.existsSyncResults = {
      'a.js': true,
      'b.js': true,
      'tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    const seen = readPaths();

    await runHook();

    expect(seen).toHaveLength(2);
    for (const p of seen) expect(p).not.toMatch(/[\\/][MA]$/);
  });

  it('꼬리 NUL 을 빈 파일명으로 세지 않는다', async () => {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', dual('M\0plugins/artibot/lib/a.js\0', 'M\tplugins/artibot/lib/a.js\n')],
    ];
    mockState.existsSyncResults = {
      'a.js': true,
      'tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    const seen = readPaths();

    await runHook();

    expect(seen).toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// 회고 #44/#45 — 한 줄 블록 주석 오탐 (경로 파서와 별건)
// ---------------------------------------------------------------------------
describe('stop-review-gate — checkPatternViolations 한 줄 블록 주석 (회고 #44)', () => {
  /** 게이트를 lib/ 코드 파일 1개에 대해 돌리고 stdout 페이로드 본문을 돌려준다. */
  async function gateOn(content) {
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', '/repo'],
      ['diff --name-status', 'M\0plugins/artibot/lib/sample.js\0'],
    ];
    mockState.existsSyncResults = {
      'sample.js': true,
      'tests': false,
      'CLAUDE.md': true,
      'artibot.config.json': false,
    };
    mockState.readFileSyncImpl = () => content;
    await runHook();
    expect(mockState.writeStdoutCalls).toHaveLength(1);
    const payload = mockState.writeStdoutCalls[0];
    return payload.reason || payload.message || JSON.stringify(payload);
  }

  it('같은 줄에서 열고 닫히는 블록 주석 안의 TODO/FIXME 는 위반이 아니다', async () => {
    const text = await gateOn([
      '/* TODO: revisit after v5 */',
      'export const a = 1;',
      'export const b = 2; /* FIXME(#44) trailing */',
      'export const c = 3; /* one */ /* HACK two */',
      '',
    ].join('\n'));
    expect(text).not.toContain('TODO/FIXME');
  });

  it('줄 중간의 slash-star 는 글롭이지 오프너가 아니다 — 다음 줄 console.log 를 놓치지 않는다 (검수 3b)', async () => {
    // c012ac37 은 줄 어디의 미종결 `/*` 도 블록으로 열어, 글롭 문자열 뒤의 코드를
    // EOF 까지 삼켰다(lib+scripts 12파일 242줄, 6파일 EOF 개방 — 17:28Z 실측).
    const text = await gateOn([
      "const g = '**/*.js';",
      "console.log('x');",
      "const p = 'docs/PRD/*'; // and autopilot/* artifacts",
      '// TODO in a // line that mentions /* an opener',
      'export const q = 1; // TODO real',
      '',
    ].join('\n'));
    expect(text).toContain('console.log at line(s) 2');
    expect(text).toContain('TODO/FIXME at line(s) 5');
  });

  it('줄 첫머리 미종결 오프너는 여전히 블록을 열고, 닫힌 뒤 같은 줄의 코드는 본다', async () => {
    const text = await gateOn([
      '/* opens here',
      '   TODO inside the block',
      'still inside */ export const b = 2; // TODO after close',
      '',
    ].join('\n'));
    expect(text).toContain('TODO/FIXME at line(s) 3');
  });

  it('자기검증: lib+scripts 전수에서 EOF 까지 열린 채 끝나는 파일이 0 이다', async () => {
    // 3b 회귀의 관측점. 휴리스틱이 글롭·`//` 안의 slash-star 를 다시 오프너로
    // 취급하면 이 수가 0 을 벗어난다. 분모(파일 수)를 먼저 못박아 공허 통과를 막는다.
    const realFs = await vi.importActual('node:fs');
    const path = await vi.importActual('node:path');
    const url = await vi.importActual('node:url');
    const { stripBlockComments } = await import('../../scripts/hooks/stop-review-gate.js');
    const pluginRoot = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
    const files = [];
    const walk = (dir) => {
      for (const e of realFs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p); }
        else if (/\.(js|mjs)$/.test(e.name)) files.push(p);
      }
    };
    walk(path.join(pluginRoot, 'lib'));
    walk(path.join(pluginRoot, 'scripts'));
    expect(files.length).toBeGreaterThanOrEqual(400); // 509 measured 2026-09-04

    const openAtEof = [];
    for (const f of files) {
      let inBlock = false;
      for (const line of realFs.readFileSync(f, 'utf-8').split('\n')) {
        inBlock = stripBlockComments(line, inBlock).inBlock;
      }
      if (inBlock) openAtEof.push(path.relative(pluginRoot, f));
    }
    expect(openAtEof).toEqual([]);
  });

  it('음성 대조: 주석 밖 코드 줄의 TODO 와 console.log 는 여전히 잡는다', async () => {
    const text = await gateOn([
      '/* header */',
      'export const a = 1; // TODO real',
      'console.log("x");',
      '',
    ].join('\n'));
    expect(text).toContain('TODO/FIXME at line(s) 2');
    expect(text).toContain('console.log at line(s) 3');
  });

  it('여러 줄 블록 주석·JSDoc·한 줄 주석은 이전과 같이 건너뛴다 (회귀 없음)', async () => {
    const text = await gateOn([
      '/**',
      ' * TODO in jsdoc',
      ' */',
      '/*',
      '  FIXME in block',
      '*/',
      '// XXX line comment',
      'export const a = 1;',
      '',
    ].join('\n'));
    expect(text).not.toContain('TODO/FIXME');
  });
});

// ---------------------------------------------------------------------------
// checkMissingTests — 테스트 짝 판정 (2026-12-07 오탐 2건)
// ---------------------------------------------------------------------------
//
// 이름 짝(같은 stem · `<stem>-` 접두 · 옆 `.test`/`.spec`)만 보던 게이트가 같은 세션에서
// 두 번 틀렸다:
//   - lib/learning/kill-switch-banner.js — tests/hooks/session-start-kill-switch-banner.test.js
//     가 import 하는데 stem 이 baseName 으로 "끝나서" 이름 짝이 없었다.
//   - tests/firewall/frontmatter-tools.js — 테스트 헬퍼(테스트 8파일이 import)인데 코드로 셌다.
// 통과 조건은 허용 목록 셋뿐이다: 이름 짝이 있다 / 그 파일로 해석되는 상대 경로를 import·
// require 하는 테스트 파일이 있다 / 게이트가 테스트를 모으는 바로 그 루트(plugins/artibot/tests)
// 아래 파일이다. 그 밖은 — 다른 곳의 `tests` 디렉터리를 포함해 — 전부 지금처럼 지적돼야 한다.
// 아래 음성 대조 (i)~(vi) 가 그 경계를 못박는다.
//
// 가상 파일 트리(mockState.vfs)를 쓰는 이유: 위쪽 테스트의 substring 맵은 '/' 경로 키라
// Windows 에서 hook 이 path.join 으로 만든 '\repo\…' 와 맞지 않는다. 그러면 파일이 "없는"
// 것으로 읽혀 checkMissingTests 가 건너뛰고, 단언이 공허하게 통과한다(이 블록은 양쪽에서
// 같은 경로를 본다).
describe('stop-review-gate — checkMissingTests 테스트 짝 판정 (import 참조 · tests/ 헬퍼)', () => {
  const REPO = '/repo';
  const SOURCE = 'export const x = 1;\n';

  /** '\repo\a' · 'C:\repo\a' · '/repo/a' → '/repo/a' (드라이브 문자는 path.resolve 가 붙인다). */
  const norm = (p) => String(p).replace(/\\/g, '/').replace(/^[A-Za-z]:/, '');

  /**
   * 저장소 상대 경로 → 내용 맵으로 가상 트리를 만든다. 파일의 모든 상위 디렉터리가 존재한다.
   * @param {Record<string, string>} files
   */
  function makeVfs(files) {
    const byPath = new Map(Object.entries(files).map(([rel, body]) => [`${REPO}/${rel}`, body]));
    const children = new Map();
    for (const abs of byPath.keys()) {
      const parts = abs.split('/');
      for (let i = 1; i < parts.length; i += 1) {
        const dir = parts.slice(0, i).join('/') || '/';
        if (!children.has(dir)) children.set(dir, new Map());
        children.get(dir).set(parts[i], i === parts.length - 1 ? 'file' : 'dir');
      }
    }
    return {
      exists: (p) => byPath.has(norm(p)) || children.has(norm(p)),
      readdir: (dir) => [...(children.get(norm(dir)) ?? new Map())].map(([name, kind]) => ({
        name,
        isFile: () => kind === 'file',
        isDirectory: () => kind === 'dir',
      })),
      read: (p) => byPath.get(norm(p)),
    };
  }

  /**
   * `changed` 를 HEAD~1..HEAD 변경으로, `files` 를 디스크로 두고 게이트를 한 번 돌린다.
   * @returns {Promise<{ missing: string[], testReads: string[] }>} "Code without tests" 목록과
   *   읽힌 테스트 파일(.test/.spec) 경로
   */
  async function gate(changed, files) {
    const fs = await import('node:fs');
    // 위 suffix 블록이 readdirSync 구현을 바꿔 둔 채 끝난다(mockClear 는 구현을 되돌리지
    // 않는다). 기본 구현을 다시 건다.
    fs.readdirSync.mockImplementation((dir) => (mockState.vfs ? mockState.vfs.readdir(dir) : []));
    const all = { 'plugins/artibot/CLAUDE.md': '# x\n', ...files };
    for (const f of changed) if (!(f in all)) all[f] = SOURCE;
    mockState.vfs = makeVfs(all);
    mockState.existsSyncResults = { 'CLAUDE.md': true };
    mockState.readStdinResult = Promise.resolve(JSON.stringify({}));
    mockState.execSyncResponses = [
      ['rev-parse --show-toplevel', REPO],
      ['diff --name-status', changed.map((f) => `M\0${f}\0`).join('')],
      ['--check', ''],
    ];
    const testReads = [];
    mockState.readFileSyncImpl = (p) => {
      if (/\.(test|spec)\.[cm]?[jt]sx?$/.test(norm(p))) testReads.push(norm(p));
      const body = mockState.vfs.read(p);
      if (body === undefined) throw new Error(`ENOENT: ${norm(p)}`);
      return body;
    };

    await runHook();

    expect(mockState.writeStdoutCalls).toHaveLength(1);
    const reason = String(mockState.writeStdoutCalls[0].reason ?? '');
    const line = reason.split('\n').find((l) => l.includes('Code without tests: ')) ?? '';
    const missing = line ? line.slice(line.indexOf('Code without tests: ') + 20).split(', ') : [];
    return { missing, testReads };
  }

  const BANNER = 'plugins/artibot/lib/learning/kill-switch-banner.js';
  const BANNER_TEST = 'plugins/artibot/tests/hooks/session-start-kill-switch-banner.test.js';

  it('오탐 1: stem 이 baseName 으로 끝나는 테스트가 import 하면 지적하지 않는다 (kill-switch-banner)', async () => {
    const { missing } = await gate([BANNER], {
      [BANNER_TEST]: "import { featureBannerLine } from '../../lib/learning/kill-switch-banner.js';\n",
    });
    expect(missing).toEqual([]);
  });

  it('오탐 2: tests/ 아래 헬퍼는 테스트가 필요한 코드가 아니다 (frontmatter-tools)', async () => {
    // import 하는 테스트를 일부러 두지 않는다 — 이 판정은 import 폴백 없이 서야 한다.
    const { missing } = await gate(['plugins/artibot/tests/firewall/frontmatter-tools.js'], {
      'plugins/artibot/tests/firewall/unrelated.test.js': "import { x } from '../../lib/other.js';\n",
    });
    expect(missing).toEqual([]);
  });

  it('import 형태 허용 목록: from · 여러 줄 from · 부작용 import · import() · require() · export from', async () => {
    const lib = (n) => `plugins/artibot/lib/forms/${n}.js`;
    const { missing } = await gate(
      ['static', 'multi', 'side', 'dyn', 'req', 'reexp'].map(lib),
      {
        'plugins/artibot/tests/forms/one.test.js': [
          "import { a } from '../../lib/forms/static.js';",
          'import {',
          '  b,',
          '  c,',
          "} from '../../lib/forms/multi.js';",
          "import '../../lib/forms/side.js';",
          "const m = await import('../../lib/forms/dyn.js');",
          '',
        ].join('\n'),
        'plugins/artibot/tests/forms/two.spec.mjs': [
          "const r = require('../../lib/forms/req.js');",
          "export { d } from '../../lib/forms/reexp.js';",
          '',
        ].join('\n'),
      },
    );
    expect(missing).toEqual([]);
  });

  it('이름 짝이 있으면 테스트 파일을 읽지 않는다 — 폴백은 이름 매칭이 실패한 파일에만 돈다', async () => {
    const { missing, testReads } = await gate(['plugins/artibot/lib/x/paired.js', 'plugins/artibot/lib/x/split.js'], {
      'plugins/artibot/tests/x/paired.test.js': '// no import needed\n',
      'plugins/artibot/tests/x/split-edge-cases.test.js': '// no import needed\n',
    });
    expect(missing).toEqual([]);
    expect(testReads).toEqual([]);
  });

  it('음성 대조 (i): 이름 짝도 import 하는 테스트도 없는 lib 파일은 지적된다 — 접미 일치로 통과하지 않는다', async () => {
    const { missing, testReads } = await gate(['plugins/artibot/lib/learning/orphan.js'], {
      // stem 이 "-orphan" 으로 끝나지만 import 하지 않는다. 접미 일치를 받아들였다면 통과했을 것이다.
      'plugins/artibot/tests/learning/feature-orphan.test.js': "import { y } from '../../lib/learning/other.js';\n",
      'plugins/artibot/tests/learning/mentions.test.js': '// orphan.js is described here but never imported\n',
    });
    expect(missing).toEqual(['plugins/artibot/lib/learning/orphan.js']);
    // 자기검증: 폴백이 실제로 테스트 파일을 읽었다(읽지 않고 지적한 것이 아니다).
    expect(testReads.length).toBeGreaterThan(0);
  });

  it('음성 대조 (ii): auth.js 는 oauth.js 만 import 하는 테스트로 통과하지 못한다', async () => {
    const { missing } = await gate(['plugins/artibot/lib/core/auth.js', 'plugins/artibot/lib/core/oauth.js'], {
      'plugins/artibot/tests/core/login-flow.test.js': "import { o } from '../../lib/core/oauth.js';\n",
      'plugins/artibot/tests/core/strings.test.js': "const s = 'see lib/core/auth.js';\nimport { z } from './auth.js';\n",
    });
    // oauth.js 는 실제 import 로 통과하고(폴백이 돌았다는 양성 대조), auth.js 는 남는다.
    // strings.test.js 의 './auth.js' 는 tests/core/auth.js 로 해석되므로 lib/core/auth.js 가 아니다.
    expect(missing).toEqual(['plugins/artibot/lib/core/auth.js']);
  });

  it('음성 대조 (iii): tests 가 디렉터리 세그먼트가 아닌 경로는 헬퍼 제외에 걸리지 않는다', async () => {
    const changed = [
      'plugins/artibot/lib/contests/scorer.js',
      'plugins/artibot/lib/tests-helper.js',
      'plugins/artibot/lib/latests/x.js',
    ];
    const { missing } = await gate(changed, {
      'plugins/artibot/tests/a/unrelated.test.js': "import { u } from '../../lib/u.js';\n",
    });
    expect(missing).toEqual(changed);
  });

  it('음성 대조 (iv): baseName 이 같은 다른 폴더 파일의 import 로는 통과하지 못한다 (lib/a/index.js vs lib/b/index.js)', async () => {
    const { missing } = await gate(['plugins/artibot/lib/a/index.js', 'plugins/artibot/lib/b/index.js'], {
      'plugins/artibot/tests/b/b-module.test.js': "import { b } from '../../lib/b/index.js';\n",
    });
    expect(missing).toEqual(['plugins/artibot/lib/a/index.js']);
  });

  it('음성 대조 (v): vi.mock 이나 tests/ 헬퍼의 import 는 테스트가 import 한 것이 아니다', async () => {
    const { missing } = await gate(['plugins/artibot/lib/m/mocked.js', 'plugins/artibot/lib/m/helped.js'], {
      'plugins/artibot/tests/m/uses-mock.test.js': "vi.mock('../../lib/m/mocked.js', () => ({}));\n",
      'plugins/artibot/tests/m/_harness.js': "import { h } from '../../lib/m/helped.js';\n",
      'plugins/artibot/tests/m/uses-harness.test.js': "import { run } from './_harness.js';\n",
    });
    expect(missing).toEqual(['plugins/artibot/lib/m/mocked.js', 'plugins/artibot/lib/m/helped.js']);
  });

  it('음성 대조 (vi): 테스트 루트 밖의 `tests` 디렉터리 아래 코드는 면제되지 않는다', async () => {
    // 면제는 게이트가 테스트를 모으는 루트(plugins/artibot/tests) 하나에만 걸린다. 다른 곳의
    // `tests` 세그먼트까지 면제하면 lib/**/tests/*.js 같은 제품 코드가 조용히 빠진다.
    const outside = [
      'plugins/artibot/lib/foo/tests/helper.js',
      'tests/root-helper.js',
      'plugins/artibot-cowork/tests/helper.js',
    ];
    const { missing } = await gate(['plugins/artibot/tests/firewall/frontmatter-tools.js', ...outside], {
      'plugins/artibot/tests/a/unrelated.test.js': "import { u } from '../../lib/u.js';\n",
    });
    // 루트 안의 헬퍼(양성 대조)는 빠지고, 루트 밖 셋은 남는다.
    expect(missing).toEqual(outside);
  });

  it('기존 이름 규칙은 그대로다: `<stem>-` 접두 테스트 (git-backend-security) — Windows 에서도 공허하지 않게', async () => {
    const { missing } = await gate(['plugins/artibot/lib/swarm/git-backend.js'], {
      'plugins/artibot/tests/swarm/git-backend-security.test.js': '// covers git-backend by name\n',
    });
    expect(missing).toEqual([]);
  });
});
