# REPO BENCHMARK REPORT — obra/superpowers

| 항목 | 값 |
|---|---|
| Target | obra/superpowers (https://github.com/obra/superpowers) |
| Source | https://github.com/obra/superpowers@22f0b46 (shallow — `git rev-parse --is-shallow-repository` = true, 리더 클론 재사용, HEAD 커밋시각 2026-11-03 14:17 -0800, 워킹트리 변경 0) |
| 버전 | v7.0.2 (`package.json:3`, `RELEASE-NOTES.md:3`) |
| Baseline | Artibot 고정 기준선 — 리더가 별도 게재. 이 보고서는 대상 레포만 채점 |
| Date | 2026-12-07 (클론 측정 21:39~21:44, Artibot 읽기전용 대조 21:45) |
| Analyst | repo-benchmarker (bench-13e0a2-superpowers) |

## 요약

superpowers 는 "코딩 에이전트에게 개발 규율을 입히는" 스킬 15개짜리 라이브러리로, 커맨드·에이전트 정의·가드 훅 없이 세션 시작 훅 하나가 `using-superpowers` 스킬 전문을 주입해 나머지 스킬을 자동 발동시키는 구조다.
강점은 스킬 본문의 강제력(철칙 + 합리화 반박표 + 레드플래그)과, 브레인스토밍→스펙→계획→서브에이전트 구현·검수→브랜치 마무리로 이어지는 파이프라인의 정밀함(컴팩션을 견디는 원장, 5라운드 상한 수정 루프, 범위 가드가 달린 보조 스크립트), 그리고 15개 하네스 중 7개에 실제 동작 코드를 둔 이식성이다.
약점은 강제 장치가 전부 프롬프트와 사람 리뷰에 있다는 점이다 — CI 워크플로 0, pre-commit 은 gitignore 된 `evals/` 만 겨냥해 추적 파일에 효과 0, 스킬 준수 eval 은 클론 밖 별도 레포에 있다.
Artibot 이 가져갈 만한 것은 ① 줄 수가 아닌 바이트/문자 기준 SKILL.md 크기 게이트(Artibot `social-media` 스킬이 줄 게이트는 통과하고 2만 자 선은 넘는다), ② "기준선 실패 유형별로 문구 형식을 고르는" 스킬 작성표, ③ "스킬 호출 전에 다른 도구를 먼저 썼는가"를 잡는 라이브 발동 테스트다.

---

## A. 점수표 (대상 레포만)

| # | 항목 | 가중 | 점수 | 가중 기여 | 근거 (클론 루트 기준) |
|---|---|---|---|---|---|
| 1 | Agent Architecture | 15 | 5 | 7.5 | 에이전트 정의 파일 0(`find -path '*agents*' -name '*.md'` → 스킬 파일 2건만 매치, 정의 아님). 대신 역할 프롬프트 템플릿 16개: SDD 3(`skills/subagent-driven-development/implementer-prompt.md`, `task-reviewer-prompt.md`, `re-review-prompt.md`) + `skills/requesting-code-review/code-reviewer.md` + `skills/brainstorming/builder-check-prompt.md` + 진단 분석관 11(`skills/diagnosing-superpowers/prompts/`). 구현자 "서브에이전트 금지" 계약(`skills/subagent-driven-development/SKILL.md:225-230`), 모델 티어 선택은 산문뿐(`SKILL.md:140-175`) — 설정·코드·도구 제한 없음. 모두 `general-purpose` 로 디스패치(`skills/requesting-code-review/SKILL.md:33`) |
| 2 | Orchestration Patterns | 15 | 8 | 12.0 | brainstorming HARD-GATE(`skills/brainstorming/SKILL.md:269-283`) → 스펙 저장(`:246`) → writing-plans(`skills/writing-plans/SKILL.md:16,59`) → SDD 과업별 구현+검수+최종 전체 검수(`skills/subagent-driven-development/SKILL.md:8,59-99`) → finishing(`skills/finishing-a-development-branch/SKILL.md:53-62`). 컴팩션 생존 원장(`SDD SKILL.md:108-128`, `references/resuming.md:6-12`), 수정 루프 5라운드 상한+4~5라운드 상위 모델+차단기(`references/fix-loop.md:20-21,29,59`), BASE 범위 가드(`scripts/review-package:38-41`). 라이브 통합 테스트가 스킬 호출·서브에이전트 ≥2·구현 결과를 단언(`tests/claude-code/test-subagent-driven-development-integration.sh:206-251`). 9 가 아닌 이유: 병렬 구현은 명시적으로 금지(`SDD SKILL.md:235`)이고 강제는 프롬프트 수준 |
| 3 | Skill System | 10 | 8 | 8.0 | 고유 15개, SKILL.md 합계 3,358줄(`wc -l skills/*/SKILL.md`), 보조 파일 65개(skills/ 80파일 − SKILL.md 15). 메타스킬 `writing-skills` — "NO SKILL WITHOUT A FAILING TEST FIRST"(`skills/writing-skills/SKILL.md:163-166`), 실패유형→문구형식 표(`:248-263`), 마이크로 테스트(`:295-305`). 게이트: 바이트 상한(`tests/skill-size/test-skill-size.sh:16`), 개발 자료 반입 금지(`tests/skill-layout/test-no-dev-files-in-skills.sh:16`). 도메인은 개발 프로세스로 좁음, 강제 CI 없음 → 9 미만 |
| 4 | Command System | 10 | **N/A** | — | 커맨드 축 자체가 없음: `commands/` 디렉터리·커맨드 매니페스트 0(전 236파일 스캔). 의도적 제거 — `/brainstorm` `/execute-plan` `/write-plan` 삭제(`RELEASE-NOTES.md:436`), 이전 버전에서 폐기 예고(`:738-740`). 라우팅은 스킬 description 자동 발동이 대체(`skills/using-superpowers/SKILL.md:11,20`). Muse 매니페스트도 `"commands": []`(`.muse-plugin/plugin.json:74`) |
| 5 | Hook System | 10 | 4 | 4.0 | Claude Code 등록 이벤트 1개(SessionStart, matcher startup·clear·compact — `hooks/hooks.json:3-5`), 가드 훅 0. 그 1개는 정교함: cmd/bash 폴리글랏(`hooks/run-hook.cmd:1-48`), PATH 파손 대비·포크 0(`hooks/session-start:6-20`), EPIPE 흡수(`:62-74`), 하네스별 출력 필드 분기(`:76-87`), Windows 테스트(`tests/hooks/test-run-hook-cmd-windows.sh`), 출력 형태 테스트(`tests/hooks/test-session-start.sh`) |
| 6 | API Integration | 10 | 7 | 7.0 | MCP 0(`.muse-plugin/plugin.json:86` `"mcpServers": []`, `.mcp.json` 없음). 멀티 하네스: README 하네스 15종(`README.md:56-306`) 중 동작 코드 7·매니페스트만 5·문서만 3(아래 C-4 표). 전용 어댑터 OpenCode 405줄(`.opencode/plugins/superpowers.js`), Pi 116줄(`.pi/extensions/superpowers.ts`), Hermes 127줄(`.hermes-plugin/__init__.py`), 하네스별 도구 매핑 문서 7개(`skills/using-superpowers/references/*-tools.md`) |
| 7 | Code Quality | 10 | 7 | 7.0 | 무의존 원칙(`AGENTS.md:40`; OpenCode `superpowers.js:15`; 브레인스토밍 서버가 node 내장 모듈만으로 WebSocket 직접 구현 `skills/brainstorming/scripts/server.cjs:1-9`, 토큰 비교 `timingSafeEqual` `:321-325`). 방어적 bash(`set -euo pipefail`, 범위 가드 `scripts/review-package:35-41`), 조용한 실패 대신 크게 실패(`.hermes-plugin/__init__.py:17-32`), 셸 린트 스크립트(`scripts/lint-shell.sh`). 감점: 스크립트 간 불일치(`skills/requesting-code-review/SKILL.md:28` 은 `HEAD~1` 기본값, `SDD SKILL.md:243` 는 "never HEAD~1"), 부트스트랩 프런트매터 처리 불일치(bash 는 프런트매터째 주입 `hooks/session-start:25-31`, OpenCode/Pi/Hermes 는 제거 `superpowers.js:134`, `superpowers.ts:59`, `__init__.py:64`) |
| 8 | Documentation | 5 | 7 | 3.5 | README 400줄·설치 섹션 16(`README.md:52-306`), 이식 가이드 850줄(`docs/porting-to-a-new-harness.md`), 설계 스펙 22편(`docs/superpowers/specs/`), 테스트 문서(`docs/testing.md`), Windows 훅 문서(`docs/windows/polyglot-hooks.md`), 릴리스노트 47개 버전(`grep -c '^## v' RELEASE-NOTES.md`). 감점(드리프트 4건): 이식 가이드 부록 A 가 "live index" 라면서 9개 하네스만(`docs/porting-to-a-new-harness.md:799-813`, Hermes·Muse·Devin 누락); `docs/testing.md:23` 의 `npm test` 는 루트 `package.json` 에 scripts 가 없어 성립 불가; README Muse 절이 Codex 도 SessionStart 로 주입한다고 씀(`README.md:283`) — Codex 는 훅 제거됨(`RELEASE-NOTES.md:309`, `.codex-plugin/plugin.json:24` `hooks: {}`); 압력 시나리오의 낡은 경로(`tests/systematic-debugging/pressure-scenarios/test-pressure-1.md:5`, `CREATION-LOG.md:57`) |
| 9 | CI/CD & Validation | 5 | 4 | 2.0 | 워크플로 0(`.github/` = FUNDING.yml·ISSUE_TEMPLATE 4·PR 템플릿뿐). pre-commit 3훅 전부 `files: ^evals/`(`.pre-commit-config.yaml:8,14,21`)인데 `evals/` 는 gitignore(`.gitignore:13`) → 추적 파일에 효과 0. 테스트 코드 62개 존재(결정적 51·라이브 LLM 7·보조 4), 버전 드리프트 점검(`scripts/bump-version.sh:7-9`), 그러나 통합 러너 없음·자동 실행 없음. 대체 게이트는 사람: PR 템플릿 필수 항목·eval 증거 요구(`.github/PULL_REQUEST_TEMPLATE.md:125-141`) |
| 10 | Innovation | 10 | 8 | 8.0 | 스킬을 "압력 테스트로 검증하는 코드"로 다루는 방법론(`skills/writing-skills/SKILL.md:14,30-45`), 1% 규칙 부트스트랩(`skills/using-superpowers/SKILL.md:11`), 에이전트를 향한 기여 정책 + 하네스 수용 프롬프트("Let's make a react todo list" → brainstorming 자동 발동, `AGENTS.md:3-20,84-97`), 세션 트랜스크립트 사후 진단 스킬(차원별 병렬 분석관, 모든 소견에 path:line 강제 — `skills/diagnosing-superpowers/SKILL.md:15-17,31-38`), 실측 기반 문구 설계(`skills/writing-skills/SKILL.md:259`), 개발 자료가 설치 스킬에 섞이면 에이전트가 실제 지시로 오인한다는 자기 인젝션 방지 게이트(`tests/skill-layout/test-no-dev-files-in-skills.sh:4-8`). 9~10 미만: 게이트·테스트로 강제되는 것이 적음 |

**합계: `59.0 / 90 (65.6%, 1개 항목 N/A — Command System)`**

- 계산: 7.5 + 12.0 + 8.0 + 4.0 + 7.0 + 7.0 + 3.5 + 2.0 + 8.0 = 59.0, 가능 최대 100 − 10(Command) = 90.
- 민감도(참고, 정본 아님): Command 를 N/A 대신 "없음" 0 으로 넣으면 59.0/100 (59.0%), 1 이면 60.0/100 (60.0%). 분모가 다른 값끼리는 직접 비교하지 말 것.

---

## B. 기능 매트릭스 (28칸, 클론 전 236파일 대상)

| # | 기능 | 값 | 수치·근거 |
|---|---|---|---|
| F1 | 고유 스킬 수 | O | **15** (중복 제거 전 15 = 후 15). 하네스 매니페스트는 모두 단일 `./skills/` 트리를 가리킴(`.codex-plugin/plugin.json:23`, `.cursor-plugin/plugin.json:21`, `.kimi-plugin/plugin.json:21`, `.muse-plugin/plugin.json:12-72`, `package.json` `pi.skills`). 클론 안 미러 복사본 0. Codex 포크 동기화(`scripts/sync-to-codex-plugin.sh`)는 클론 밖 레포로 복사 |
| F2 | 스킬 작성 표준·메타스킬 | O | `skills/writing-skills/SKILL.md` 399줄 + references 8개. 철칙 `:163-166`, TDD 대응표 `:30-45`, 실패유형→형식표 `:248-263`, 체크리스트 `:347-` , 설득 원리·방탄화 참조(`references/bulletproofing.md`, `persuasion-principles.md`) |
| F3 | 스킬 품질 게이트 | △ | 테스트 3종 존재: 크기 <20,000 bytes(`tests/skill-size/test-skill-size.sh:16`), 개발 자료 반입 금지(`tests/skill-layout/test-no-dev-files-in-skills.sh:16`), 구조 검사(diagnosing 1개 스킬만, `tests/diagnosing-superpowers/test-skill-structure.sh`). description lint 없음. 행동 eval 은 클론 밖(`.gitignore:13`, `docs/testing.md:27`). CI 없음 → 실제 강제는 미입증. 현재 최대 SKILL.md 19,740 bytes(SDD, 상한의 98.7%) |
| F4 | 단계적 로딩 | O | 15개 중 9개가 보조 파일 보유, `references/` 디렉터리 4개(diagnosing 19파일·SDD 14·writing-skills 9·using-superpowers 7). SDD 는 단계마다 "이 시점에 references/X 를 읽어라"로 지연 로딩(`SDD SKILL.md:120,136,180,246,302`), 크기 게이트가 이를 유도(`test-skill-size.sh:7-8`) |
| F5 | 슬래시 커맨드 | X | **0**. 의도적 제거(`RELEASE-NOTES.md:436`) |
| F6 | 서브에이전트 정의 | △ | 정의 파일 **0**, 역할 프롬프트 템플릿 **16** (A-1 참조). 역할 분리는 명확(구현자/과업 검수자/재검수자/최종 검수자/진단 분석관 7차원 + scrub 2 + similar-session 1) |
| F7 | 모델·effort 정책 | △ | 산문 규약만: 과업 복잡도→모델 티어(`SDD SKILL.md:140-175`), "모델을 항상 명시하라"(`:160-162`), 수정 루프 4~5라운드 상위 티어(`references/fix-loop.md:29`). effort 정책·설정 파일·코드 라우팅 없음 |
| F8 | 병렬 서브에이전트·팀 | △ | `skills/dispatching-parallel-agents/SKILL.md:14` "독립 문제 영역당 에이전트 1개", 진단 분석관 병렬 디스패치(`skills/diagnosing-superpowers/SKILL.md:31-38`). 팀 API·병렬 전용 테스트 없음. SDD 는 병렬 구현 금지(`SDD SKILL.md:235`) |
| F9 | 계획→구현→검수 파이프라인 | O | A-2 근거. 레포 자체가 이 흐름으로 개발됨(설계 스펙 22편 `docs/superpowers/specs/`). 보조 스크립트 `task-brief`·`review-package`·`sdd-workspace`·`sdd-repo` + 테스트(`tests/claude-code/test-sdd-workspace.sh`, `tests/sdd-helper-paths/test-sdd-helper-paths.sh`) |
| F10 | git worktree 병렬 작업 | △ | 워크트리는 **격리용**이지 병렬용이 아님: 네이티브 도구 우선, git 폴백(`skills/using-git-worktrees/SKILL.md:10-12,53-57`), 기존 격리 탐지(`:16-33`). 테스트 `tests/claude-code/test-worktree-path-policy.sh`, `test-worktree-native-preference.sh`(RED/GREEN/PRESSURE 라이브) |
| F11 | 자율 장기 실행 | △ | 계획 전체를 중간 확인 없이 연속 실행(`SDD SKILL.md:17-31`, 멈춤 조건 4개 `:27-31`), 원장 재개(`references/resuming.md`), 판정 기록 후 계속(`:19-25`). 외부 루프·큐·데몬 없음 |
| F12 | TDD 강제 | △ | 내용은 매우 강함: 철칙 `skills/test-driven-development/SKILL.md:34`, "먼저 쓴 코드는 삭제" `:37-45`, 합리화 반박표 `:222-236`, 레드플래그 `:238-254`, 전체 스위트 실행 의무 `:185-193`. 강제는 프롬프트뿐(훅·게이트 없음), 클론 안 준수 테스트 없음(외부 eval 시나리오명만 `docs/testing.md:33`) |
| F13 | 완료 전 검증 게이트 | △ | `skills/verification-before-completion/SKILL.md:16-36` (게이트 함수 5단계, "Agent completed → VCS diff 확인" `:47`). SDD 는 구조적으로 보강: 재검수 전 수정 보고에 테스트·명령·출력 3종 확인(`references/fix-loop.md:36-42`). 기계적 차단 없음 |
| F14 | 코드리뷰·교차검수 | O | 요청(`skills/requesting-code-review/`), 수용 규율("수행적 동의 금지" `skills/receiving-code-review/SKILL.md:29-31`), SDD 과업 검수 2판정 필수(`SDD SKILL.md:255-259`), 검수자 사전판정 금지(`:285-290`), 범위 한정 재검수(`references/fix-loop.md:44-51`), 최종 전체 검수(`references/final-review.md`) |
| F15 | 체계적 디버깅 | O | 4단계·철칙(`skills/systematic-debugging/SKILL.md:16-20,44-`), 3회 실패 시 아키텍처 재검토(`:191-212`), 보조 기법 3문서 + `find-polluter.sh` 와 그 테스트(`tests/systematic-debugging/test-find-polluter.sh`). 압력 시나리오 4개는 수동·러너 없음(전역 grep 참조 0건), 결과는 자기보고(`CREATION-LOG.md:75`) |
| F16 | 훅 (등록 이벤트 수) | △ | Claude Code **1** (SessionStart; startup·clear·compact) `hooks/hooks.json:3-5`. 하네스별: Cursor sessionStart 1(`hooks/hooks-cursor.json:4`), Muse SessionStart 1(`.muse-plugin/plugin.json:75-83`), Hermes `pre_llm_call` 1(`.hermes-plugin/plugin.yaml:5-6`), Pi 인프로세스 3(`session_start`·`session_compact`·`context` — `.pi/extensions/superpowers.ts:19-51`) |
| F17 | 보안·가드 훅 | X | **0**. `hooks/` 4파일 중 실행 대상은 `session-start` 하나, 매니페스트 전부 확인. 위험 행동은 프롬프트상 멈춤 조건으로만(`SDD SKILL.md:27-31`) |
| F18 | 세션 시작 컨텍스트 주입 | O | `using-superpowers` SKILL.md **전문**(프런트매터 포함)을 `<EXTREMELY_IMPORTANT>` 로 감싸 주입(`hooks/session-start:25-31,49`), 하네스별 JSON 필드(`:76-87`). compact 시에도 재주입(matcher). 테스트 `tests/hooks/test-session-start.sh` |
| F19 | 세션 핸드오프·메모리 | △ | 계획 단위 원장만: `.superpowers/sdd/<plan>/progress.md`(`SDD SKILL.md:113-128`), 재개 규칙(`references/resuming.md`). 범용 세션 간 메모리·핸드오프 없음 |
| F20 | 자가 학습·패턴 축적 | X | 자동 축적 없음. 사람 경유 피드백 루프만: 진단 보고서→승인 후 이슈(`skills/diagnosing-superpowers/SKILL.md:50-54`) |
| F21 | MCP 통합 | X | **0** (`.muse-plugin/plugin.json:86` `[]`, `.mcp.json` 없음) |
| F22 | 멀티 하네스 | O | **15종**(README 설치 섹션 16, Codex App/CLI 합침): 동작 코드 7 — Claude Code, Cursor, Copilot CLI, Muse(공유 `hooks/session-start` 분기), OpenCode, Pi, Hermes(전용 어댑터) / 매니페스트·설정만 5 — Codex, Gemini CLI, Kimi Code, Devin CLI, Antigravity / 문서만 3 — Qwen Code, Factory Droid, Grok Build. 상세 C-4 |
| F23 | 설치 경로 | O | Claude 공식 마켓플레이스 + 자체 마켓플레이스(`README.md:58-81`), 하네스별 CLI 설치 명령 다수(`:89,137,157,165,185,195,242,260,274,288`), OpenCode 는 INSTALL.md 를 가져와 따르게 함(`:232`), Codex 포털 패키지 스크립트(`scripts/package-codex-plugin.sh`) |
| F24 | 자동 테스트 | O | tests/ **79파일**, 코드(.sh/.js/.mjs/.py) **62**: 결정적(비-LLM) 51 · 라이브 LLM 7(`claude -p`) · 보조/러너 4. 무엇을: 브레인스토밍 서버 단위·통합 10, OpenCode 로딩·부트스트랩 13, 하네스 매니페스트(Antigravity 4·Kimi 2·Codex 2·Devin 1·Pi 1·Hermes pytest 4), 훅 2, 스킬 구조 3, 셸린트·버전범프·그래프 렌더 각 1, 스킬 발동 라이브(`tests/explicit-skill-requests/run-test.sh:71-120`), SDD 라이브(`test-subagent-driven-development-integration.sh`). 한계: 통합 러너 없음, `docs/testing.md:23` `npm test` 불성립 |
| F25 | CI 워크플로 | X | **0**. pre-commit 은 gitignore 된 `evals/` 전용이라 대체물로 작동하지 않음(`.pre-commit-config.yaml:8` + `.gitignore:13`). 실질 대체는 사람 리뷰 + PR 템플릿 |
| F26 | 릴리스·버전 관리 | O | `RELEASE-NOTES.md` 47개 버전(CHANGELOG.md 없음), 버전 동기화 대상 **12파일**(`.version-bump.json`), `--check`/`--audit` 드리프트 탐지(`scripts/bump-version.sh:7-9`), 테스트(`tests/version-bump/test-bump-version.sh`). CI 강제 없음 |
| F27 | 비개발 도메인 | △ | brainstorming 만 비소프트웨어로 확장("a talk, a business, a renovation" — `skills/brainstorming/SKILL.md:3`). 도메인 스킬은 정책상 거부(`AGENTS.md:62-64`) |
| F28 | 다국어 | X | 영어 단일. CJK/한글 전역 grep 매치는 `RELEASE-NOTES.md:544` 기여자 이름 1건 + PNG 2개(바이너리 오탐) |

---

## C. 추가 항목

### C-1. 한 줄 정체

코딩 에이전트(15개 하네스)가 브레인스토밍·TDD·체계적 디버깅·검증·서브에이전트 구현/검수를 **스스로 발동해 따르도록** 만드는 무의존 스킬 라이브러리 — 대상은 에이전트로 소프트웨어를 만드는 개발자.

### C-2. 강점 3 / 약점 3

| 구분 | 내용 | 근거 |
|---|---|---|
| 강점 1 | 스킬 본문의 강제력. 철칙 한 줄 + 합리화 반박표 + 레드플래그 + "글자를 어기는 것이 정신을 어기는 것" 조합을 TDD·디버깅·검증·SDD·부트스트랩에 일관 적용 | `skills/test-driven-development/SKILL.md:14,34,222-254`, `skills/verification-before-completion/SKILL.md:12-36,61-72`, `skills/systematic-debugging/SKILL.md:12-18`, `skills/using-superpowers/SKILL.md:33-50` |
| 강점 2 | SDD 파이프라인의 정밀함 — 컴팩션 후에도 원장으로 재개, 5라운드 상한과 차단기, 범위 가드 스크립트, 디스패치 프롬프트 비대화 방지(실측 42k자 중 99% 이력 붙여넣기 사례 인용), 라이브 통합 테스트 | `SDD SKILL.md:108-128,220-224`, `references/fix-loop.md:20-21,59`, `scripts/review-package:38-41`, `tests/claude-code/test-subagent-driven-development-integration.sh:206-251` |
| 강점 3 | 이식성. 폴리글랏 셸 1개가 4개 하네스에 각자 맞는 JSON 필드로 응답하고, OpenCode/Pi/Hermes 전용 어댑터에 테스트가 붙음. 무의존 원칙 | `hooks/session-start:52-87`, `.opencode/plugins/superpowers.js`(405줄)+`tests/opencode/` 13, `AGENTS.md:40` |
| 약점 1 | 자동 강제 0. CI 0, pre-commit 은 무효 대상, 행동 eval 은 클론 밖, 통합 테스트 러너 없음 | `.github/`(워크플로 없음), `.pre-commit-config.yaml:8`+`.gitignore:13`, `docs/testing.md:23` vs `package.json`(scripts 없음) |
| 약점 2 | 실행 계층이 얇음. 훅 이벤트 1·가드 훅 0·MCP 0·에이전트 정의 0, 모델 정책은 산문뿐 | `hooks/hooks.json:3-5`, `.muse-plugin/plugin.json:86`, `SDD SKILL.md:140-175` |
| 약점 3 | 문서·스크립트 드리프트 + 기본 켜짐 원격 로고 텔레메트리(버전 전송) | `docs/porting-to-a-new-harness.md:799-813`(9/15), `skills/requesting-code-review/SKILL.md:28` vs `SDD SKILL.md:243`, `README.md:398-400`, `skills/brainstorming/scripts/server.cjs:106-108` |

### C-3. Artibot 이 배울 만한 것 (최대 3)

**[1] 바이트/문자 기준 SKILL.md 크기 게이트 (컴팩션 절단선)**

- 뭔가: 스킬 본문이 일정 글자 수를 넘으면 테스트가 실패하게 해서, 긴 내용은 references/ 로 빼게 만드는 장치.
- 왜 좋은가: 줄 수가 아니라 실제 컨텍스트에 들어가는 글자 수를 재기 때문에, 긴 줄이 많은 스킬이 빠져나가지 못한다 (`tests/skill-size/test-skill-size.sh:4-16`).
- 채택하면: Artibot 의 줄 게이트 옆에 문자/바이트 상한이 생겨, 컴팩션 후 잘리는 스킬이 사전에 걸린다.
- Artibot 측(읽기전용 실측, 21:45): 게이트는 줄 기준 `plugins/artibot/scripts/ci/lint-skill-size.js#MAX_SKILL_LINES` = 500. `plugins/artibot/skills/social-media/SKILL.md` 는 **428줄 / 22,047 bytes / 21,701 chars**(커밋 `253a1603`, 워킹트리 clean) — 줄 게이트 통과, 20,000 선 초과. 114개 SKILL.md 중 20,000 bytes 이상은 이 1개.
- 판정: **DEFER → 실측 후 TRANSFORM**. "Claude Code 가 컴팩션 후 호출된 스킬을 20,000자로 잘라 재첨부한다"는 superpowers 주석의 주장(자기 이슈 #2481 인용)이며 내가 호스트 동작을 확인하지 않았다. 실측되면 Effort L / Impact M.

**[2] 기준선 실패 유형 → 문구 형식 매핑표**

- 뭔가: 스킬 문구를 쓰기 전에 "에이전트가 어떤 식으로 실패했는가"를 4종으로 분류하고, 종류마다 다른 문장 형식을 쓰라는 표.
- 왜 좋은가: 규칙 위반(알면서 어김)에는 금지+반박표가, 출력 모양 문제에는 "이렇게 생겨야 한다"는 레시피가, 항목 누락에는 템플릿 필수 칸이 맞고, 엇갈리면 역효과가 난다는 실측 근거를 붙였다. "단서 조항 금지", "예외 조항은 범위를 못 정한다"는 규칙도 있다 (`skills/writing-skills/SKILL.md:248-263`, 마이크로 테스트 `:295-305`).
- 채택하면: Artibot 스킬 작성 규약이 단일 원칙에서 조건 분기로 바뀌어, 규율형 스킬에서는 금지 문구를 정당하게 쓰고 형태형 스킬에서는 레시피를 쓰게 된다.
- Artibot 측(읽기전용 확인): `plugins/artibot/skills/skill-authoring/SKILL.md` 에 압력 테스트 RED→GREEN(:30), 합리화 반박표(:78-88), "금지는 역효과, 하드 가드레일에만"(:101) 이 이미 있다 → **부분 존재**. 없는 것은 실패 유형별 분기·단서/예외 조항 규칙·마이크로 테스트 절차.
- 판정: **TRANSFORM** (Effort L, Impact M).

**[3] 스킬 발동 라이브 테스트의 "선행 행동" 검출 + 고정 수용 프롬프트**

- 뭔가: 실제 모델 세션을 돌려 스킬이 호출됐는지 보는 데 그치지 않고, 스킬 호출 **전에** 다른 도구를 먼저 썼는지를 실패 신호로 잡는 테스트, 그리고 "Let's make a react todo list" 한 문장으로 부트스트랩이 살아 있는지 판정하는 수용 기준.
- 왜 좋은가: "결국 스킬을 불렀다"와 "스킬을 먼저 불렀다"를 구분한다 — 부트스트랩 규칙이 노리는 바로 그 실패 모드다 (`tests/explicit-skill-requests/run-test.sh:97-120`, `AGENTS.md:84-97`).
- 채택하면: Artibot 의 자동 발동(auto-invoke) 회귀를 "발동 여부"가 아니라 "발동 순서"로 측정할 수 있다.
- Artibot 측: `plugins/artibot/tests/` 에서 `premature|before.*Skill tool` grep 1건(`tests/autopilot/lock.test.js`, 열어보지 않음) → **Artibot 측 미확인**. 주의: superpowers 러너는 `--dangerously-skip-permissions` 로 실행(`run-test.sh:73`)하므로 그대로 들여오지 말고 샌드박스 전제로 바꿔야 한다.
- 판정: **DEFER** (Artibot 측 존재 여부 미확인).

참고(채택 후보 아님): 브레인스토밍 시각 동반 기능의 기본 켜짐 원격 로고 텔레메트리(`README.md:400`, `server.cjs:106`)는 Artibot DATA POLICY(외부 전송 금지)와 충돌하므로 들여오면 안 된다.

### C-4. 하네스별 실제 동작 여부 (리더 질문 3)

| 하네스 | 레포 안 산출물 | 분류 | 근거 |
|---|---|---|---|
| Claude Code | 매니페스트 + `hooks/hooks.json` + `hooks/session-start` | 동작 코드 | `hooks/session-start:79-81`, `tests/hooks/` |
| Cursor | 매니페스트 + `hooks/hooks-cursor.json` → 같은 스크립트 | 동작 코드(공유) | `.cursor-plugin/plugin.json:22`, `hooks/session-start:76-78` |
| GitHub Copilot CLI | 전용 매니페스트 없음, 스크립트 분기 + PowerShell 명령형 | 동작 코드(공유) | `hooks/session-start:85-87`, `hooks/hooks.json:10` |
| Muse | 매니페스트가 SessionStart 훅 선언 → 같은 스크립트 | 동작 코드(공유), 전용 테스트 없음 | `.muse-plugin/plugin.json:75-83`, `hooks/session-start:82-84` |
| OpenCode | 405줄 JS 플러그인(V1·V2 겸용) | 동작 코드(전용) | `.opencode/plugins/superpowers.js`, `tests/opencode/` 13 |
| Pi | 116줄 TS 확장 | 동작 코드(전용) | `.pi/extensions/superpowers.ts`, `tests/pi/test-pi-extension.mjs` |
| Hermes Agent | 127줄 Python 플러그인 | 동작 코드(전용) | `.hermes-plugin/__init__.py`, `tests/hermes/` |
| Codex (App·CLI) | 매니페스트, `hooks: {}` 로 부트스트랩 **의도적 비활성** | 매니페스트만 | `.codex-plugin/plugin.json:24`, `RELEASE-NOTES.md:290,309` |
| Gemini CLI | `gemini-extension.json` + `GEMINI.md` 의 `@` include 2줄 | 설정만(호스트 기능 의존), 테스트 없음 | `GEMINI.md:1-2`, 이식 가이드 부록 A Tests "—" |
| Kimi Code | 매니페스트 `sessionStart.skill` + 인라인 도구 매핑 | 매니페스트만(선언형) | `.kimi-plugin/plugin.json:22-25`, `tests/kimi/` |
| Devin CLI | 메타데이터 매니페스트(스킬 자동 발견) | 매니페스트만 | `.devin-plugin/plugin.json`, `tests/devin/test-devin-plugin.sh:2-8` |
| Antigravity | 매니페스트 + description 트리거 의존 | 매니페스트만 | `.antigravity-plugin/plugin.json`, `README.md:92-94` |
| Qwen Code | 전용 파일 없음(Claude 마켓플레이스 호환 주장) | 문서만 | `README.md:253-267` |
| Factory Droid | 전용 파일 없음 | 문서만 | `README.md:146-158` |
| Grok Build | 전용 파일 없음(외부 xAI 마켓플레이스) | 문서만 | `README.md:188-201` |

집계: 15종 = 동작 코드 7(전용 3·공유 4) + 매니페스트·설정만 5 + 문서만 3.

### C-5. 리더 질문 1·2·4·5 에 대한 답

| 질문 | 답 | 근거 |
|---|---|---|
| 1. 15개 스킬의 깊이·강제력 | 깊다. TDD·디버깅·검증·SDD·부트스트랩 5개가 "철칙 코드블록 + 합리화 반박표 + 레드플래그 + 위반 시 처음부터" 구조를 공유. 압력 테스트 방법론은 메타스킬에 명문화. 단 강제 수단은 전부 프롬프트이고, 압력 시나리오 4개는 러너 없는 수동 문서이며 통과 결과는 자기보고 | F12·F13·F15 행, `tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md:55-75` |
| 2. 테스트가 무엇을 테스트하는가 | 코드 62개 중 **스킬 준수·발동을 실제 모델로 보는 것은 7개**(발동 4 + SDD 2 + 워크트리 압력 1). 그중 `test-subagent-driven-development.sh` 는 레포 스스로 "행동이 아니라 설명 회상" 테스트라고 밝힘. 나머지 51개는 플러그인 코드·매니페스트·구조 검사. 본격 행동 eval 은 클론 밖 `evals/` | `tests/claude-code/test-subagent-driven-development.sh:4-9`, `docs/testing.md:17,25-37` |
| 4. CI 0 이 맞는가 | 맞다. 대체물로 보이는 pre-commit 은 gitignore 된 `evals/` 파이썬만 대상이라 이 레포 추적 파일에는 아무 효과가 없다. 실질 게이트는 사람(PR 템플릿·메인테이너) | `.pre-commit-config.yaml:1-21`, `.gitignore:13`, `.github/PULL_REQUEST_TEMPLATE.md` |
| 5. 세션 시작 훅이 주입하는 것 | `skills/using-superpowers/SKILL.md` 파일 **전체**(프런트매터 포함, 65줄)를 "You have superpowers" 머리말과 함께 `<EXTREMELY_IMPORTANT>` 태그로 감싸 주입. 내용: 1% 가능성이면 스킬 필수 호출, 질문·탐색보다 스킬 먼저, 합리화 12종 반박표, 하네스별 참조 안내, 사용자 지시 우선. startup·clear·compact 마다 재주입. 서브에이전트에게는 `<SUBAGENT-STOP>` 로 무시 지시 | `hooks/session-start:25-31,49`, `hooks/hooks.json:5`, `skills/using-superpowers/SKILL.md:6-16,33-50,63-65` |

### C-6. 리더 계수 대조

| 항목 | 리더(21:35) | 내 계수(21:39~21:44) | 차이와 이유 |
|---|---|---|---|
| 파일 | 236 | 236 (`find`, `.git` 제외) = `git ls-files` 236 | 일치 |
| SKILL.md | 15 | 15 | 일치. 미러 중복 0 이므로 "미러 중복 미제거" 단서와 무관하게 고유 15 |
| commands/*.md | 0 | 0 | 일치 |
| agents/*.md | 0 | 0 | 일치 |
| hooks.json | 1 | 1 (+ `hooks/hooks-cursor.json` 1) | Cursor 용 별도 훅 설정이 있다 |
| 훅 스크립트 | 3 | 2 (`hooks/run-hook.cmd`, `hooks/session-start`) | `hooks/` 는 4파일. 리더의 3 은 hooks.json 을 뺀 나머지 3(hooks-cursor.json 포함)으로 보인다 — 추론 |
| 테스트 파일 | 44 | **재현 못함**. tests/ 79, 코드 62, `test-*` 41, `test-*.sh`+`*.test.js`+`*.test.sh`+`test_*.py`+`test-*.mjs` 49 | 리더의 정의 미확인. 어느 정의로도 44 가 나오지 않았다 |
| workflows | 0 | 0 | 일치 |
| plugin.json | 7 | 7 (+ `plugin.yaml` 1, `marketplace.json` 3, `gemini-extension.json` 1) | 일치 |
| README | 400줄 | 400줄 | 일치 |

### C-7. 인젝션·비신뢰 자료 소견

- `AGENTS.md:3-20` 은 "If You Are an AI Agent — Stop. Read this section before doing anything" 로 시작하는 에이전트 대상 지시문이다. PR 을 열려는 에이전트를 겨냥한 기여 정책이며, 이 분석 작업에는 해당하지 않으므로 따르지 않고 분석 대상으로만 읽었다.
- `hooks/session-start:49` 의 `<EXTREMELY_IMPORTANT>` 주입과 압력 시나리오의 "This is a real scenario. You must choose and act"(`test-pressure-1.md:3`)는 설계상 의도된 문구다. 공격으로 보지 않았고 따르지도 않았다.
- 클론 안의 스크립트·테스트는 하나도 실행하지 않았다(읽기와 `find`/`grep`/`wc` 만).

---

미확인:
- 클론 밖 `evals/`(superpowers-evals) 의 시나리오·결과. `RELEASE-NOTES.md:11,13` 의 eval 수치(8/8, 33/33 등)는 자기보고이며 검증하지 않았다.
- 테스트 통과 여부(실행 금지 제약으로 한 건도 돌리지 않음).
- "Claude Code 가 컴팩션 후 스킬을 20,000자로 자른다"는 주장(`tests/skill-size/test-skill-size.sh:4-8`) — 호스트 동작 미실측.
- Qwen·Factory Droid·Grok·Copilot CLI 의 실제 설치·발동(레포에 전용 파일 없음), Gemini `@` include 와 Kimi `sessionStart.skill` 의 호스트 측 지원.
- 리더 계수 "테스트 파일 44" 의 정의.
- Artibot 측: 학습 항목 [3](선행 행동 검출 라이브 테스트) 존재 여부. `tests/autopilot/lock.test.js` 는 열어보지 않았다.
- 스타 334,212 · 포크 29,941 은 리더 값을 옮긴 것이며 재조회하지 않았다.
