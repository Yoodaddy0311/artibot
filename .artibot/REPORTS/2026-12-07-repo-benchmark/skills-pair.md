# 스킬 페어 벤치마크: mattpocock/skills · addyosmani/agent-skills

| 항목 | 값 |
|---|---|
| 대상 1 | https://github.com/mattpocock/skills@b2fb441 (2026-12-07 11:11 UTC 커밋, 리더가 얕게 클론) |
| 대상 2 | https://github.com/addyosmani/agent-skills@57d90c8 (2026-12-02 커밋, 리더가 얕게 클론) |
| 채점표 | `scratchpad/bench-scripts/RUBRIC.md` (공통 채점표). Artibot 은 채점하지 않았다 |
| 측정 시각 | 2026-12-07 21:39~21:46 (로컬). 클론 안의 어떤 것도 실행하지 않았다(읽기·`find`·`grep`·`wc` 만) |
| 분석관 | repo-benchmarker (skills-pair 담당) |

## 요약

mattpocock/skills 는 한 사람이 매일 쓰는 스킬 40개(그중 플러그인 출하 27개)를 모은 큐레이션 모음이다. 스킬 작성 이론(맥락 포인터, 완료 조건, leading word)과 범위 관리(SCOPE 기준, 거절 개념 레지스트리)는 탁월하지만, 그 규칙들을 지키게 하는 장치는 산문뿐이다. CI 는 frontmatter 파싱 하나만 막고, 테스트·평가는 0개다.
addyosmani/agent-skills 는 26개 스킬, 페르소나 5명, 커맨드 10개를 하네스 3종 디렉터리로 미러링한 패키지다. 스킬 구조(합리화 방지 표·Red Flags·Verification)를 린트로 강제하고, 라우팅 품질을 CI 에서 결정론적으로 잰다(rank-1 95% 하한, 설명 충돌 검사). 실제 준수율을 재는 실모델 평가는 수동 실행이며, 훅은 플러그인이 등록하지 않는 선택 설치다.
Artibot 이 가져갈 후보는 다음과 같다. 스킬 설명끼리 서로 겹치는지 오프라인으로 재는 라우팅 평가(addy), 문서에 적힌 명령을 그대로 꺼내 픽스처에서 돌리는 계약 테스트(addy), 거절한 아이디어를 리포에 파일로 남겨 같은 논쟁을 반복하지 않게 하는 레지스트리(mattpocock).

| 레포 | 가중합 | 분모 | 환산 % | N/A |
|---|---|---|---|---|
| mattpocock/skills | **51.5** | 100 | **51.5%** | 0개 |
| addyosmani/agent-skills | **74.5** | 100 | **74.5%** | 0개 |

두 레포 모두 N/A 항목이 없다. 분모가 같으므로 두 점수를 바로 비교할 수 있다. mattpocock 의 Hook System 은 N/A 가 아니라 2점으로 매겼다. 플러그인이 등록하는 훅은 0개지만, 사용자가 직접 설치하는 PreToolUse 가드 스크립트가 1개 실재하기 때문이다(`skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh`). 축 자체가 없는 경우에만 N/A 를 쓴다는 채점표 규칙 1을 따랐다.

---

# 1. mattpocock/skills

## A. 10개 항목 점수

| # | 항목 | 가중 | 점수 | 가중점 | 근거 (클론 루트 상대 경로:줄) |
|---|---|---|---|---|---|
| 1 | Agent Architecture | 15 | 3 | 4.5 | 서브에이전트 정의 파일 0개(`find -path '*agents/*.md'` 는 `docs/agents/triage-labels.md` 와 `.agents/` 문서뿐). 역할은 스킬 본문 안의 임시 서브에이전트로만 존재한다: Standards/Spec 리뷰어(`skills/engineering/code-review/SKILL.md:58-72`), implementer·merger·exploration(`skills/engineering/implement-spec/SKILL.md:25-38`), 백그라운드 research(`skills/engineering/research/SKILL.md:6`). "fresh context window" 규칙은 있다(`CLAUDE.md:27`). 모델 최적화 없음("They work with any model", `README.md:19`) |
| 2 | Orchestration Patterns | 15 | 6 | 9.0 | 티켓 task graph의 frontier 를 따라 implementer 를 병렬로 띄우고, 티켓마다 worktree 를 하나씩 배정하며, merger 서브에이전트가 병합한다(`implement-spec/SKILL.md:13-36`). 2축 병렬 리뷰는 축 사이 재순위를 금지한다(`code-review/SKILL.md:78-80`). 체인 `grill-with-docs → to-spec → to-tickets → implement → code-review` 은 `.agents/writing-docs.md:66` 에, 라우터 `ask-matt` 는 `CLAUDE.md:21` 에 있다. user→model 단방향 호출 불변식(`.agents/invocation.md:8`)도 있다. 전부 산문이고 강제 장치나 재귀 가드는 없으며, 재귀 가드는 의도적으로 하네스에 위임했다(`.out-of-scope/subagent-recursion.md:3-7`) |
| 3 | Skill System | 10 | 7 | 7.0 | 고유 스킬 40개(engineering 20 · productivity 7 · misc 4 · in-progress 9). 작성 이론 메타스킬(`skills/productivity/writing-for-agents/SKILL.md:10-81`, `SKILL-MECHANICS.md:5-22`), 보조 파일로 분리한 스킬 17개(단계적 로딩), 완료 조건 설계(`diagnosing-bugs/SKILL.md:57-66`)가 있다. 품질 게이트는 frontmatter 파싱뿐이다(`scripts/check-frontmatter.mjs:27-37`). 합리화 방지 표는 0개다(`grep -i rationaliz skills/` 0건) |
| 4 | Command System | 10 | 4 | 4.0 | `commands/` 디렉터리가 없다. 대신 `disable-model-invocation: true` 인 사용자 호출 스킬 24개가 `/이름` 진입점 역할을 한다(`.agents/invocation.md:5`). `argument-hint` 를 쓰는 곳은 일부다(`skills/productivity/handoff/SKILL.md:4`, `skills/in-progress/loop-me/SKILL.md:5`). 인자 파싱 규약은 없다 |
| 5 | Hook System | 10 | 2 | 2.0 | 등록 훅 0개(hooks.json·settings 없음, `.gitignore:2` 가 `.claude` 제외). 사용자가 직접 복사하는 PreToolUse 가드 1개뿐인데, 단순 부분문자열 grep 이다(`skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh:6-22`). 이 스킬이 든 버킷은 동결 상태다(`SCOPE.md:17`) |
| 6 | API Integration | 10 | 6 | 6.0 | MCP 설정 0개. 멀티 하네스는 실제 파일이 있다: Claude 매니페스트(`.claude-plugin/plugin.json:21-48`)를 Codex·Copilot 이 함께 읽고(`.agents/adr/0002-ship-as-a-claude-code-plugin.md:45-47`), Codex UI·호출 정책용 `agents/openai.yaml` 이 39개다. 하네스별 수동 검증 날짜를 기록해 두었다(`.agents/install-block.md:11-22`). 이슈 트래커는 GitHub/GitLab/local 템플릿이 있다(`skills/engineering/setup-matt-pocock-skills/issue-tracker-*.md`) |
| 7 | Code Quality | 10 | 5 | 5.0 | 코드가 작다(스크립트 4개). 각각은 꼼꼼하다: strict YAML 파싱·uniqueKeys(`check-frontmatter.mjs:27`), 버전 치환 후 재검증(`scripts/sync-plugin-version.mjs:35-38`), 리포 안으로 향하는 심링크 방어(`scripts/link-skills.sh:37-46`). devDeps 는 3개(`package.json:17-21`). 불변식 드리프트가 1건 실재한다: `skills/in-progress/software-factory/` 에 `agents/openai.yaml` 이 없어 `.agents/invocation.md:10` 규칙을 위반한다(SKILL.md DMI 24개 vs openai.yaml `allow_implicit_invocation: false` 23개) |
| 8 | Documentation | 5 | 8 | 4.0 | README 258줄(실패 모드별 해설 `README.md:109-207`), `SCOPE.md`, `CONTRIBUTING.md`, `GLOSSARY.md`, ADR 2건이 있다. 홍보 버킷 스킬 27개 전원에 docs 페이지가 있고, 그 템플릿에 완료 조건이 있다(`.agents/writing-docs.md:21-96`). 실측: engineering 20/20 + productivity 7/7, 거기에 보관 페이지 1개(`docs/engineering/resolving-merge-conflicts.md:1`) |
| 9 | CI/CD & Validation | 5 | 4 | 2.0 | 워크플로 4개 중 PR 을 막는 것은 `check.yml` 하나다. 그마저 frontmatter 파싱만 한다(`.github/workflows/check.yml:27`). `check-plugin-version` 스크립트는 있지만(`package.json:14`) CI 에서 호출하지 않는다. `claude plugin validate . --strict` 는 사람이 직접 돌리라는 지시뿐이다(`CLAUDE.md:11`). 테스트 파일 0개 |
| 10 | Innovation | 10 | 8 | 8.0 | 맥락 포인터와 두 가지 부하(context/cognitive) 이론(`writing-for-agents/SKILL.md:10-27`), leading word 와 부정문 회피(`:61-74`), user/model 호출 축과 라우터 스킬(`SKILL-MECHANICS.md:20-22`), 거절 개념 레지스트리(`.out-of-scope/*.md` 9건, `SCOPE.md:20-31`), "관측된 실패" 수용 기준(`SCOPE.md:7-12`), wayfinder 결정 티켓 맵(`skills/engineering/wayfinder/SKILL.md:7-25`) |
| | **합계** | 100 | | **51.5** | 51.5 / 100 (51.5%, N/A 0개) |

## B. 기능 매트릭스 (28칸)

전 항목을 클론 전체(`.git` 제외) 기준으로 훑었다. 범위를 좁힌 칸은 그 칸에 따로 적었다.

| # | 기능 | 값 | 수치 | 근거 |
|---|---|---|---|---|
| F1 | 고유 스킬 수 | O | 40 (중복 제거 전 40, 미러 없음). 출하 27 | `find skills -name SKILL.md` = 40. `.claude-plugin/plugin.json:21-48` 27개는 engineering+productivity 디렉터리 27개와 diff 0 |
| F2 | 작성 표준·메타스킬 | O | 메타스킬 1 + 규약 문서 3 | `skills/productivity/writing-for-agents/SKILL.md`, `SKILL-MECHANICS.md`, `.agents/invocation.md`, `.agents/writing-docs.md` |
| F3 | 스킬 품질 게이트 | △ | CI 검사 1종(YAML 파싱, name/description 존재) | `scripts/check-frontmatter.mjs:27-37`, `.github/workflows/check.yml:27`. 내용·트리거·행동 평가는 없다 |
| F4 | 단계적 로딩 | O | 보조 파일을 둔 스킬 17/40 | 예: `skills/engineering/tdd/SKILL.md:16` → `tests.md`, `mocking.md`. 원리는 `writing-for-agents/SKILL.md:29-43` |
| F5 | 슬래시 커맨드 | △ | `commands/` 0. 사용자 호출 스킬 24개가 `/이름` 진입점 | `grep -l '^disable-model-invocation: true'` 24건 |
| F6 | 서브에이전트 정의 | X | 정의 파일 0 (스킬 안 임시 역할 5종) | `code-review/SKILL.md:62-72`, `implement-spec/SKILL.md:25-34`, `research/SKILL.md:6` |
| F7 | 모델·effort 정책 | X | 0 | `grep -E '^model:|effort:|opus|sonnet|haiku'` 해당 0 (ask-matt 의 "effort" 1건은 일반 명사) |
| F8 | 병렬 서브에이전트·팀 | O (산문) | 병렬 지점 2곳 | `code-review/SKILL.md:58-60`(2축 동시), `implement-spec/SKILL.md:19,36`(frontier 동시) |
| F9 | 계획→구현→검수 | O (산문) | 체인 5단계 | `to-spec` → `to-tickets` → `implement`(`implement/SKILL.md:11-17`) → `code-review`. `.agents/writing-docs.md:66` |
| F10 | git worktree 병렬 | O (산문) | 티켓당 worktree 1개 | `implement-spec/SKILL.md:29-31,42` |
| F11 | 자율 장기 실행 | △ | 큐·데몬 없음 | 다중 세션 결정 맵 `wayfinder/SKILL.md:7`, frontier 반복 `implement-spec/SKILL.md:36`, 설계용 언어 `skills/in-progress/software-factory/SKILL.md:7` (베타) |
| F12 | TDD 강제 | △ | 산문 규칙만, 평가 0 | `tdd/SKILL.md:22`(사전 합의 seam), `:36-38`(red before green) |
| F13 | 완료 전 검증 게이트 | △ | 디버깅 스킬 한정 | "이미 한 번 실행한 명령과 출력을 보여라"(`diagnosing-bugs/SKILL.md:59`), Phase 6 체크리스트(`:132-138`). 범용 완료 게이트는 없다 |
| F14 | 코드리뷰·교차검수 | O (산문) | 2축(Standards/Spec) 병렬 | `code-review/SKILL.md:6-11,78-89`, Fowler smell 12종 `:43-56` |
| F15 | 체계적 디버깅 | O (산문) | 6단계 | `diagnosing-bugs/SKILL.md:18-138`(가설 3–5개 `:90`, 태그 로그 `:110`, 강제 뮤테이션 diff `:125`) |
| F16 | 훅 (등록 이벤트 수) | X | 등록 0. 수동 설치 스크립트 1개(PreToolUse) | `skills/misc/git-guardrails-claude-code/SKILL.md:37-79` |
| F17 | 보안·가드 훅 | △ | 위험 git 패턴 9개, 수동 설치, 동결 버킷 | `block-dangerous-git.sh:6-16`. 부분문자열 매칭이라 `git  push`(공백 2칸) 같은 변형은 못 잡는다(코드에서 추론, 실행 안 함) |
| F18 | 세션 시작 컨텍스트 주입 | X | 0 | SessionStart 문자열 리포 전역 0건 |
| F19 | 핸드오프·메모리 지속 | O | 핸드오프 스킬 1 + 리포 내 도메인 메모리(GLOSSARY/ADR) | `skills/productivity/handoff/SKILL.md:8-18`(작성 시각을 적고 "지금은 바뀌었을 수 있다"고 명시), `skills/engineering/domain-modeling/SKILL.md`. LLM wiki 메모리는 베타다(`CHANGELOG.md` 1.3.2 chief-of-staff) |
| F20 | 자가 학습·패턴 축적 | △ | 수동 회고 스킬 | `skills/engineering/retro/SKILL.md`(세션 뒤 환경 개선 제안). 자동 축적은 없다 |
| F21 | MCP 통합 | X | 0 | `grep -i mcp` 는 언급 5건뿐, 설정 파일 0 |
| F22 | 멀티 하네스 | O | 동작 파일이 있는 하네스 2종(Claude Code, Codex). 같은 매니페스트를 읽는 하네스 2종(Copilot CLI, VS Code). 복사 설치 1종(Gemini CLI). skills.sh 6종(cursor, opencode, devin, windsurf, amp, pi) | `.claude-plugin/*.json`, `skills/**/agents/openai.yaml` 39개, `.agents/install-block.md:11-18,96`. 검증은 사람이 했고 날짜·버전을 남겼다(ADR 0002 `:36-47`). CI 검증은 없다 |
| F23 | 설치 경로 | O | 5경로 | 공식 마켓플레이스 `README.md:35`, 자체 마켓플레이스 `:46-47,58-59`, gemini `:80-81`, `npx skills` `:92`, 개발용 `scripts/link-skills.sh` |
| F24 | 자동 테스트 | X | 0 파일 | `*.test.*`·`*-test.*`·`__tests__` 리포 전역 0 |
| F25 | CI 워크플로 | △ | 4개. PR 차단 1(frontmatter). 나머지는 release PR · 이슈 라벨 · 14일 무응답 이슈 닫기 | `.github/workflows/{check,release,triage-label,needs-info}.yml` |
| F26 | 릴리스·버전 | O | changeset 대기 33개, CHANGELOG 374줄, 버전 동기화 스크립트 | `.changeset/config.json`, `package.json:13`(`changeset version && sync-plugin-version`), `.github/workflows/release.yml:30-34`. 동기화 `--check` 는 CI 미연결 |
| F27 | 비개발 도메인 | O | productivity 7 + in-progress 글쓰기 3·비서 1·워크플로 설계 1 | `teach`, `to-questionnaire`, `wait-what`, `writing-beats/fragments/shape`, `chief-of-staff`, `loop-me` |
| F28 | 다국어 | X | 영어만 | CJK(한·중·일) 범위 grep 0줄. 다른 문자권(라틴 확장 등)은 따로 스캔하지 않았다 |

## C. 추가 항목

**한 줄 정체**: 시니어 엔지니어 한 명이 매일 쓰는 "작고 조합 가능한" 스킬 모음이다. 프로세스를 대신 소유하지 않고 사람의 통제권을 남기는 것을 지향하며(`README.md:17-19`), Claude Code·Codex·Copilot 사용자가 대상이다.

| 구분 | 내용 | 근거 |
|---|---|---|
| 강점 1 | 스킬 작성 이론을 스킬로 만들었다. 맥락 포인터의 문구가 발화를 결정하고, 단계마다 완료 조건(명확성·요구량)을 두며, leading word 를 쓰고, 부정문 대신 긍정 목표를 쓴다 | `skills/productivity/writing-for-agents/SKILL.md:10-81` |
| 강점 2 | 핵심 스킬의 종료 조건이 날카롭다. 디버깅은 "이미 실행한 red-capable 명령 1개"가 생기기 전에는 가설 단계로 넘어가지 못한다. 리뷰는 잘못된 ref 나 빈 diff 를 서브에이전트에 넘기기 전에 실패시킨다 | `skills/engineering/diagnosing-bugs/SKILL.md:57-66`, `skills/engineering/code-review/SKILL.md:23` |
| 강점 3 | 범위 관리가 제도화돼 있다. 수용 기준은 관측된 실패와 철학 부합이다. 거절한 개념은 파일 1개씩 남기고 이전 요청 이슈 번호를 붙인다. 변경마다 changeset 이 있다 | `SCOPE.md:7-12`, `.out-of-scope/new-skills.md:15-21`, `.changeset/*.md` 33개 |
| 약점 1 | 불변식을 산문으로만 지킨다. `CLAUDE.md:9,17,19,21` 의 규칙 4종(매니페스트·README·docs 페이지·호출 정책 동기화) 중 CI 가 보는 것은 없다. 실제 드리프트 1건: `software-factory` 에 `agents/openai.yaml` 이 없다. 다른 3종은 2026-12-07 21:41 기준 수작업으로 일치한다(diff 0) | `.agents/invocation.md:10`, `.github/workflows/check.yml:27` |
| 약점 2 | 스킬이 실제로 발화하는지, 지시를 지키는지 재는 장치가 0이다. 테스트 0, 평가 0. CI 는 YAML 파싱뿐이다 | `scripts/check-frontmatter.mjs:33-37` |
| 약점 3 | 에이전트 정의·모델 정책·가드 훅이 없고, 오케스트레이션 안전장치(재귀 제한)를 의도적으로 하네스에 넘겼다. 유일한 가드 훅은 부분문자열 매칭이고 동결 버킷에 있다 | `.out-of-scope/subagent-recursion.md:3-7`, `block-dangerous-git.sh:18-22`, `SCOPE.md:17` |

**Artibot 이 배울 만한 것 (최대 3)** — Artibot 쪽 확인은 2026-12-07 21:43~21:46 에 읽기 전용 grep 으로 했다. Artibot 트리는 다른 팀원이 편집 중이어서 줄번호 대신 심볼과 경로로 적는다.

| # | 무엇인가 | 왜 좋은가 | 채택하면 무엇이 달라지나 | Artibot 측 확인 |
|---|---|---|---|---|
| M1 | **거절 개념 레지스트리** (`.out-of-scope/<개념>.md`: 무엇을 거절했나, 왜, 이전 요청 목록) | 같은 제안이 다시 올라와도 링크 하나로 닫힌다. 판단 근거가 리포에 남아 사람이 바뀌어도 유지된다(`.out-of-scope/harness-name-collisions.md:24-30` 에 이전 요청 5건) | `/repo` 벤치마크가 채점 전에 레지스트리를 읽고, 이미 거절한 후보(예: 멀티 하네스)를 다시 판정하지 않는다. 거절 사유가 개인 메모리가 아니라 리포에 남는다 | **동등 레지스트리 미발견.** 리포 전역 `out-of-scope` grep 결과 11파일 중 `plugins/artibot` 안 2건은 다른 의미다(`plugins/artibot/agents/spec-reviewer.md` 의 집계 줄, `plugins/artibot/commands/go.md` 의 PRD 비목표 절). 거절 결정은 사용자 메모리(`project_benchmark_adoption_20260620`)에 있으나 리포 밖이다. 나머지 9건(`.artibot/` 산출물·`docs/PRD`)은 열어보지 않았다 |
| M2 | **"It's working if" 절**: 스킬마다, 사용자가 SKILL.md 를 열지 않고 자기 작업물에서 확인할 수 있는 성공 신호 몇 줄 | 비개발자 사용자가 스킬이 제대로 돌았는지 판단할 수단이 생긴다. "내부 준수 점검"과 "사용자 관측 신호"를 구분하는 기준까지 문서화돼 있다(`.agents/writing-docs.md:58-60,94`) | Artibot 스킬·커맨드 문서에 "이렇게 보이면 잘 돈 것" 한 블록이 붙는다. 자동 발화(auto-invoke) 결과를 사용자가 직접 점검할 수 있다 | **미발견(1건 미열람).** `plugins/artibot` 에서 `working if` grep 결과 1건(`plugins/artibot/tests/ledger/record-verify.test.js`)이 나왔으나 열어보지 않았다. 문서 작업량이 많아(스킬 114개, `plugins/artibot/CLAUDE.md` 기준) 문제 검증(`problem-validation`)을 먼저 거쳐야 하는 후보다 |
| M3 | **디버깅 가설 규율**: 가설을 3–5개, 순위를 매겨 먼저 낸다. 각 가설에 반증 가능한 예측("X 가 원인이면 Y 를 바꾸면 사라진다")을 붙인다. 디버그 로그에는 `[DEBUG-a4f2]` 같은 태그를 달아 grep 한 번으로 지운다. "올바른 seam 이 없다"는 것 자체를 발견으로 보고한다 | 단일 가설은 첫 그럴듯한 생각에 고정된다(`diagnosing-bugs/SKILL.md:90-96`). 태그 로그는 남는 디버그 출력을 없앤다(`:110`). 얕은 seam 의 회귀 테스트가 주는 거짓 확신을 막는다(`:116-120`) | Artibot `systematic-debugging` 스킬에 이 세 규칙만 덧붙인다(전면 교체 아님) | **부분 존재.** `plugins/artibot/skills/systematic-debugging/SKILL.md` 에 재현 우선(Phase 1)과 단일 가설 명시("State your hypothesis", Phase 2)가 있다. 가설 복수·순위, 태그 로그, seam 부재 보고는 같은 파일 grep 에서 나오지 않았다 |

**리더 계수와 내 계수 비교**

| 항목 | 리더 | 나 (21:39 측정) | 차이 이유 |
|---|---|---|---|
| 파일 | 223 | 223 | 같음 |
| SKILL.md | 40 | 40 (미러 없음, 고유 40) | 같음 |
| agents/*.md | 1 | **서브에이전트 정의 0** | 리더의 1건은 `docs/agents/triage-labels.md`(트리아지 라벨 문서)로 보인다. `*agents/*.md` 패턴은 `.agents/` 문서 5개와 `writing-for-agents/` 2개도 잡는다. 에이전트 정의는 없다. 대신 `skills/**/agents/openai.yaml` 39개(Codex 메타데이터)가 있다 |
| 테스트 0 / 워크플로 4 | 0 / 4 | 0 / 4 | 같다. 다만 워크플로 4개 중 PR 을 막는 것은 1개(frontmatter)다 |
| plugin.json | 1 | 1 (+ marketplace.json 1) | 같음 |

**리더 특별 질문 1 — 워크플로 4개는 무엇을 검증하나, 스킬 품질은 무엇으로 지키나**

- `check.yml`: PR·main push 때 SKILL.md frontmatter 를 YAML 로 파싱하고 name/description 존재만 확인한다(`scripts/check-frontmatter.mjs:20-37`). 내용 검증은 없다.
- `release.yml`: changesets action 이 버전 PR 을 만들고 태그를 단다(`:29-34`). 검증 기능은 없다.
- `triage-label.yml`·`needs-info.yml`: 이슈 운영 자동화다. 코드 검증과 무관하다.
- 스킬 품질은 **사람의 관문**이 지킨다. PR 은 협력자만 연다(`CONTRIBUTING.md:15`). 이슈는 SCOPE 기준(관측된 실패)으로 거르고, 신규 스킬 제안은 일괄 거절한다(`SCOPE.md:18`). `.out-of-scope/` 는 거절 이유의 기록이다. changeset 은 변경 설명을 CHANGELOG 로 모으는 장치이며 품질 게이트가 아니다. changeset 누락을 막는 CI 단계도 없다(`check.yml` 확인).

---

# 2. addyosmani/agent-skills

## A. 10개 항목 점수

| # | 항목 | 가중 | 점수 | 가중점 | 근거 (클론 루트 상대 경로:줄) |
|---|---|---|---|---|---|
| 1 | Agent Architecture | 15 | 6 | 9.0 | 페르소나 5명이 각자 단일 역할을 맡는다(`docs/agents.md` 표). 린트가 frontmatter 와 "마지막 절은 `## Composition`"을 강제한다(`scripts/lib/skill-lint.js:633-664`). 합성 규칙은 "페르소나가 페르소나를 부르지 않는다"이다(`AGENTS.md:79`). 모델·도구 제한 필드는 없다(`grep '^model:' agents/*.md` 0건) |
| 2 | Orchestration Patterns | 15 | 7 | 10.5 | `/ship` 은 한 턴에 3명을 병렬로 띄우고 병합해 GO/NO-GO 를 낸다(`.claude/commands/ship.md:12,29-38,69-73`). 수명주기 커맨드 spec→plan→build→test→review→ship 이 있다. `/build auto` 는 승인 1회 뒤 전 태스크를 실행하고, 정지 조건을 명시한다(`.claude/commands/build.md:32-42`). 패턴 카탈로그와 Agent Teams 예제는 `references/orchestration-patterns.md:9-96,125-200`, 새 맥락의 반증 리뷰어는 `skills/doubt-driven-development/SKILL.md:10` 에 있다. worktree 오케스트레이션은 없다(git 스킬에서 언급만) |
| 3 | Skill System | 10 | 9 | 9.0 | 26개, 133~403줄. 필수 절(Overview·When to Use·Common Rationalizations·Red Flags·Verification)을 린트로 강제하고, 실측 25/26 + 면제 1이다(면제 `skill-lint.js:88`). 500줄 상한(`:37`). references 를 공유 원본에서 생성하고 CI 에서 동기화를 검사한다(`.github/workflows/test-plugin-install.yml:46-50`). 라우팅 평가도 CI 에 있다(`:37-38`) |
| 4 | Command System | 10 | 8 | 8.0 | 고유 10개 × 하네스 디렉터리 3개 = 30파일. 패리티·설명 동기화 검증(`scripts/validate-commands.js:5-13`), 이름 매핑(`:46-48`), TOML 파싱(`workflow:78-98`)이 있다. 인자 모드는 `/build auto|all` 이다(`build.md:13`). 커맨드 9/10 이 스킬을 직접 부르고(`agent-skills:` 접두), `/webperf` 는 페르소나를 감싼다 |
| 5 | Hook System | 10 | 5 | 5.0 | 훅 스크립트 4개가 SessionStart·PreToolUse(WebFetch, Read)·PostToolUse(WebFetch, Edit\|Write)·Stop 을 덮는다. 플러그인은 아무것도 등록하지 않고 settings.json 수동 배선만 안내한다(`CONTRIBUTING.md:93`, `hooks/SDD-CACHE.md:17-40`). 회귀 테스트는 탄탄하다(bash 3.2/5.x 매트릭스, `workflow:162-189`). 위험 명령 가드 훅은 없다 |
| 6 | API Integration | 10 | 7 | 7.0 | 어댑터 파일이 있는 하네스 5종(Claude Code, Codex, Gemini CLI, Antigravity, OpenCode)과 문서만 있는 하네스 5종 이상. Chrome DevTools MCP 사용법과 보안 수칙이 있다(`skills/browser-testing-with-devtools/SKILL.md:24-41,64`). `.mcp.json` 은 출하하지 않는다. CI 의 설치 검증은 Claude 만 한다(`workflow:204-224`) |
| 7 | Code Quality | 10 | 8 | 8.0 | 루트 `package.json` 이 없는 무의존 Node 스크립트로, 21파일 7,040줄이다(`wc -l scripts/*.js scripts/lib/*.js`). 린트 규칙의 단일 진실원(`scripts/validate-skills.js:5-10`), 예외를 구조화된 한 줄 오류로 변환(`:85-92`), "쓸 수 없는 보고서 = exit 2"로 통과와 미실행을 구분(`skills/constraint-driven-development/scripts/quality-gate.mjs:2`). 드리프트 1건: `.codex-plugin/plugin.json:16` 은 "25 workflows"인데 스킬은 26개다(`README.md:52` "all 26 skills") |
| 8 | Documentation | 5 | 9 | 4.5 | README 406줄, `docs/` 17개(하네스별 설정, `skill-anatomy.md` 203줄, 비교, 도입 가이드). 평가 README 는 CLI 버전·모델을 고정한 실측 수치를 날짜와 함께 남긴다(`evals/README.md:125-141`) |
| 9 | CI/CD & Validation | 5 | 9 | 4.5 | 워크플로 1개, job 6개(skills·commands·플랫폼 macOS/Windows·hooks ubuntu/macOS·plugin validate·install). 테스트 13파일. 라우팅 하한 95%(`workflow:38`). jq 가 없으면 훅 테스트가 조용히 통과한다는 점을 알고 버전을 출력해 확인한다(`:178-183`) |
| 10 | Innovation | 10 | 9 | 9.0 | 3층 평가(`evals/README.md:14-22`): TF-IDF 라우팅과 설명 충돌 검사(`scripts/run-evals.js:61-62,157-185`). 발화/침묵 쌍 플러그인 평가로 플러그인 유무 Δ 를 잰다(`evals/README.md:114-141`). 기록·재채점과 SHA-256 증거 다이제스트(`:67-110`). ETag 재검증 WebFetch 캐시(`hooks/SDD-CACHE.md:9,70-73`). 문서에 적힌 명령의 계약 테스트(`scripts/staged-secret-scan-test.js:3-11`) |
| | **합계** | 100 | | **74.5** | 74.5 / 100 (74.5%, N/A 0개) |

## B. 기능 매트릭스 (28칸)

| # | 기능 | 값 | 수치 | 근거 |
|---|---|---|---|---|
| F1 | 고유 스킬 수 | O | 고유 26. `.opencode/skills` 는 `../skills/` 심링크라 Windows 체크아웃에서 텍스트 파일로 보인다(실질 미러 1벌). 생성된 공유 참조 사본 20개(원본 `references/` 8개) | `git ls-files -s` 모드 120000 = `.opencode/skills` 1건. `CLAUDE.md:60` |
| F2 | 작성 표준·메타스킬 | O | 해부 규약 1 + 기여 규칙 1 + 라우터 메타스킬 1 | `docs/skill-anatomy.md`(203줄), `.claude/rules/skills-contributing.md:1-15`(paths 범위 규칙), `skills/using-agent-skills/SKILL.md` |
| F3 | 스킬 품질 게이트 | O | 린트(필수 절·500줄·설명 1024자) + 라우팅 rank-1 ≥95% + 충돌 cosine ≥0.75 오류 + 평가 케이스 의무(양성 3·음성 2·행동 1) | `skill-lint.js:31,37,75-80`, `run-evals.js:61-62`, `evals/README.md:185`, `workflow:22-38` |
| F4 | 단계적 로딩 | O | 스킬 전용 references 3 + 공유 사본 20 + idea-refine 보조 md 3. 링크 검증 CI | `scripts/validate-reference-links.js`, `workflow:40-44` |
| F5 | 슬래시 커맨드 | O | 고유 10 (파일 30) | `.claude/commands/*.md` 10, `.gemini/commands/*.toml` 10, `commands/*.toml` 10 |
| F6 | 서브에이전트 정의 | O | 5 (역할 분리, Composition 린트) | `agents/*.md`, `skill-lint.js:633-664` |
| F7 | 모델·effort 정책 | X | 0 | 페르소나에 `model:` 0건. `docs/advanced-per-agent-configuration.md:53` 의 `model: gemini-3-pro` 는 사용자 설정 예시다. 평가의 `--model` 은 측정 고정용이다(`evals/README.md:69-74`) |
| F8 | 병렬 서브에이전트·팀 | O | `/ship` 3명 병렬 | `ship.md:12`("한 턴에 3개 호출"), Agent Teams 대응 `references/orchestration-patterns.md:125-139` |
| F9 | 계획→구현→검수 | O | 6단계 커맨드 | `/spec`→`/plan`→`/build`→`/test`→`/review`→`/ship`. 자동 연결은 `build.md:32-34`(스펙 필수, `Source spec:` 일치 확인) |
| F10 | git worktree 병렬 | △ | 문서 언급만 | `skills/git-workflow-and-versioning/SKILL.md:147-154` |
| F11 | 자율 장기 실행 | △ | `/build auto` (승인 1회, 재호출 시 다음 태스크부터 재개). 큐·데몬 없음 | `build.md:28-43` |
| F12 | TDD 강제 | O | 합리화 표 7행, Red Flags 9, 행동 평가(압력 케이스 포함), 플러그인 평가 쌍 | `skills/test-driven-development/SKILL.md`, `evals/cases/test-driven-development.json`, `evals/plugin/tdd-*`. 실측 준수율은 "실패 테스트 먼저"가 플러그인 있을 때 2/4, 없을 때 0/3이다(`evals/README.md:127`) |
| F13 | 완료 전 검증 게이트 | O | Verification 절 25/26(린트 강제), DoD 참조 | `references/definition-of-done.md`. Verification 은 "Tests are proof" 를 따른다(`test-driven-development/SKILL.md` Overview). 내용 준수는 CI 밖이다 |
| F14 | 코드리뷰·교차검수 | O | 리뷰 스킬 + `/review` + `/ship` 3페르소나 + doubt-driven 반증 리뷰 | `skills/code-review-and-quality/SKILL.md`(403줄), `skills/doubt-driven-development/SKILL.md:10-12` |
| F15 | 체계적 디버깅 | O | 302줄 스킬 + 발화/침묵 쌍 평가 | `skills/debugging-and-error-recovery/SKILL.md`, `evals/plugin/debugging-*` |
| F16 | 훅 (등록 이벤트 수) | △ | 플러그인 등록 0. 수동 배선 스크립트 4개가 이벤트 4종(SessionStart, PreToolUse, PostToolUse, Stop)을 덮는다 | `CONTRIBUTING.md:93`, `hooks/SIMPLIFY-IGNORE.md:53-57`, `hooks/SDD-CACHE.md:63-66` |
| F17 | 보안·가드 훅 | △ | 위험 명령 차단 훅 0. sdd-cache 의 내부망·http 프로브 금지 규칙은 있다. 커밋 전 시크릿 스캔은 문서 명령 + 계약 테스트다(훅 아님) | `hooks/SDD-CACHE.md:72`, `scripts/staged-secret-scan-test.js:3-11` |
| F18 | 세션 시작 컨텍스트 주입 | △ | 스크립트 1개. Claude 플러그인은 의도적으로 등록하지 않는다(라우터 이중화 방지) | `hooks/session-start.sh:8-11`, `CONTRIBUTING.md:93` |
| F19 | 핸드오프·메모리 지속 | △ | 산출물 파일(SPEC.md, tasks/plan.md)이 세션 간 인계물 역할. 전용 메모리 없음 | `docs/getting-started.md:175`, `skills/interview-me/SKILL.md:146` |
| F20 | 자가 학습·패턴 축적 | X | 0 | 해당 기능 파일 없음. `docs/comparison.md:111` 은 이 분야를 "아직 잘 푼 곳이 없다"고 적는다 |
| F21 | MCP 통합 | △ | 스킬 1개가 chrome-devtools MCP 를 요구하고 설정 예시를 준다. 출하 설정 0 | `skills/browser-testing-with-devtools/SKILL.md:3,24-41` |
| F22 | 멀티 하네스 | O | 어댑터 파일이 있는 하네스 5종(Claude Code, Codex, Gemini CLI, Antigravity, OpenCode). 문서만 있는 하네스: Cursor, Windsurf, Copilot, Command Code, 기타 3종(fx, Oh My Pi, Pi) | `.claude-plugin/`, `.codex-plugin/`+`.agents/plugins/`, `.gemini/commands/`, `commands/`+`plugin.json`, `.opencode/skills`. `docs/cursor-setup.md:5`("`.cursor/` 를 출하하지 않는다"). CI 설치 검증은 Claude 만, Gemini/Antigravity 는 TOML 파싱과 패리티만 본다 |
| F23 | 설치 경로 | O | 6경로 이상 | `README.md:52`(npx skills), `:72-73`(Claude 마켓플레이스), `:111`(agy), `:131`(gemini), `:178`(codex), `:192`(cmd) |
| F24 | 자동 테스트 | O | 13파일(node:test 10 + bash 3). `test(`/`it(` 줄 242개(grep 근사치) | 검증기·평가 실행기·훅 대상. 평가 픽스처 안 `*.test.js`·`test_*.py` 9개는 평가 입력물이라 제외 |
| F25 | CI 워크플로 | O | 1개 · job 6 · OS 3종 | `.github/workflows/test-plugin-install.yml:9-224`. 스킬 린트, 버전, 링크, 공유 사본, 커맨드 패리티, 산출물 경로, 라우팅 하한, 훅 회귀, plugin validate, 설치를 막는다 |
| F26 | 릴리스·버전 | △ | 매니페스트 5개 버전 일치 CI. CHANGELOG 없음. 릴리스 워크플로 없음(수동 bump 커밋) | `scripts/validate-versions.js:7-32`, HEAD 커밋 제목 "chore(release): bump plugin manifests to 0.6.19" |
| F27 | 비개발 도메인 | △ | 개발 인접 영역만(아이디어 정제·요구사항 인터뷰·문서/ADR) | `skills/idea-refine/`, `skills/interview-me/`, `skills/documentation-and-adrs/` |
| F28 | 다국어 | X | 영어만 | CJK 범위 grep 0줄. 다른 문자권은 스캔하지 않았다 |

## C. 추가 항목

**한 줄 정체**: 스펙부터 출하까지 개발 수명주기 전체를 덮는 "시니어 엔지니어 워크플로" 스킬 패키지다. Claude Code 를 1급으로 지원하면서 하네스 여러 종에 같은 스킬 코어를 배포하려는 팀·개인이 대상이다.

| 구분 | 내용 | 근거 |
|---|---|---|
| 강점 1 | 평가 체계가 3층이다. 결정론적 라우팅·충돌 검사는 CI 에서 돌고, 행동·플러그인 평가는 수동 실행한다. 설명 문구 하나가 발화율을 바꾼 실측(예: 리뷰 7/27 → 21/27)을 CLI 버전과 함께 남긴다 | `evals/README.md:16-22,125`, `scripts/run-evals.js:61-62` |
| 강점 2 | 스킬 해부를 기계로 강제한다. 필수 절 5종, 500줄 상한, 설명 1024자, 페르소나 Composition 절을 검사하고, 규칙은 lib 하나에 단일 진실원으로 두며 892줄 테스트가 붙어 있다 | `scripts/lib/skill-lint.js:31-88`, `scripts/lib/skill-lint-test.js` |
| 강점 3 | 하네스 미러 드리프트를 막는다. 커맨드 3벌 패리티와 설명 일치, 매니페스트 5개 버전 일치를 보고, OS 3종에서 검증기를 돌리며, 실제 Claude 설치까지 테스트한다 | `scripts/validate-commands.js:5-13`, `scripts/validate-versions.js:7-13`, `workflow:110-224` |
| 약점 1 | 훅을 플러그인이 등록하지 않는다(전부 수동 배선). 위험 명령 차단 가드가 없다. `simplify-ignore` 는 Read 때 작업 파일을 제자리에서 바꾸고 Stop 에서 되돌리므로, 세션이 비정상 종료하면 자리표시자가 파일에 남을 수 있다(문서 기준 추론, 실행 안 함) | `CONTRIBUTING.md:93`, `hooks/SIMPLIFY-IGNORE.md:47,55-57` |
| 약점 2 | 실제 준수(행동)는 CI 밖이고, 스스로 기록한 준수 격차가 있다(TDD 실패 테스트 선행 2/4, 성능 판정 2/6). CI 에 있는 2층은 "어휘 근사"라고 스스로 밝힌다 | `evals/README.md:22,127,141` |
| 약점 3 | 게이트 밖의 드리프트가 있다. Codex 매니페스트 문구가 "25 workflows"다(스킬은 26개, 버전 필드만 검사). CHANGELOG 가 없다. 페르소나 모델·effort 정책이 없다 | `.codex-plugin/plugin.json:16`, `scripts/validate-versions.js:15-18` |

**Artibot 이 배울 만한 것 (최대 3)**

| # | 무엇인가 | 왜 좋은가 | 채택하면 무엇이 달라지나 | Artibot 측 확인 |
|---|---|---|---|---|
| A1 | **오프라인 라우팅 평가.** 스킬마다 양성 프롬프트(top-k)와 음성 프롬프트(owner 지정 시 owner 가 이 스킬보다 위에 와야 함)를 둔다. 설명끼리의 TF-IDF cosine 충돌을 검사한다(≥0.75 오류, ≥0.5 경고). rank-1 하한은 래칫으로 올리기만 한다 | 설명끼리 겹쳐 엉뚱한 스킬이 발화하는 문제를 모델 호출 없이 CI 에서 잡는다(`run-evals.js:10,17,61-62`). 음성 owner 지정이 음성 테스트가 공허하게 통과하는 것을 막는다(`evals/README.md:179`). 로컬 계산이라 외부 송신이 없다 | Artibot 스킬 114개의 설명 충돌과 라우팅 회귀가 PR 단계에서 수치로 드러난다. 현재 설명 린터는 설명을 하나씩 본다(R1 트리거 하한, R2 anti-CSO. `plugins/artibot/CLAUDE.md` Auto-invoke 절). 이 평가는 설명끼리의 관계를 본다 | **미발견(검색 범위 명시).** 리포 전역 `stays-quiet` 0건. `rank1\|min-rank` 는 설계 문서 1건(`plugins/artibot/_design/grpo-rlvr-routing-2026-04-24.md`). `plugins/artibot/scripts/ci/*.js` 에서 설명 similar/overlap/duplicate 0건. `plugins/artibot/scripts/evals/nl-activation-report.mjs` 는 커맨드 활성화와 사용자 선택을 비교하는 다른 계기이고, 현재 값은 null(기록기 부재, 파일 헤더 기준)이다 |
| A2 | **문서 명령 계약 테스트.** SKILL.md·참조 문서에 적힌 셸 명령을 그대로 추출해 픽스처 리포에서 실행한다. 스테이징된 비밀값(센티널)이 stdout/stderr 에 절대 나오지 않음을 단언한다 | 문서 속 명령은 import 스캔이나 타입 검사에 걸리지 않는다. 그런 명령이 비밀을 새는 회귀를 실행으로 잡는다(이슈 #717 사례, `scripts/staged-secret-scan-test.js:3-11`) | Artibot 스킬·커맨드 문서에 박힌 bash 블록 중 보안 관련 블록이 실행 검증 대상이 된다 | **미발견(패턴 한정).** `plugins/artibot/tests`·`plugins/artibot/scripts` 에서 "extract … verbatim / fenced bash block / runs the documented command" 계열 4패턴 0건. 다른 표현으로 된 동등 테스트가 있을 가능성은 배제하지 않았다 |
| A3 | **발화/침묵 쌍 평가와 "스킬이 더한 것" 채점.** 같은 입력으로 발화해야 하는 케이스와 침묵해야 하는 케이스를 짝지어 플러그인 유무 Δ 를 잰다. 판정관은 동등성이 아니라 스킬이 더하는 행동(예: 측정 단계, 고지)을 채점한다. 생성은 기록해 두고 루브릭만 다시 채점하며, SHA-256 다이제스트로 우발적 변경을 탐지한다 | "판정관이 너무 엄격하면 차이가 가려진다"는 실측 교훈을 남겼다(`evals/README.md:129,139,141`). 모델과 CLI 버전을 고정하지 않으면 수치가 하루 안에도 바뀐다(`:125,131`) | 자동 발화 품질 주장에 분모 있는 실측 근거가 생긴다. 다만 실모델 호출 비용이 들고 CI 밖에서 돌아야 한다 | **부분 존재.** `plugins/artibot/scripts/evals/skill-effectiveness.js` 는 헤더상 스킬 on/off 비교 하네스다. 실모델 실행 여부와 쌍(침묵) 케이스 유무는 미확인이다. `regrade` 는 리포 전역 0건 |

참고로 이미 Artibot 에 있는 것은 채택 대상이 아니다.
- addy `sdd-cache` 는 Artibot 이 AD-24 로 TRANSFORM 해 두었다. HEAD 재검증은 DATA POLICY 때문에 뺐다(`plugins/artibot/scripts/hooks/webfetch-cache-pre.js` 헤더 5~15행, 21:44 열람).
- user/model 호출 분리는 `plugins/artibot/CLAUDE.md` 의 `DMI_EXCEPTIONS` 와 `tests/firewall/auto-invoke-dmi-guard.test.js` 언급으로 존재가 보인다. 테스트 파일은 열지 않았다.
- 2축 리뷰는 `plugins/artibot/agents/spec-reviewer.md`·`quality-reviewer.md` 가 실재한다(`ls` 확인). "축 간 재순위 금지" 규칙이 있는지는 미확인이다.

**리더 계수와 내 계수 비교**

| 항목 | 리더 | 나 (21:39~21:42 측정) | 차이 이유 |
|---|---|---|---|
| 파일 | 290 | 290 | 같다. 단 `.opencode/skills` 는 심링크(git 모드 120000)이고, 이 Windows 체크아웃에서는 텍스트 파일로 잡힌다 |
| commands/*.md | 10 | 고유 10 (파일 30: `.claude` md 10 + `.gemini` toml 10 + `commands/` toml 10) | 리더 수치는 Claude md 기준이다. 미러 2벌이 더 있다 |
| 훅 스크립트 7 | 7 | **훅 4 + 훅 테스트 3** (`hooks/` 9파일 = .sh 7 + .md 2) | 리더의 7은 `.sh` 전체다. 그중 `*-test.sh` 3개는 테스트다 |
| 테스트 파일 9 | 9 | **13** (`scripts/*-test.js` 9 + `scripts/lib/skill-lint-test.js` 1 + `hooks/*-test.sh` 3) | 리더는 `scripts/` 최상위만 센 것으로 보인다. 평가 픽스처 안 테스트 9개는 양쪽 다 제외했다 |
| plugin.json 3 | 3 | 3 (+ marketplace.json 2) | 같음 |

**리더 특별 질문 2 — evals 는 실제 준수를 재나, 훅 7개는 어떻게 등록되나, 커맨드와 스킬의 관계**

- **evals**: CI 에서 도는 것은 2층(어휘 근사 라우팅)이고, 준수를 재지 않는다(`evals/README.md:22`). 실제 준수를 재는 것은 3층 행동 평가(`--behavioral`, 일회용 git 리포에서 실행 트레이스를 채점, `:44`)와 `claude plugin eval` 쌍 평가(`:114-123`)다. 둘 다 수동 실행이다("never in CI", `:121`). 실측 결과는 README 산문으로 기록돼 있다(예: TDD 선행 순서 2/4).
- **훅**: hooks.json 이 없다. 플러그인 매니페스트에 `hooks` 키도 없다(`.claude-plugin/plugin.json:1-16`). 사용자가 `.claude/settings.json` 에 직접 배선한다(`hooks/SDD-CACHE.md:15-40`, `hooks/SIMPLIFY-IGNORE.md:21-38`). session-start 는 Claude 에서 일부러 등록하지 않는다(`CONTRIBUTING.md:93`).
- **커맨드→스킬**: 커맨드는 얇은 진입점이고 스킬이 본체다. 9/10 커맨드 첫 줄이 "Invoke the agent-skills:<skill> skill"이다(`grep -c agent-skills: .claude/commands/*.md`, `/build` 는 5회). `/webperf` 는 페르소나 래퍼다. 수명주기 커맨드는 `disable-model-invocation: true` 라서 모델은 스킬로 직접 가고, 커맨드는 사람만 부른다(`evals/README.md:125` 끝, #714).

---

# 3. 두 레포 공통 질문

**특별 질문 3 — 스킬의 깊이와 강제력 (본문 기준)**

| 축 | mattpocock | addyosmani |
|---|---|---|
| 합리화 방지 | 표 0개. 대신 "부정문은 그 행동을 더 떠올리게 한다"는 원칙으로 긍정 목표를 쓴다(`writing-for-agents/SKILL.md:74`) | 25/26 스킬에 `## Common Rationalizations` 표가 있고 린트가 강제한다(`skill-lint.js:78`). AGENTS.md 에 "1% 가능성이라도 스킬 호출" 류의 반합리화 지시가 있다(`AGENTS.md:52-67`) |
| 검증 단계 | 일부 스킬에 날카롭게 있다(디버깅 Phase 1 red-capable 기준 `:57-66`, Phase 6 체크리스트). 다수 스킬은 7~40줄짜리 조합 래퍼라 검증 단계가 없다(`grill-me`·`wait-what`·`grill-with-docs` 7줄) | 25/26 에 `## Verification` 체크리스트가 있다(린트 강제). 내용 준수는 수동 평가로만 잰다 |
| 종료 조건 | 이론으로 명문화돼 있다: "모든 단계는 완료 조건으로 끝난다, 명확성+요구량"(`writing-for-agents/SKILL.md:45-52`). 예: `loop-me` "구현 에이전트가 질문 없이 만들 수 있을 때"(`:27`) | 커맨드 수준에서 정지 조건을 명시한다(`build.md:37-40`), `/ship` 은 롤백 계획 없이 GO 불가(`ship.md:71`) |
| 강제 장치 | 없음(산문) | 구조는 CI 가 강제한다. 행동은 측정하지만 강제하지 않는다 |

**특별 질문 4 — 멀티 하네스는 실제 동작 파일인가, 매니페스트만인가**

| 레포 | 동작 파일(매니페스트 이상) | 매니페스트·문서만 | CI 가 실제로 확인하는 것 |
|---|---|---|---|
| mattpocock | Claude 매니페스트(Codex·Copilot 이 같은 파일을 읽음, ADR 0002 `:45-47`) + Codex `agents/openai.yaml` 39개(UI·호출 정책). 스킬 자체는 공통 SKILL.md | Gemini(설치 명령만), skills.sh 6종(외부 설치기) | 없음. 사람이 날짜·버전을 남기며 수동 검증했다(`.agents/install-block.md:20-22`: Auggie·Droid·Qwen·Goose 는 "아무도 돌려보지 않았다"고 정직하게 명시) |
| addyosmani | 커맨드 프롬프트 미러 30파일. 5/10 은 하네스별로 본문이 다르다(예: `ship.toml` Gemini 판은 `~/.gemini/agents/` 경로). Codex 매니페스트·마켓플레이스, OpenCode 심링크 + AGENTS.md 규칙 | Cursor·Windsurf·Copilot(복사 안내 문서), Command Code·기타 3종(외부 설치기 한 줄) | Claude 설치(`workflow:204-224`), TOML 파싱, 커맨드 패리티·설명 일치, 매니페스트 버전 일치. Codex/Gemini/Antigravity 설치 자체는 CI 에서 돌리지 않는다 |

---

# 4. 관측치 정합성 점검 (검증 규율 §5)

| 함께 보고한 관측치 | 서로 모순되나 | 설명 |
|---|---|---|
| mp: SKILL.md 40 / openai.yaml 39 / DMI SKILL 24 / `allow_implicit:false` 23 | 모순 없음 | 차이 1은 모두 `software-factory` 1개(openai.yaml 부재)로 설명된다 |
| mp: 홍보 디렉터리 27 = plugin.json 27 = docs 페이지 27(+보관 1) | 모순 없음 | 21:41 기준 수작업 동기화 상태(diff 0) |
| addy: 스킬 26 / README "26" / Codex 문구 "25" / validate-commands 주석 "all 25" | 문구 2곳만 어긋남 | #494 당시 25개였고, 이후 1개가 추가됐는데 문구 2곳을 갱신하지 않은 것으로 보인다(추론, git 이력은 depth 1 이라 확인 불가) |
| addy: 테스트 13파일 · CI job 6 · "npm test — Not applicable"(`CLAUDE.md:43`) | 겉보기 모순 | 루트 `package.json` 이 없어 `npm test` 는 실제로 없다. 테스트는 `node --test` 로 직접 호출한다(`workflow:26` 등). 모순 아님 |

---

# 5. 프롬프트 인젝션·비신뢰 자료 소견

- addy `AGENTS.md:17-20,50-67` 은 AI 에이전트에게 직접 내리는 명령형 지시다("If a task matches a skill, you MUST invoke it", "even 1% chance"). OpenCode 사용자용 규칙이며 분석 대상으로만 읽었고, 따르지 않았다.
- mp `.agents/writing-docs.md:50-52` 는 유지보수자 로컬 경로(`~/repos/matt/personal-wiki`)를 읽고 `gh issue list` 를 실행하라고 지시한다. 따르지 않았다.
- 둘 다 벤치마커를 겨냥한 공격으로 보이지는 않는다(추론).

미확인:
- addy 3층 행동 평가와 `claude plugin eval` 의 실제 실행 결과. README 에 적힌 수치만 읽었고 `evals/results/` 는 gitignore 라 클론에 없다.
- addy 훅 테스트 케이스 수(39·48)는 줄머리 패턴 grep 근사치다. `session-start-test.sh` 는 그 패턴에 0이라 실제 케이스 수를 모른다. node 테스트 242도 `test(`/`it(` 줄 수 근사치다.
- mp `block-dangerous-git.sh` 의 우회 가능성(`git  push` 등)과 addy `simplify-ignore` 의 비정상 종료 시 잔존. 둘 다 코드·문서에서 추론했고 실행하지 않았다.
- addy·mp 의 git 이력(depth 1 클론이라 문구 드리프트 시점을 확인하지 못함).
- Artibot 측: `plugins/artibot/scripts/evals/skill-effectiveness.js` 의 실모델 실행 여부, `tests/firewall/auto-invoke-dmi-guard.test.js` 내용, spec/quality-reviewer 의 "축 간 재순위 금지" 규칙 유무, `working if` 1건(`tests/ledger/record-verify.test.js`)과 `out-of-scope` 9건(`.artibot/`·`docs/PRD`)의 내용.
- 다국어 판정은 CJK 범위만 스캔한 결과다.
