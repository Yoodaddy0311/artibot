# 벤치마크 보고서: affaan-m/ECC

| 항목 | 값 |
|---|---|
| 대상 | affaan-m/ECC (npm `ecc-universal` 2.2.3, `VERSION`=2.2.3) |
| Source | 리더 클론 `bench/ecc` @ `4adeee6732a12d1540f49a4d50a38ce8c97f9a53` (2026-11-19 20:13 -0500, depth 1) — 아래 모든 `경로:줄` 은 이 커밋 기준 |
| 측정 | 2026-12-07 21:38~21:49 (클론은 정적 트리라 동시 편집 없음) |
| 분석관 | repo-benchmarker (bench-13e0a2-ecc) |

## 요약

ECC 는 Claude Code 를 중심으로 20개 남짓한 AI 코딩 하네스(Cursor·Codex·Gemini·Kiro·OpenCode·Pi 등)에 같은 에이전트·스킬·훅·규칙 묶음을 깔아 주는 "하네스 운영체제" 성격의 대형 플러그인이다.
정본은 `skills/`·`commands/`·`agents/`·`hooks/hooks.json`·`scripts/` 이고, 리더가 센 수치(SKILL.md 1,089 등)의 대부분은 번역본(`docs/<언어>/`)과 하네스별 미러다 — 중복을 빼면 스킬 328·커맨드 99·에이전트 72 로 README 주장과 정확히 일치한다.
강한 곳은 훅 엔지니어링(디스패처·프로파일·fail-closed)과 CI(9셀 매트릭스·검증기 14종·커버리지 80% 게이트)이고, 약한 곳은 손으로 관리하는 미러의 내용 드리프트(.kiro 43/43 불일치), 기본값이 꺼져 있는 안전·학습 장치, 얇은 단계적 로딩이다.
가져올 만한 것은 ① 편집 전 "사실을 대라"고 요구하는 GateGuard ② 위험 설정 파일(린터·포매터) 수정 차단 훅 ③ 훅 ID 단위 끄기 + 프로파일 3단이다.

가중합: **80.0 / 100 (80.0%, N/A 0개)**

## 0. 읽은 곳 / 안 읽은 곳 (4,951 파일 중)

| 구분 | 영역 | 깊이 |
|---|---|---|
| 읽음(설정) | `package.json`, `hooks/hooks.json`(파싱), 다른 훅 설정 6종(`.cursor/hooks.json` 등, 파싱), `.mcp.json`·`mcp-configs/mcp-servers.json`(파싱), `.github/workflows/ci.yml`(잡·스텝 이름 + 20~45·370~395행), `skills/continuous-learning-v2/config.json` | 전체 또는 구조 파싱 |
| 읽음(소스, 헤더·grep 수준) | `scripts/ci/` 5종(validate-skills, validate-skill-host-compat, validate-agents, validate-commands, generate-command-registry, catalog), `scripts/build-pi-core.js` 헤더, `scripts/hooks/` 14종 헤더(bash-hook-dispatcher, block-no-verify, config-protection, gateguard-fact-force, pre-bash-commit-quality, context-gate, hookify-runtime, governance-capture, observe-runner, evaluate-session, session-end, session-start, session-start-bootstrap, stop-format-typecheck), `scripts/lib/hook-flags.js` 헤더, `scripts/release.sh` grep, `instinct-cli.py` docstring, `observer-loop.sh` grep | 헤더 주석 + 표적 grep. 본문 로직 전수 확인 아님 |
| 읽음(문서) | `agents/*.md` 72개 frontmatter(grep), `agents/planner.md` 앞 12행, `commands/` 목록·frontmatter grep, 커맨드 5개 머리(orch-build-mvp, multi-execute 제목, model-route, legacy tdd shim), 스킬 6개 머리·제목(orch-pipeline, tdd-workflow, delivery-gate, verification-loop, skill-comply, story-lifecycle 87행), `CLAUDE.md` 앞 30행, `README.md` 머리 + 145~151·1864행, `ecc2/README.md` 머리, `CHANGELOG.md` 제목 | 머리·제목 위주 |
| 읽음(테스트) | 633개 중 15개 층화 표본(grep 수준: test 수·spawn·readFile·require 대상) | §F24 |
| 세기만 함 | SKILL.md·커맨드·에이전트 전 위치(이름·sha256), `docs/<언어>/` 파일 수, 훅 스크립트 참조 그래프(grep) | 계수·해시 |
| **안 읽음 → 관련 진술은 `미확인`** | `docs/` 본문 1,550개(번역 1,406 + 영문 144 — 이름만 봄), `docker/` 333, `examples/` 89, `assets/` 54, `src/`(Python 24), `ecc2/src` Rust 본문(14,218행), `scripts/lib/` 124개 본문, 스킬 본문 ~320개, 에이전트 본문 71개, 테스트 618개, `rules/` 본문 122개, `manifests/` 내용, `ci.yml` 외 워크플로 14개(이름만), `.opencode/`·`.kiro/` 내용(해시만), `SOUL.md`, `the-*-guide.md` 3개 | — |

실행 관련 고지: 클론 안의 스크립트는 실행하지 않았다. 단 `node -e "require('./package.json')"` 를 클론을 cwd 로 1회 돌려 JSON 을 읽었다(JSON require 는 코드 실행이 아님). 나머지 JSON 파싱은 클론 밖 스크래치 스크립트가 `fs.readFileSync` 로 읽었다.

프롬프트 인젝션: `docs/<언어>/` 를 제외한 `*.md` 에서 3개 문구("ignore previous instructions" 등)를 grep → 1건, `skills/story-lifecycle/SKILL.md:87` 인데 "그런 지시는 데이터로 취급하라"는 **방어 문맥**이다. 인젝션 시도는 발견 못 함(검사 범위 = 위 grep 하나, 번역본·비md 미검사). 별건: `package.json` 의 `welcome` 스크립트에 컴퓨트 스폰서 홍보문이 들어 있다(설치 후 출력되는 상업 문구, 인젝션은 아님).

## 중복 제거 표

방법: ① 위치 분류(`docs/<언어코드>/` = 번역본, `pi/`·`.agents/`·`.kiro/`·`.cursor/`·`.opencode/`·`legacy-command-shims/`·`.claude/` = 하네스 미러, `skills/`·`commands/`·`agents/` = 정본) ② **이름 기준**(디렉터리명/파일명) 고유 수 ③ **내용 해시**(sha256 앞 12자) 로 미러 ↔ 정본 바이트 동일 여부. 측정 21:40~21:45.

| 종류 | 제거 전(리더 find) | 번역본 | 하네스 미러 | 정본 | 고유(이름 기준, 번역 제외) | 내용 해시 결과 |
|---|---|---|---|---|---|---|
| 스킬 SKILL.md | 1,089 | 518 (ja-JP 228 · zh-CN 183 · tr 38 · es 38 · zh-TW 16 · ko-KR 15) | 243 (pi 138 · .agents 49 · .kiro 43 · .cursor 13) | **328** (`skills/`) | **330** (정본 328 + `ecc-conventions`(.agents 전용) + `ecc-council`(pi 의 council 개명)) | 비번역 571개 → 고유 해시 426 |
| 커맨드 *.md | 454 | 281 (ja-JP 88 · zh-CN 79 · tr 30 · es 30 · zh-TW/pt-BR/ko-KR 각 18) | 74 (.opencode 35 · pi 24 · legacy-shims 12 · .claude 3) | **99** (`commands/`) | **115** (99 + legacy 12 + .claude 3 + .opencode `security` 1) | pi 24/24 동일, .opencode 29/29 상이 |
| 에이전트 *.md | 311 | 201 (docs 7개 언어 199 + CL-v2 observer 번역 2) | 33 (.kiro md, 별도 .json 33 동반) | **72** (`agents/`) | **72** (+ 스킬 내장 5: lead-intelligence 4, CL-v2 observer 1) | .kiro 33 이름 전부 정본에 있음 |

미러 ↔ 정본 스킬 내용 비교(이름 매칭분):

| 미러 | 동일 | 상이 | 정본 없음 | 동기화 방식 | 드리프트 게이트 |
|---|---|---|---|---|---|
| `pi/core/skills` | 137 | 0 | 1 (ecc-council) | **생성**: `scripts/build-pi-core.js:3` "Regenerate pi/core/ deterministically from manifests/pi-core.json" | **있음, fail-closed**: `.github/workflows/ci.yml:377-380` 재생성 후 `git diff --exit-code pi/core` |
| `.agents/skills` (Codex) | 7 | 41 | 1 | 상이분은 frontmatter 변환(`origin`→`metadata`) 확인(표본 1건). 생성 스크립트 여부 미확인 | **부분**: `scripts/ci/validate-skill-host-compat.js:11-16` frontmatter allowlist·이름/부분집합 드리프트만 fail-closed. 본문 드리프트는 안 봄 |
| `.cursor/skills` | 1 | 12 | 0 | 같은 형태(표본 1건: 본문 문장도 다름) | 위와 같은 검사(이름·frontmatter) |
| `.kiro/skills` | 0 | 43 | 0 | 생성기 못 찾음 → 손 관리로 보인다(추론). 표본 1건에서 `description` 문구 자체가 다름 | **없음**(grep `\.kiro/skills` → `tests/ci/agent-instruction-safety.test.js:34` 의 파일 1개 참조뿐) |

## A. 점수표 (대상만 채점)

| # | 항목 | 가중 | 점수 | 가중점 | 근거 |
|---|---|---|---|---|---|
| 1 | Agent Architecture | 15 | 8 | 12.0 | 정본 72개 전부 `model`·`tools` 필수(`scripts/ci/validate-agents.js:10`, 미지 모델 ERROR `:108`). 티어 haiku 6 · sonnet 62 · opus 4(`agents/planner.md:4` `model: opus`). 언어별 reviewer/build-resolver 다수로 역할 분리는 넓지만 변형 반복이 많고 effort 필드 0/72 |
| 2 | Orchestration Patterns | 15 | 7 | 10.5 | `skills/orch-pipeline/SKILL.md:76` "The two gates" + orch-* 6종, GAN planner/generator/evaluator 에이전트, tmux 워크트리 오케스트레이터 코드(`scripts/lib/tmux-worktree-orchestrator.js`, 598행, 테스트 有), 멀티모델 라우팅(`commands/multi-execute.md:180-199` Antigravity/Codex 외부 CLI). 네이티브 팀 API 사용은 얕음(정본 커맨드 0, 스킬 중 TeamCreate 1·SendMessage 0) |
| 3 | Skill System | 10 | 8 | 8.0 | 고유 328(README `README.md:145` 주장과 일치, `scripts/ci/catalog.js` 가 계수 검증). 메타 도구(skill-comply·skill-stocktake·skill-scout·/skill-create). 단 frontmatter 검사는 기본 WARN(`scripts/ci/validate-skills.js:17-19`), references 분리 17/328 |
| 4 | Command System | 10 | 7 | 7.0 | 99개 + 레지스트리 생성·`--check`(`scripts/ci/generate-command-registry.js`, `package.json:567` test 체인), 교차참조 검증(`scripts/ci/validate-commands.js`). 인자 처리는 얕음: `$ARGUMENTS` 33/99, `argument-hint` 16/99. README 스스로 "legacy command shims"로 격하(`README.md:145`) |
| 5 | Hook System | 10 | 9 | 9.0 | Claude 8개 이벤트·28개 항목(`hooks/hooks.json:3,105,125,137,158,181,203,286`), Cursor 15개 이벤트, Kiro 13개, Codex/Qoder/Antigravity 별도 설정. 디스패처가 첫 deny 에서 중단하고 stdin 불완전 시 exit 2(`scripts/hooks/bash-hook-dispatcher.js:110-123,208-214`). 프로파일 3단 + ID 단위 끄기(`scripts/lib/hook-flags.js:7-8`). 훅 테스트 94개. 감점 요인: 시크릿 감지는 opt-in 로깅(`scripts/hooks/governance-capture.js:15,295`), 스크립트 64 중 7개 미배선 |
| 6 | API Integration | 10 | 9 | 9.0 | 설치 타깃 17종(`scripts/lib/install-targets/`) + kiro·trae·pi·qoder 디렉터리, 자체 메모리 MCP 서버(`scripts/memory-mcp.mjs`, 691행, bin `ecc-memory-mcp`), MCP 템플릿 37종(`mcp-configs/mcp-servers.json`), 기본 활성 MCP 는 1종(`.mcp.json`, chrome-devtools) |
| 7 | Code Quality | 10 | 8 | 8.0 | CJS, 런타임 의존 5개(`package.json` dependencies), `scripts/` JS 396개·112,842행, 커버리지 80% 강제(`package.json:570`). 경계 입력 처리(`hook-input`·`hook-watchdog`, `scripts/hooks/posttooluse-dispatcher.js:12-13`). 감점: 단일 파일 비대(`gateguard-fact-force.js` 2,848행, `powershell-destructive-command.js` 2,244행) |
| 8 | Documentation | 5 | 8 | 4.0 | README 2,224행 + zh-CN 864행, 영문 docs 144개(아키텍처 `docs/ECC-2.0-REFERENCE-ARCHITECTURE.md` 등, 본문 미확인), 번역 1,406개·17개 로캘, `CLAUDE.md` 테스트 실행법(`CLAUDE.md:18-30`). 감점: README 과대(2,224행) |
| 9 | CI/CD & Validation | 5 | 9 | 4.5 | 워크플로 15개, 테스트 매트릭스 9셀(3 OS × Node 18/20/22 × npm/pnpm/yarn/bun, `.github/workflows/ci.yml:36-45`), 검증기 14종 체인(`package.json:564`), 팩 설치 수명주기 잡, pi 드리프트, 공급망 IOC 스캔, 워크플로 보안 검증 |
| 10 | Innovation | 10 | 8 | 8.0 | GateGuard "사실 강제"(`scripts/hooks/gateguard-fact-force.js` 헤더), git 훅 우회 차단의 정적 셸 모델(`scripts/hooks/block-no-verify.js` 헤더), 안전 검사 붙은 큐레이션 미러 생성(`scripts/build-pi-core.js:15-22`), 스킬 준수율 측정(`skills/skill-comply/SKILL.md:3`), 프로젝트 범위 instinct + 신뢰도 하한 주입(`scripts/hooks/session-start.js:128-157`) |
| | **합계** | 100 | | **80.0 / 100 (80.0%, N/A 0개)** | 분모 100 = 10개 항목 모두 존재 |

N/A: 없음. 10개 축 전부 구조 스캔에서 존재 확인.

## B. 기능 매트릭스 (28칸)

| # | 기능 | 값 | 수치·근거 |
|---|---|---|---|
| F1 | 고유 스킬 수 | O | 정본 **328** / 이름 고유 330 / 제거 전 1,089(번역 518 + 미러 243 + 정본 328). 중복 표 참조 |
| F2 | 스킬 작성 표준·메타스킬 | O | `/skill-create`(`commands/skill-create.md`), skill-comply·skill-stocktake·skill-scout·skill-health. CONTRIBUTING 체크리스트(When to Activate·Anti-Patterns·500/800행 상한)는 기본 WARN(`scripts/ci/validate-skill-host-compat.js:17-18`) |
| F3 | 스킬 품질 게이트 | △ | 구조 검사 + host-compat 는 fail-closed(`validate-skill-host-compat.js:20`), frontmatter 는 기본 WARN(`validate-skills.js:17-19`). 스킬별 테스트 59개(tests/skills 29 + skills/*/tests 30). skill-comply 는 도구이지 CI 게이트 아님(CI 배선 미확인) |
| F4 | 단계적 로딩 | △ | `references/` 보유 17/328, 부속 파일 보유 47/328. SKILL.md 행수 최소 34 · 중앙 190 · 최대 950 |
| F5 | 슬래시 커맨드 | O | 정본 **99**, 이름 고유 115(레거시 shim 12 포함), 번역 281 |
| F6 | 서브에이전트 정의 | O | 정본 **72**, 역할: planner·architect·code-reviewer·security-reviewer·tdd-guide + 언어별 reviewer ~25·build-resolver ~13 + 마케팅·SEO 등 |
| F7 | 모델·effort 정책 | △ | 모델 티어 O(haiku 6 · sonnet 62 · opus 4, 검증 `validate-agents.js:108`), effort 0/72, `/model-route` 는 권고형(`commands/model-route.md:2`) |
| F8 | 병렬 서브에이전트·팀 | O | tmux 워크트리 병렬(`scripts/lib/tmux-worktree-orchestrator.js` + `tests/lib/tmux-worktree-orchestrator.test.js`), `multi-execute` Route C 병렬 호출, team-builder 스킬. 네이티브 Agent Teams API 는 스킬 1개만 언급 |
| F9 | 계획→구현→검수 | O | `skills/orch-pipeline/SKILL.md:56,76`(phases·two gates), orch-* 6종, prp-plan→prp-implement→prp-pr, GAN 3역 에이전트. 강제 수단은 프롬프트 수준으로 보인다(추론) |
| F10 | git worktree 병렬 | O | `scripts/worktree-lifecycle.js`(166행), `scripts/orchestrate-worktrees.js`, 테스트 `tests/lib/worktree-lifecycle.test.js` |
| F11 | 자율 장기 실행 | O | `/loop-start`·`/loop-status`, `scripts/loop-status.js`(820행 + 테스트), loop-operator 에이전트, santa-loop, ecc2 데몬 모드(알파, `ecc2/README.md`) |
| F12 | TDD 강제 | △ | `skills/tdd-workflow/SKILL.md:29,39`(RED/GREEN 증거 매핑), tdd-guide 에이전트, Kiro `tdd-reminder.kiro.hook`. Claude 훅에서 테스트 선행 강제 없음 |
| F13 | 완료 전 검증 게이트 | △ | `verification-loop` 스킬(문서), `delivery-gate` Stop 훅은 스킬 동봉(`skills/delivery-gate/hooks/quality-gate.py`)이고 `hooks/hooks.json` 미등록. 등록된 `stop-format-typecheck` 는 비차단(`scripts/hooks/stop-format-typecheck.js:115,159`) |
| F14 | 코드리뷰·교차검수 | O | code-reviewer + 언어별 reviewer ~25, `/code-review`·`/review-pr`·`/astra-review`, council 스킬, `.coderabbit.yaml`·`greptile.json` |
| F15 | 체계적 디버깅 | △ | `agent-introspection-debugging` 스킬, build-error-resolver 류, silent-failure-hunter. 범용 디버깅 절차 스킬은 이름으로 못 찾음(grep `root cause\|systematic debug` → 8개 스킬이 언급만) |
| F16 | 훅 (등록 이벤트 수) | O | Claude **8개 이벤트 / 28 항목**, Cursor 15 이벤트, Kiro 13 훅, Codex·Qoder SessionStart 1. `scripts/hooks/` 64개 중 57개 설정·디스패처에서 도달, 7개 미배선(아래 C 약점 3) |
| F17 | 보안·가드 훅 | O | git 훅 우회 차단(`block-no-verify.js`), 린터 설정 수정 차단 exit 2(`config-protection.js` 헤더), 파괴적 Bash/PowerShell 사실 강제(`gateguard-fact-force.js:13,30`), 커밋 품질 exit 2(`pre-bash-commit-quality.js`). 시크릿 **차단** 훅은 못 찾음 — 감지는 opt-in 기록만(`governance-capture.js:15,295`) |
| F18 | 세션 시작 컨텍스트 주입 | O | `scripts/hooks/session-start.js:5-9`(직전 세션 요약·학습 스킬), instinct 신뢰도 하한·개수 상한(`:128-157`), 진입은 `session-start-bootstrap.js:61` |
| F19 | 세션 핸드오프·메모리 | O | Stop 마다 세션 파일 갱신(`scripts/hooks/session-end.js` 헤더), `/save-session`·`/resume-session`·`/sessions`, 메모리 MCP(`scripts/memory-mcp.mjs`), ecc2 SQLite 세션 저장(알파) |
| F20 | 자가 학습·패턴 축적 | △ | **수집 경로는 실제 코드**: PreToolUse `.*` → `observe-runner.js` → `observe.sh`(977행). instinct CLI 2,332행(status/import/export/evolve/promote/prune). **분석(관찰자) 루프는 기본 OFF**(`skills/continuous-learning-v2/config.json:4` `"enabled": false`), Stop 의 `evaluate-session.js:115-119` 는 "평가하라" 넛지일 뿐. 기본 설치에서 자동 학습 루프는 닫히지 않는다 |
| F21 | MCP 통합 | O | 기본 1(`.mcp.json`), 템플릿 37(`mcp-configs/mcp-servers.json`), 자체 메모리 MCP 서버, MCP 헬스체크 훅(`hooks/hooks.json` PreToolUse `^mcp__` + PostToolUseFailure) |
| F22 | 멀티 하네스 | O | **21개 이름**: 설치 타깃 17(adal, antigravity, claude, codebuddy, codex, copilot, cursor, gemini, grok, hermes, joycode, kimi, mistral-vibe, openclaw, opencode, qwen, zed — `scripts/lib/install-targets/`) + kiro·trae·pi·qoder 디렉터리. 하네스별 실제 작동은 미확인 |
| F23 | 설치 경로 | O | Claude 마켓플레이스(`.claude-plugin/marketplace.json`), npm bin `ecc`/`ecc-install`, `install.sh`·`install.ps1`, plugin.json 7개, CI 팩 설치 수명주기 잡(`ci.yml` packed-install-lifecycle) |
| F24 | 자동 테스트 | O | 테스트 파일 **633**(tests/ 576 · skills 30 · docker 24 · 기타 3), 자체 러너 `tests/run-all.js:10`(`tests/**/*.test.js`). 표본 15/633(디렉터리별 25번째마다): 행동 11(프로세스 spawn 또는 모듈 require 후 실행 — hooks 3·lib 3·scripts 3·skills 2), 구조 4(문서·frontmatter 문자열 단언 — ci 2·docs 2) |
| F25 | CI 워크플로 | O | **15개**. ci.yml 잡: test(9셀) · pack-installer · packed-install-lifecycle · validate(14종) · pi-core 드리프트 · python-tests · rails-security-fixture · security · coverage(80%) · lint. 별도: supply-chain-watch·npmscan·pr-burst-guard·SLSA3 |
| F26 | 릴리스·버전 | O | `VERSION` 2.2.3, `scripts/release.sh:8-23` 가 매니페스트 최소 11곳 동기화(9~13행 미확인), `release-approval-gate.js`, `verify-release-gates.js`. CHANGELOG 는 1.8.0 이후 9개 제목만(344행) |
| F27 | 비개발 도메인 | O | marketing-agent·seo-specialist 에이전트, marketing-campaign·brand-voice·video-editing·manim-video·market-research·visa-doc-translate 스킬 |
| F28 | 다국어 | O | 번역 1,406개 / 17 로캘(ja-JP 524 · zh-CN 416 · tr 142 · es 142 · ko-KR 64 · zh-TW 58 · pt-BR 47 · 나머지 10개 로캘 1~2개씩 = 사실상 7개 언어), `README.zh-CN.md`. 다국어 **트리거**는 미확인 |

"X" 칸 없음. 범위를 좁힌 칸: F15(이름·문구 grep), F17 시크릿 차단(scripts/hooks 기준 — `.cursor/hooks`·`.kiro/hooks` 내용 미확인).

## C. 정체·강점·약점·배울 점

**한 줄 정체**: Claude Code 를 중심으로 21개 AI 코딩 하네스에 에이전트 72·스킬 328·훅·규칙을 한 번에 설치·동기화하는 대형 범용 하네스 배포판(개인·팀 개발자 대상, 2.0 Rust 제어평면은 알파).

| | 강점 | 근거 |
|---|---|---|
| S1 | 훅 엔지니어링: 디스패처 1프로세스가 여러 Bash 가드를 돌리고 첫 deny 에서 멈추며, stdin 이 잘리면 차단(fail-closed). 프로파일 3단 + 훅 ID 단위 끄기 | `scripts/hooks/bash-hook-dispatcher.js:25-70,110-123,208-214`, `scripts/lib/hook-flags.js:7-8` |
| S2 | CI 폭: 3 OS × 3 Node × 4 패키지매니저 매트릭스, 검증기 14종, 커버리지 80%, 팩 설치 수명주기 | `.github/workflows/ci.yml:36-45,252`, `package.json:564,570` |
| S3 | 생성형 미러 + 드리프트 게이트(pi/core): 재생성 후 `git diff --exit-code`, 생성 시 엔드포인트·다운로드-실행·비밀·절대경로 검사 | `scripts/build-pi-core.js:15-22`, `.github/workflows/ci.yml:377-380` |

| | 약점 | 근거 |
|---|---|---|
| W1 | 손 관리 미러의 내용 드리프트: .kiro 43/43, .agents 41/49, .cursor 12/13 이 정본과 바이트 상이. 이름·frontmatter 만 검사하고 본문 드리프트 게이트 없음(.kiro 는 그것도 없음) | 중복 표, `scripts/ci/validate-skill-host-compat.js:11-16` |
| W2 | 중요한 안전·학습 장치가 기본 OFF: 시크릿 감지 opt-in·기록만, 컨텍스트 게이트 advisory, 학습 관찰자 off, delivery-gate 미등록 | `governance-capture.js:15,295`, `context-gate.js:11`, `continuous-learning-v2/config.json:4`, `hooks/hooks.json`(delivery-gate 부재) |
| W3 | 표면 과대·사장 코드: 훅 스크립트 7/64 가 설정·디스패처 어디서도 안 불림(테스트·설계문서만 참조: context-prompt-suggestions, insaits-security-wrapper(+monitor.py), post-edit-typecheck, pre-write-doc-warn, run-with-flags-shell.sh(+check-hook-enabled)). 스킬 frontmatter 검사 기본 WARN. README 2,224행 | 참조 grep(21:44, `.git`·번역본 제외 전역), `validate-skills.js:17-19` |

**Artibot 이 배울 만한 것** (Artibot 측 grep: 21:47, Artibot 리포 `*.js/*.json/*.yml/*.md`, node_modules·.git 제외, 읽기 전용)

| # | 무엇인가 | 왜 좋은가 | 채택하면 | Artibot 측 |
|---|---|---|---|---|
| L1 | GateGuard 사실 강제: 파일을 처음 고치기 전에 "확실한가?" 대신 그 파일의 import 하는 곳·공개 API·데이터 스키마를 적게 하고, 파괴적 명령엔 대상 목록·되돌리기 계획을 요구 | "확실한가?"엔 모델이 늘 "예"라 답하지만, 사실을 적으려면 실제로 조사해야 한다(`gateguard-fact-force.js` 헤더 2~13행) | 첫 편집 전 조사가 강제되어 "확인 안 하고 추론으로 메우기"가 훅 수준에서 줄어든다 | `fact-forc\|first-touch` grep → 무관 1건(`plugins/artibot/commands/excel.md:65` 마케팅 용어). 다른 이름의 동등 장치는 **미확인** |
| L2 | 설정 보호 훅: 기존 린터·포매터 설정 파일 수정을 exit 2 로 막고 "코드를 고쳐라"로 돌려보냄(신규 생성은 허용) | 에이전트가 검사를 통과하려고 설정을 완화하는 흔한 우회를 기계적으로 막는다(`config-protection.js` 헤더) | 사용자 규칙 "게이트를 통과시키려 게이트를 깎지 않는다"가 문서가 아니라 훅으로 강제된다 | 동일 명칭 grep 0건. 동등 장치 **미확인** |
| L3 | 훅 프로파일 3단(minimal/standard/strict) + `ECC_DISABLED_HOOKS=<id,...>` 로 훅 하나만 끄기 | 오탐 난 훅 하나 때문에 전체 플러그인/마스터 스위치를 끌 필요가 없다(`scripts/lib/hook-flags.js:7-8`, `hooks/hooks.json` 의 프로파일 인자 24건) | 사용자가 특정 가드만 일시 해제 가능, 나머지 보호는 유지 | `HOOK_PROFILE\|DISABLED_HOOKS\|hookProfile` grep 0건. 단 메모리상 Artibot 에 kill-switch/마스터 스위치가 있음 → 훅 단위 해제가 다른 이름으로 있는지 **미확인**. 주의: 디스패처 통합(S1)은 메모리 기록상 2026-11-07 "PreToolUse 통합 금지" 결정과 충돌할 수 있어 L3 는 ID 단위 끄기만 제안 |

이미 Artibot 에 있는 것(채택 대상 아님): 생성 문서 + `--check` 드리프트 게이트 → `plugins/artibot/package.json:37` `gen-skill-docs.js --check`. README 계수 게이트 → `plugins/artibot/package.json:45` `sync-readme-claims.js --check`(ECC `catalog.js` 와 동일 계열).

**리더 계수와의 대조**

| 항목 | 리더(21:35) | 내 값 | 판정 |
|---|---|---|---|
| 파일 | 4,951 | 4,951 (`.git` 제외) | 일치 |
| SKILL.md | 1,089 | 1,089 = 번역 518 + 미러 243 + 정본 328 | 일치. 고유는 328(정본)/330(이름) |
| commands/*.md | 454 | 454 = 번역 281 + 미러 74 + 정본 99 | 일치 |
| agents/*.md | 311 | 311 = 번역 201 + .kiro 33 + 스킬 내장 5 + 정본 72 | 일치 |
| hooks.json | 5 | 5 (Claude 정본 `hooks/hooks.json`, Cursor `.cursor/hooks.json`, Antigravity `.antigravity-plugin/hooks.json`, 메모리 지속 예시 `hooks/memory-persistence/hooks.json`, Cursor 스캐폴드 `scaffolds/cursor/hooks.json`) | 일치. 단 이름이 다른 훅 설정 3개(`hooks/codex-hooks.json`·`qoder-hooks.json`·`antigravity-hooks.json`)와 `.kiro/hooks/*.kiro.hook` 13개가 빠져 있음 |
| 훅 스크립트 | 181 | 181 = `*/hooks/*` 아래 js/sh/py/mjs/ts — 그중 **95 개가 `tests/` 의 테스트 파일**. 테스트 제외 실제 훅 스크립트 86(scripts 65 · .cursor 16 · skills 3 · hooks/ 2) | 수치 일치, 해석 교정: 181 은 훅 스크립트 수가 아님 |
| 테스트 파일 | 633 | 633 | 일치 |
| 워크플로 | 15 | 15 | 일치 |
| plugin.json | 7 | 7 | 일치 |
| README 줄 | 3,088 | 2,224 + 864 = 3,088 | 일치 |

## 미확인

- `.agents`·`.cursor`·`.opencode` 미러가 생성 스크립트로 만들어지는지(`sync-ecc-to-codex.sh`·`build-opencode.js` 존재는 확인, 출력 대상·내용 미확인) — 손 관리 판정은 .kiro 에 한해 "추론"
- 번역본 드리프트 게이트 유무(검색 안 함)
- 21개 하네스 각각의 실제 작동(설치 타깃 파일 존재만 확인)
- `pre-bash-commit-quality.js`·`.cursor/hooks`·`.kiro/hooks` 의 시크릿 차단 여부
- skill-comply·harness-audit 이 CI 에서 돌아가는지
- 7개 미배선 훅 스크립트가 문서상 opt-in 수동 배선 대상인지(설계문서 본문 미확인)
- 테스트 618/633 의 성격(표본 15 밖), CI 최근 실행 결과(그린 여부)
- `docs/` 본문, `ecc2/src`, `src/`(Python), `scripts/lib/` 본문, `rules/` 본문
- Artibot 측 L1~L3 동등 장치(이름이 다르면 grep 에 안 걸림)
