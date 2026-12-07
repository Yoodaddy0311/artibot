# pstack 패밀리 벤치마크 보고서 (원본 1 + 포팅 2 + 별건 1)

| 항목 | 값 |
|---|---|
| 분석관 | repo-benchmarker (bench-pstack 레인) |
| 측정 시각 | 2026-12-07 21:36~21:50 (로컬), 얕은 클론(전 레포 `--depth 1`, `rev-list --count HEAD` = 1) |
| 채점표 | `scratchpad/bench-scripts/RUBRIC.md` (Artibot 은 채점하지 않음) |
| 원본 | `https://github.com/cursor/plugins@dc596cc050ee187d0a3d67360e764e4c8238f543` (2026-12-06, pstack v0.15.51) — 분석 범위 `pstack/` + 레포 루트의 pstack 관련분(`harness/pstack/`, `scripts/*.mjs`, `.github/workflows/validate-plugins.yml`, 마켓 매니페스트) |
| PickleBoxer | `https://github.com/PickleBoxer/pstack@01a302959b3b1645687ed8692d24945daf7b031a` (2026-10-08, v0.15.15+claude.7) |
| ahmedbenaw | `https://github.com/ahmedbenaw/pstack@d478a0dd244b72c5bbac8c98b132c373a3502375` (2026-09-16, v1.2.0) |
| grok-bot-skills | `https://github.com/stealth-factory/grok-bot-skills@172d9403c58ca42c297c9e363b59e0d5d1150262` (2026-08-27) |
| 실행 여부 | 클론 안의 어떤 스크립트·테스트·설치도 실행하지 않음. 테스트 "실행 여부"는 전부 워크플로 파일을 읽고 추론한 것 |
| 쓰기 범위 고지 | 이 보고서 외에 스킬 목록 비교용 임시 파일 3개(`scratchpad/bench-work/*.txt`)를 만들었다가 같은 세션에서 지우고 디렉터리도 제거함. 지시("쓰는 파일은 보고서 하나뿐")의 경미한 위반이라 적어 둔다 |
| 프롬프트 인젝션 | 발견 없음 (README·SKILL.md·에이전트 정의를 분석 대상으로만 읽음) |

## 요약

원본 pstack 은 Cursor 용 "엄격한 엔지니어링 작업 방식" 스킬 묶음으로, `/poteto-mode` 한 개가 22개 플레이북 중 하나를 골라 서브에이전트에 일을 나누고 검증하게 만든다. 오케스트레이션·검증 규율의 구체성은 동급 최고 수준이지만, 훅이 0개라 모든 규율이 문서로만 존재하고 CI 도 일부 테스트를 실행하지 않는다. 포팅 2종(PickleBoxer, ahmedbenaw)은 둘 다 Claude Code 로 옮긴 것이고 스킬을 새로 만들지 않았다. 빠진 스킬은 대부분 포팅 시점 이후 원본에 추가된 것이며, 포팅이 더한 것은 각각 "런타임 번역 훅 + 테스트"(PickleBoxer)와 "4개 호스트 배포 + MCP 서버 + CI"(ahmedbenaw)다. grok-bot-skills 는 pstack 포팅이 아니라 pstack 의 `make-bot-ui` 계약만 빌려 쓴 Grok Bot 전용 스킬 2개짜리 별건이다. 한편 원본 자체가 v0.15.51 에서 Claude Code 용 생성 트리를 공식 배포하고 있어서, 두 포팅이 존재하는 주된 이유(Claude Code 지원)는 원본에 흡수됐다(언제 흡수됐는지는 얕은 클론이라 미확인).

## 0. 원본 pstack 이 하는 일 (5줄)

1. `/setup-pstack` 으로 역할별 모델과 추론 예산을 정해 규칙 파일에 쓴다 (`pstack/skills/setup-pstack/SKILL.md:3,8`).
2. `/poteto-mode <작업>` 은 목표와 가장 작은 변경을 먼저 다시 말하고, 22개 플레이북 중 하나를 골라 그 단계를 할 일 목록에 그대로 복사한다 (`pstack/skills/poteto-mode/SKILL.md:19,108-110`).
3. 리드 채팅이 계획·판정을 맡고 코드는 `poteto-agent` 서브에이전트에게 맡긴다. 병렬은 swarm/arena, 적대 검수는 interrogate(여러 회사 모델 패널)로 한다 (`SKILL.md:22,86-98`).
4. 결정마다 그 세션에 실제로 읽은 원칙 스킬(24개)만 인용하고, 글은 unslop/technical-writing, 리뷰 전엔 no-comments 를 거친다 (`SKILL.md:15,23-24`).
5. 실물로 검증하고(prove-it-works), opening-a-pr → babysit → shipping 으로 PR 마다 독립 판정 후 착지한다. 긴 작업은 autonomous-run/autopilot 과 결정 로그(show-me-your-work)로 돌린다 (`playbooks/shipping.md:3-9`).

## 1. 점수 총괄 (A)

| # | 항목 | 가중 | 원본 pstack | PickleBoxer | ahmedbenaw | grok-bot-skills |
|---|---|---|---|---|---|---|
| 1 | Agent Architecture | 15 | 6 | 6 | 5 | N/A |
| 2 | Orchestration Patterns | 15 | 8 | 8 | 7 | N/A |
| 3 | Skill System | 10 | 8 | 7 | 6 | 3 |
| 4 | Command System | 10 | 6 | 7 | 5 | N/A |
| 5 | Hook System | 10 | N/A | 6 | 3 | N/A |
| 6 | API Integration | 10 | 7 | 6 | 8 | 3 |
| 7 | Code Quality | 10 | 7 | 7 | 7 | N/A |
| 8 | Documentation | 5 | 8 | 7 | 8 | 5 |
| 9 | CI/CD & Validation | 5 | 6 | 6 | 7 | 0 |
| 10 | Innovation | 10 | 9 | 7 | 7 | 4 |
| | **가중합 / 가능 최대** | | **65.0 / 90 (72.2%, 1개 N/A)** | **67.5 / 100 (67.5%)** | **61.5 / 100 (61.5%)** | **12.5 / 40 (31.3%, 5개 N/A)** |

- 계산: 항목 점수 × 가중 ÷ 10 의 합. 예) 원본 = 9.0+12.0+8.0+6.0+7.0+7.0+4.0+3.0+9.0 = 65.0.
- 분모가 다른 열(원본 90, grok 40)은 다른 열과 바로 순위를 매길 수 없다. 환산 %로만 비교하라.
- 원본 Hook=N/A 근거: `pstack/`·`harness/pstack/` 에 hooks.json 0개, 매니페스트에 `skills`·`agents` 키만 있음 (`pstack/.cursor-plugin/plugin.json:27-28`). 채점표 N/A 규칙 1의 예시("스킬 모음집에 훅 시스템이 아예 없음")를 그대로 적용했다. **훅을 0점으로 넣으면 원본은 65.0 / 100 (65.0%)** — 리더가 다른 레인과 맞출 때 참고.
- grok N/A 근거(구조 스캔): 추적 파일 4개(`LICENSE`, `README.md`, SKILL.md 2)뿐이라 에이전트·커맨드·훅·코드가 축 자체로 없음. CI 는 스킬 묶음에도 있을 수 있는 축이라 N/A 가 아니라 0 으로 넣었다.

## 2. 레포별 A 점수 근거

### 2.1 원본 pstack (cursor/plugins@dc596cc)

| # | 점수 | 근거 |
|---|---|---|
| 1 | 6 | 정의된 에이전트는 2개뿐: `poteto-agent`(위임 실행자, `model: claude-opus-5-5-xhigh-fast`, `is_background: true`) `pstack/agents/poteto-agent.md:2-5`, `comment-sicko`(주석 검수 페르소나) `pstack/agents/comment-sicko.md:2-3`. 대신 역할별 모델·effort 라우팅과 3사 패널(Fable/Opus/Gemini)이 세밀함 `pstack/skills/poteto-mode/SKILL.md:88-96`. 정의 수가 적어 7 미만 |
| 2 | 8 | 22개 플레이북(`pstack/skills/poteto-mode/playbooks/` 22파일), swarm 결과 계약(PASS/ISSUES/BLOCKED, SHA·방법 미기록 결과 폐기 후 1회 재발주, gap 은 pass 아님) `pstack/skills/swarm/SKILL.md:31-37`, feature "Plan, review, verify. Delegate implementation" `playbooks/feature.md:3`, "Fresh subagents by default" `SKILL.md:100`. 강제는 산문뿐이라 9 미만 |
| 3 | 8 | 고유 63(아래 F1), 인덱스→리프 24원칙 단계 로딩 `SKILL.md:31-33`, 스킬 작성 플레이북·블라인드 eval `playbooks/eval.md:3-7`. 스킬 내용 게이트는 없음(`scripts/check-pstack-docs.mjs` 는 문서↔트리 대조인데 CI 미배선) |
| 4 | 6 | commands/ 디렉터리 없음. 60개 스킬이 곧 슬래시 커맨드이고 59/60 이 `disable-model-invocation: true`(타이핑 전용, `grep -l` 실측). 라우팅은 poteto-mode 의 플레이북 매칭 + `poteto-help`. 인자 처리는 자유 텍스트뿐 |
| 5 | N/A | 위 총괄표 주석 참조 |
| 6 | 7 | 하네스 2개(Cursor + Claude Code 생성 트리 `.claude-plugin/marketplace.json:14-15`, 이름 대응표 `pstack/docs/harness/claude-code.md:5-68`), 3사 모델 패널, MCP 는 소비만("Use any MCP tool" `SKILL.md:76`), 포지 gh/origin `playbooks/shipping.md:5` |
| 7 | 7 | statechart: TS 8,704줄(테스트 제외, `wc -l` 실측) + 테스트 17파일, fast-check 퍼즈·프로토타입 키 포함 `pstack/skills/statechart/scripts/test/differential.test.ts:8-14`. watch-pr CLI(commander 1개 의존). 표본만 읽음(전수 코드 리뷰 아님) |
| 8 | 8 | README 29KB, 10장 가이드+이미지 6 `pstack/docs/guide/`, 하네스 어댑터 문서. 문서 드리프트 검사기가 있으나 CI 미배선이라 9 미만 |
| 9 | 6 | 워크플로 1개(레포 단위): 매니페스트 스키마·버전 동기, 하네스 트리 드리프트 `--check`, statechart 테스트 `.github/workflows/validate-plugins.yml:28-35`. 사각: PR+경로필터에서만 돎(`:3-13`), watch-pr 테스트 3파일은 글롭(`pstack/skills/*/scripts/test/*.test.ts`) 밖, TLC/Lean 의존 테스트는 env 미설정 시 skip(`differential.test.ts:11`, `lean-live.test.ts:15`) — 워크플로에 `TLA2TOOLS`/`LEAN_SYSROOT` 없음(추론) |
| 10 | 9 | TLA+/Lean 형식검증 스킬 `pstack/skills/statechart/SKILL.md:3`, 리뷰 판정을 `git patch-id` 로 리베이스 후 재확인 `playbooks/shipping.md:7`, 블라인드 eval(후보가 보는 경로·프롬프트에 eval/judge 등 금지) `playbooks/eval.md:5-7`, "읽은 원칙만 인용" `SKILL.md:15`, 생성 미러 + 드리프트 검사 `harness/pstack/README.md:3-7` |

### 2.2 PickleBoxer/pstack@01a3029 (Claude Code 포팅, upstream 0.15.15 기준)

| # | 점수 | 근거 |
|---|---|---|
| 1 | 6 | 에이전트 2개 동일. 역할 모델을 plugin 옵션 3개(search/code/judgment)로 `.claude-plugin/plugin.json:22`, 스폰 시 런타임 재작성 `hooks/register.tsx:196-198`, `hooks/translate.ts:32-40`, 테스트 `tests/register.test.tsx:142-158`. 단 패널이 Claude 단일 계열로 줄었음을 스스로 인정 `.github/README.md:78` |
| 2 | 8 | 원본(0.15.15판) 플레이북 23개(이후 원본에서 빠진 orchestrate 포함) 그대로. swarm/arena/interrogate 동일 |
| 3 | 7 | 고유 52(로드 49, benny 미로드 `.github/README.md:77`). 원칙 24개만 모델 호출 허용·설명은 제목만 → 컨텍스트 절약 `.github/README.md:5,24`, 그 회귀를 CI 가 grep 으로 막음 `.github/workflows/validate.yml:18`. 원본 대비 11개 결손 |
| 4 | 7 | `/pstack:<name>` 49 + 모드가 등록한 `/poteto`(프로젝트별 토글)·`/pstack`(스킬 탐색 패널) `hooks/register.tsx:95-113`, `/` 메뉴 숨김 제어 `:115-123` |
| 5 | 6 | `hooks/hooks.json:1` → `register.tsx` 하나가 9종 이벤트·12 핸들러 등록(session.start, command.run×2, command.describe, turn.start, prompt.submit, tool.call×2, session.compact, agent.spawn, ui.render×2; `grep -o "on('…'"` 실측). 보안·가드 훅은 없음 |
| 6 | 6 | Claude Code + Cursor 매니페스트 유지 + `npx skills` 스킬만 설치 경로 `.github/README.md:9-18`. MCP 서버 없음 |
| 7 | 7 | 순수 함수 분리("kept free of `$` so tests can call it directly") `hooks/translate.ts:1`, 실패 내성(`.catch(() => '')`, manifest 파싱 try/catch) `hooks/register.tsx:46-70`. 호스트 모듈 API(`'claude-code'`) 실존 여부는 클론으로 확인 불가 |
| 8 | 7 | 포트 README 가 설치·모델·미포팅·동기화·버전을 모두 설명 `.github/README.md:7-110`. 그러나 루트 `README.md` 는 업스트림 사본이라 없는 스킬 링크 2개가 깨짐(`README.md:25` setup-pstack, `:123` make-bot-ui; 51개 링크 중 2개, 실측) |
| 9 | 6 | 워크플로 1개: `claude plugin validate --strict`, 원칙 플래그 회귀, 모드 `plugin test` `.github/workflows/validate.yml:16-23`. 업스트림 bun 테스트 4파일은 일부러 제외 `:19` |
| 10 | 7 | "업스트림 원문 보존 + 런타임 어휘 번역" 설계 `.github/README.md:5`, subtree 미러 동기화 `scripts/sync-upstream.sh:5-9` 와 `<upstream>+claude.<n>` 버전 규칙 `.github/README.md:103-110`, 원칙을 "인용했지만 안 읽은" 비율을 재는 헤드리스 eval `scripts/principle-reads.ts:2-3,28-30` |

### 2.3 ahmedbenaw/pstack@d478a0d (Claude Code·Codex·ChatGPT·Cowork 포팅, upstream 0.15.2 기준)

| # | 점수 | 근거 |
|---|---|---|
| 1 | 5 | 에이전트 2개. `poteto-agent` 의 `model`·`is_background` 를 지움 `README.md:15`. 모델 설정 정본 `~/.pstack/models.md`(6파일 참조) 이나 grok 슬러그가 15파일에 남음(예 `skills/setup-pstack/SKILL.md:39-41`), hookify 문서가 CC 에서 무효임을 인정 `hookify/README.md:41` |
| 2 | 7 | 플레이북 23 + orch CLI(CI 에서 테스트) 유지. 그러나 Cursor 전용 필드가 남음: `subagent_type: generalPurpose`·`environment: "cloud"` `skills/swarm/SKILL.md:29`, `skills/interrogate/SKILL.md:45` — 대응표에 해당 행 없음 |
| 3 | 6 | 고유 50(47+benny 3). 50/50 SKILL.md 에서 `disable-model-invocation` 제거(실측 0건) → 원본의 타이핑 전용 설계를 바꿈. skills/ 는 lint·format 대상에서 제외 `package.json:4` |
| 4 | 5 | 타이핑 전용 커맨드 0, 전부 모델 자동 호출. 별도 커맨드 없음 |
| 5 | 3 | 플러그인이 등록하는 훅 0. `hookify/` 경고 규칙 4개는 템플릿이라 프로젝트 `.claude/` 에 복사해야 켜짐, "reminders, not enforcement" `hookify/README.md:12-31` |
| 6 | 8 | 4개 호스트, 호스트별 설치 상태와 확인 방법 표 `docs/nativization-map.md:38-43`, 원격 MCP 서버(읽기 전용 3도구, annotations 명시) `mcp-server/src/index.ts:22-124`, 인증 없음은 의도·문서화 `mcp-server/README.md:25-32` |
| 7 | 7 | MCP 서버 TS 타입 엄격(`Record<string, never>` Props) `mcp-server/src/index.ts:11-15`, 오류 시 `isError` 반환 `:76-86`, 번들 2MB 상한 `mcp-server/scripts/bundle-skills.mjs:81-84`, eslint/prettier. 생성물 651,037B 커밋 |
| 8 | 8 | 출처·변경점 `README.md:7-18`, 대응 지도 144줄(14행 + 호스트 표) `docs/nativization-map.md`, CONTRIBUTING, hookify/MCP README. 단 지도의 "Inventory is complete" `:6-8` 는 위 잔존 어휘를 다루지 않음 |
| 9 | 7 | 워크플로 1개·10스텝: format, lint, node test, wrangler types, tsc, 번들 드리프트, bun typecheck/test(orch·watch-pr) `.github/workflows/ci.yml:18-68`. 스킬 본문 검사는 없음 |
| 10 | 7 | ChatGPT 커넥터용 MCP 서버, "설치본을 확인하라, 소스가 아니라" `docs/nativization-map.md:60-63`, 실패 사건을 날짜와 함께 규칙에 박은 hookify `hookify/hookify.verify-plugin-cache-actually-moved.local.md:27-33` |

### 2.4 stealth-factory/grok-bot-skills@172d940

| # | 점수 | 근거 |
|---|---|---|
| 1,2,4,5,7 | N/A | 추적 파일 4개(`git ls-files` 실측) — 에이전트·커맨드·훅·코드 없음 |
| 3 | 3 | 스킬 2개, 설명에 "Do not use for…" 부정 트리거 `skills/grok-bot-ui/SKILL.md:3-7`. 그러나 `name:` 이 slug 가 아닌 표시명("Grok Bot UI") `:2`, references 없음 |
| 6 | 3 | Grok Bot 1개 하네스, `npx skills` 설치 `README.md:11-18`, 웹훅·SendToAgent 메커니즘 서술 `skills/grok-bot-platform/SKILL.md:59,98-130` |
| 8 | 5 | README 44줄, 표·출처·경계 명확 `README.md:20-40` |
| 9 | 0 | 워크플로·테스트·검증 스크립트 0 |
| 10 | 4 | Grok Bot 운영 규칙(slug vs id, host vs other, 그룹 채널 깨우기) 정리 `skills/grok-bot-platform/SKILL.md:20,77-97` |

## 3. B 기능 매트릭스 (28칸 × 4 레포)

판정 해석: 스킬 묶음 특성상 "전용 스킬·플레이북·코드가 그 흐름을 실제로 정의"하면 `O`, 그중 기계적 강제(코드·테스트·CI)가 없으면 `O(산문)`. 지나가는 언급·미로드·템플릿·부분 구현은 `△`. `X` 는 레포 전체(`.git` 제외)를 훑은 뒤 적었다. 원본 경로는 `cursor-plugins` 루트 기준.

| F | 기능 | 원본 pstack | PickleBoxer | ahmedbenaw | grok-bot-skills |
|---|---|---|---|---|---|
| F1 | 고유 스킬 수 | O **63** (skills 60 + benny 3, benny 는 휴면 `pstack/automations/benny/README.md:5`). 제거 전 **123** (CC 미러 `harness/pstack/claude-code` 60 포함) | O **52** (로드 49 + benny 3 미로드 `.github/README.md:77`). 제거 전 52 | O **50** (47 + benny 3). 제거 전 SKILL.md 50 (+ MCP 번들에 같은 본문 재수록 `mcp-server/src/content.generated.ts`) | O **2** |
| F2 | 스킬 작성 표준·메타스킬 | O — `playbooks/authoring-a-skill.md`, automate-me, reflect `skills/reflect/SKILL.md:3`, correct `skills/correct/SKILL.md:3`, create-verification-skill | O (0.15.15판 동일) | O — authoring-a-skill 호스트 중립 재작성 (`docs/nativization-map.md` 14행) | X |
| F3 | 스킬 품질 게이트 | △ — 블라인드 eval 은 수동 `playbooks/eval.md:3-7`; `scripts/check-pstack-docs.mjs` CI 미배선; CI 는 매니페스트 검증만 | △ — `plugin validate --strict` + 원칙 플래그 회귀 CI 강제 `validate.yml:16,18`; principle-reads eval 수동 | △ — skills/ lint 제외 `package.json:4`; 번들러 YAML 테스트 10건만 `mcp-server/scripts/lib.test.mjs:13-74` | X |
| F4 | 단계적 로딩 | O — 인덱스→리프 원칙 `poteto-mode/SKILL.md:31-33`, playbooks 22 + references, 부가 md 있는 스킬 5 | O (동일) | O (동일, `bugbot-triage.md`→`review-triage.md`) | X (스킬당 1파일) |
| F5 | 슬래시 커맨드 | O **60** (스킬=커맨드, 59 타이핑 전용; CC 는 `/pstack:<name>` `pstack/docs/harness/claude-code.md:12`) | O **49 + 2** (`/poteto`, `/pstack` `hooks/register.tsx:95-96`) | △ **47** (타이핑 전용 0, 플래그 전부 제거 `README.md:12`) | X |
| F6 | 서브에이전트 정의 | O **2** — 위임 실행자 / 주석 검수 `pstack/agents/*.md` | O **2** (타입명 런타임 재매핑 `hooks/translate.ts:9-13`) | O **2** (모델 라인 삭제 `README.md:15`) | X |
| F7 | 모델·effort 정책 | O — 역할별 모델·effort·예산 `poteto-mode/SKILL.md:88-96`, `setup-pstack` | O — 옵션 3역할 + `agent.spawn` 재작성 + 테스트 (`translate.ts:32-40`, `register.test.tsx:142-158`). effort 매핑 없음 | △ — `~/.pstack/models.md` 정본이나 grok 슬러그 15파일 잔존 | X |
| F8 | 병렬 서브에이전트·팀 | O — swarm/arena/interrogate `swarm/SKILL.md:27-37` | O (Claude 단일 계열 패널 `.github/README.md:78`) | O (CC), ChatGPT 에선 불가 `README.md:34-37` | X (봇 간 메시징 `grok-bot-platform/SKILL.md:65-86` 은 병렬 실행 아님) |
| F9 | 계획→구현→검수 | O — `playbooks/feature.md:3,12-15`, multi-phase-plan, architect | O + `check-plan.mjs` (구판 업스트림 유래) | O + `check-plan.mjs` `playbooks/multi-phase-plan.md:10` | X |
| F10 | git worktree 병렬 | O — 워커 `environment:"cloud"` `swarm/SKILL.md:27` → CC `isolation:"worktree"` `pstack/docs/harness/claude-code.md:24`; `playbooks/worktree-cleanup.md:3` + `worktree-audit.sh` | O — 주입 노트가 cloud→worktree 지시 `hooks/translate.ts:50` | △ — `environment:"cloud"` 잔존, 대응 없음 `skills/swarm/SKILL.md:29` | X |
| F11 | 자율 장기 실행 | O — `playbooks/autonomous-run.md:6`(/loop), autopilot-full/stack, hillclimb, benny(휴면) | O + orchestrate 플레이북·orch CLI | O + orch CLI CI 테스트 `ci.yml:62-68`; benny 러너 없음 `README.md:38-40` | X |
| F12 | TDD 강제 | △ — 조건부("Use only when…") `skills/tdd/SKILL.md:3`, bug-fix 실패 테스트 먼저 `playbooks/bug-fix.md:12` | △ (tdd 바이트 동일) | △ | X |
| F13 | 완료 전 검증 게이트 | O(산문) — 읽은 원칙만 인용 `SKILL.md:15`, gap≠pass `swarm/SKILL.md:37`, wrong-surface 불인정 `playbooks/bug-fix.md:10` | O(산문) + check-plan.mjs | O(산문) + check-plan.mjs(unit·live·perf 박스 `skills/poteto-mode/scripts/check-plan.mjs:5-6`) | X |
| F14 | 코드리뷰·교차검수 | O — interrogate `skills/interrogate/SKILL.md:3`, no-comments+Comment Sicko, PR별 독립 판정+patch-id `playbooks/shipping.md:5-7` | O | O (Bugbot→범용 자동리뷰) | X |
| F15 | 체계적 디버깅 | O — 이분 탐색 `playbooks/bug-fix.md:8`, fix-root-causes, attack-the-premise, runtime/trace-forensics | O | O | X |
| F16 | 훅 (등록 이벤트 수) | X **0** `pstack/.cursor-plugin/plugin.json:27-28` | O **9종 / 12 핸들러** `hooks/register.tsx:90-332` | △ **0 등록** + hookify 템플릿 4 (all·prompt·bash·all, 경고 전용) `hookify/README.md:5-10` | X |
| F17 | 보안·가드 훅 | X (산문 "Always pause for irreversible writes" `SKILL.md:78` 뿐) | X (산문 "CLAUDE.md 우선" 주입 `translate.ts:54` 뿐) | △ — 설정 경로·릴리스 캐시 경고, 위험명령 차단·시크릿 보호 없음 | X (산문 규칙만 `grok-bot-platform/SKILL.md:116-118,149`) |
| F18 | 세션 시작 컨텍스트 주입 | △ — Cursor custom mode(호스트 기능 `pstack/README.md` "to keep /poteto-mode on"), CC 는 rules 파일 자동 로드 `claude-code.md:38` | O — session.start 로드, prompt.submit 주입, compaction 후 재주입 `register.tsx:90-101,131-152,185-194`, 테스트 `register.test.tsx:218-251` | X — sticky mode 를 산문 메모로 접음 `README.md:13` | X |
| F19 | 핸드오프·메모리 | O — `playbooks/session-pickup.md:6-9`, pause-safely, show-me-your-work TSV + `log.sh`, recall | O + `/poteto` 프로젝트별 저장 `register.tsx:37-42` | O (recall 전사 경로 CC 이관, 지도 1행) | X |
| F20 | 자가 학습·패턴 축적 | △ — reflect·correct·automate-me (사람 호출, 자동 축적 저장소 없음) | △ | △ | X |
| F21 | MCP 통합 | △ 소비만 `SKILL.md:76` | △ 소비만 | O — 원격 MCP 서버 3도구 `mcp-server/src/index.ts:22-124` | X |
| F22 | 멀티 하네스 | **2** — Cursor, Claude Code (`.claude-plugin/marketplace.json:14-15`) | **2** — Claude Code(주), Cursor | **4** — Claude Code, Codex, ChatGPT(MCP), Cowork `docs/nativization-map.md:38-43` (Cowork 1.2.0 상태 unknown 자인) | **1** — Grok Bot |
| F23 | 설치 경로 | O — Cursor `/add-plugin`, CC 마켓 `pstack/README.md:17-25` | O — 개인 마켓 + `npx skills` `.github/README.md:9-18` | O — CC 마켓(url), Codex 마켓 `.agents/plugins/marketplace.json`, Workers 배포 | O — `npx skills` `README.md:11-18` |
| F24 | 자동 테스트 | O **20 파일** — statechart 17(test()/it() 약 244, 퍼즈·차분·코퍼스 33) + watch-pr 3 | O **5** — 포트 1(`tests/register.test.tsx` 39건: 번역·주입·스폰·모드·패널) + 업스트림 4 | O **5** — 포트 1(10건) + 업스트림 4, 전부 CI 실행 | X **0** |
| F25 | CI 워크플로 | O **1** — 매니페스트·버전 동기·하네스 드리프트·statechart `.github/workflows/validate-plugins.yml:28-35` (PR+경로필터만) | O **1** — validate --strict·플래그 회귀·모드 테스트 `validate.yml:16-23` | O **1 (10스텝)** `ci.yml:18-68` | X **0** |
| F26 | 릴리스·버전 | △ — 0.15.51 매니페스트 2곳, 불일치 CI 차단 `scripts/validate-plugins.mjs:139-140`; pstack CHANGELOG 없음 | △ — `+claude.<n>` 규칙 `.github/README.md:103-110`; CHANGELOG 없음; `.cursor-plugin` 0.15.15 vs `.claude-plugin` 0.15.15+claude.7 | △ — 자체 1.2.0(매니페스트 3), 태그는 1.0.0 만 `docs/nativization-map.md:22-24`; CHANGELOG 없음 | X |
| F27 | 비개발 도메인 | △ — technical-writing·unslop(글), teach, ketchup-video(영상), make-bot-ui(UI) | △ | △ (make-bot-ui 포함) | △ — 봇 UI 표면 `skills/grok-bot-ui/SKILL.md:15-23` |
| F28 | 다국어 | X — 영어만 | X | X | X |

F28 범위: `.md` 파일에서 한·중·일 문자 포함 파일 0개(4레포 모두, `grep -P` 실측). 그 외 언어는 스캔하지 않음.

## 4. C 항목 (레포별)

### 4.1 원본 pstack

- **한 줄 정체**: Cursor 엔지니어(Lauren Tan)가 자기 작업 방식을 담은 Cursor 플러그인. "적게, 그러나 검증된 코드"를 원하는 개발자용. v0.15.51 부터 Claude Code 용 생성 트리도 공식 배포.
- **강점**
  1. 오케스트레이션 계약이 구체적: swarm 결과는 PASS/ISSUES/BLOCKED, 지정한 SHA·측정법을 안 적은 결과는 버리고 1회만 재발주, 빈칸은 통과가 아님 (`pstack/skills/swarm/SKILL.md:31-37`).
  2. 검증 규율이 날카로움: 리베이스 뒤에도 판정이 같은 패치를 가리키는지 `git patch-id` 로 확인 (`playbooks/shipping.md:7`), 블라인드 eval (`playbooks/eval.md:5-7`).
  3. 형식검증 스킬 statechart: TLA+/Lean 파이프라인 + 테스트 17파일 (`pstack/skills/statechart/SKILL.md:3`).
- **약점**
  1. 훅 0 — 모든 규율이 문서로만 존재 (`pstack/.cursor-plugin/plugin.json:27-28`).
  2. CI 사각 3곳: 문서 검사기 미배선, watch-pr 테스트 글롭 밖, TLC/Lean 테스트 env 없으면 skip (`.github/workflows/validate-plugins.yml:35`, `differential.test.ts:11`) — 실행하지 않고 파일로 추론.
  3. 모델 슬러그가 에이전트 frontmatter·스킬 본문에 박혀 하네스마다 번역 표가 필요 (`pstack/agents/poteto-agent.md:5`, `SKILL.md:90-92`, `pstack/docs/harness/claude-code.md:31-39`).
- **Artibot 이 배울 만한 것** (Artibot 리포를 읽기 전용 grep 함. rg 기본값이라 `.gitignore` 대상 경로는 검색 안 됨)
  1. **patch-id 판정 재확인** — 뭔가: 검수 판정을 커밋 SHA 가 아니라 변경 내용 지문에 묶는다. 왜: 체인 리베이스는 체크를 실패시키지 않고 위쪽 PR 의 SHA 를 모두 바꾼다 (`playbooks/shipping.md:7`). 채택하면: 착지 직전에 "그 판정이 지금 코드에도 유효한가"를 기계로 확인. Artibot 측: `git patch-id` 리포 전역 0건. 1차 패턴 `patch-id|patchId` 가 10파일에 걸렸으나 열어 보니 전부 `dispatch-id` 오탐.
  2. **블라인드 eval 플레이북** — 뭔가: 스킬·프롬프트 변경 효과를 잴 때 후보 에이전트가 평가 중임을 모르게 한다(경로·파일·프롬프트에 eval/judge/score 등 금지). 왜: 평가임을 알면 행동이 바뀐다 (`playbooks/eval.md:5-7`). 채택하면: 스킬 변경의 효과 측정이 관찰자 효과에서 자유로워짐. Artibot 측: `blind` 매치는 blindspot·"blind application" 류뿐(비테스트 12줄 표본 확인) → 동종 없음(grep 기준).
  3. **"이번 세션에 읽은 원칙만 인용"** — 뭔가: 근거로 원칙을 댈 때 그 원칙 파일을 실제로 읽었어야 한다 (`SKILL.md:15`). PickleBoxer 는 이를 "인용했지만 안 읽음" 비율로 잰다 (`scripts/principle-reads.ts:28-30`). 채택하면: 인용-미독해를 수치로 잡음. Artibot 측: 패턴 `cited.?unread|cite only .*read|read this session` 3건, 전부 무관 → 같은 문구는 없음(다른 표현으로 존재할 가능성은 배제 못 함).
- **계수 대조**: 리더 계수(파일 643, SKILL.md 63, agents 2, 테스트 20, hooks.json 0)와 내 `pstack/` 기준 계수가 모두 같다. 다만 리더 계수는 `pstack/` 하위만이라 레포 루트의 Claude Code 미러(`harness/pstack/claude-code`, 파일 630, SKILL.md 60), CI 1개, pstack 전용 스크립트 3개(`scripts/*.mjs`)는 빠져 있다. 테스트 20은 `*.test.ts` 파일 수이며 CI 글롭이 실행하는 것은 그중 17이다(추론).

### 4.2 PickleBoxer/pstack

- **한 줄 정체**: 원본 pstack 을 Claude Code 플러그인으로 재포장하고 업스트림과 계속 동기화하려는 포크. 원문은 최대한 그대로 두고 TS 모드(훅 모듈)가 실행 시점에 Cursor 어휘를 번역한다 (`.github/README.md:3-5`).
- **강점**
  1. 원문 보존 + 런타임 번역: 스폰 시 `generalPurpose`→`general-purpose`, grok 슬러그→설정 모델로 바꿈 (`hooks/register.tsx:196-198`, `hooks/translate.ts:27-40`) → 업스트림 병합 충돌 최소.
  2. 모드 코드가 39개 테스트 + CI `plugin test` 로 검증됨 (`tests/register.test.tsx`, `.github/workflows/validate.yml:20-23`).
  3. 컨텍스트 경제: 원칙만 모델 호출 허용·설명은 제목만, CI 가 회귀를 막음 (`.github/README.md:24`, `validate.yml:18`).
- **약점**
  1. 버전 지연: 0.15.15 vs 원본 0.15.51, 원본 63 중 11 결손(statechart 포함).
  2. 루트 README 가 업스트림 사본이라 없는 스킬 링크 2개가 깨짐 (`README.md:25`, `:123`).
  3. 업스트림 bun 테스트 4파일은 CI 에서 안 돎 (`validate.yml:19`). 모드가 기대는 `'claude-code'` 모듈 API(`$.store`, `ui.render` 등)의 실존 여부는 클론으로 확인할 수 없음.
- **Artibot 이 배울 만한 것**
  1. **compaction 후 재주입을 테스트로 고정** — 뭔가: 대화 압축이 일어나면 "모드 켜짐" 본문을 다음 프롬프트에 다시 싣고, 그 동작을 테스트로 묶음 (`hooks/register.tsx:185-194`, `tests/register.test.tsx:240`). 왜: 압축 뒤 규칙이 조용히 사라지는 것을 막음. 채택하면: 압축 뒤 규칙 소실을 회귀 테스트로 잡음. Artibot 측: `.artibot/guides/NEXT-SESSION.md:1095` 에 "PostCompact 훅" 언급이 보임(다른 grep 결과에 섞여 나옴). 코드와 테스트는 미확인.
  2. **원칙류 스킬은 제목만 설명 + 회귀 grep** — 뭔가: 자주 안 쓰는 스킬 설명을 짧게 해 상주 컨텍스트를 줄이고, 업스트림 병합이 되돌리면 CI 가 실패 (`validate.yml:18`). 채택하면: 스킬 수가 늘어도 상주 비용이 늘지 않음. Artibot 측 미확인.
  3. (멀티 하네스 번역 계층은 Artibot 메모리상 "멀티하네스 영구 REJECT" 정책과 충돌하므로 후보에서 뺌 — 메모리 기록 기준, 현행 정책 재확인은 미확인.)
- **계수 대조**: 파일 175 / SKILL.md 52 / agents 2 / hooks.json 1 / 테스트 5 / 워크플로 1 은 같다. "훅 스크립트 3"은 내 계수로 4다: `hooks/` 에 `.ts` 3개(catalog, poteto, translate) + 진입 모듈 `register.tsx` 1개. 리더가 `*.ts` 만 센 것으로 보인다(추론).

### 4.3 ahmedbenaw/pstack

- **한 줄 정체**: 원본 0.15.2 를 Claude Code·Codex·Cowork 와 ChatGPT(원격 MCP)로 옮기고, Cursor 의존 문구를 호스트 중립으로 다시 쓴 "네이티브화" 포크. 1.0.0 부터 자체 버전 라인 (`README.md:48-52`).
- **강점**
  1. 4개 호스트 배포와 호스트별 설치 상태를 "어떻게 확인했는지" 열과 함께 기록 (`docs/nativization-map.md:38-43,60-63`).
  2. CI 10스텝이 포트 코드와 업스트림 CLI 를 모두 검사하고, 번들 크기 상한을 생성기 안에 둠 (`.github/workflows/ci.yml:18-68`, `mcp-server/scripts/bundle-skills.mjs:81-84`).
  3. 실제로 겪은 실패를 날짜와 함께 규칙에 박은 hookify (`hookify/hookify.verify-plugin-cache-actually-moved.local.md:27-33`).
- **약점**
  1. 번역 잔존: `generalPurpose` 6파일, grok 슬러그 15파일, `environment:"cloud"` (`skills/swarm/SKILL.md:29`, `skills/interrogate/SKILL.md:45`, `skills/setup-pstack/SKILL.md:39-41`). 대응 지도에는 이 행이 없어 "Inventory is complete" (`docs/nativization-map.md:6-8`) 와 어긋남.
  2. 타이핑 전용 플래그를 50/50 제거 → 47개 스킬 설명이 모두 모델에 노출(상주 컨텍스트 증가는 추론). 원본의 "명시 호출 전용" 설계를 바꿈.
  3. 플러그인이 등록하는 훅 0, hookify 는 복사해야 켜지는 경고 템플릿 (`hookify/README.md:12-31`). 기준 버전 0.15.2 로 13개 결손.
- **Artibot 이 배울 만한 것**
  1. **생성기 안의 크기 상한** — 뭔가: 번들을 만들 때 2MB 를 넘으면 실패 (`bundle-skills.mjs:81-84`). 왜: 의존성 폴더 하나가 631KB→8.7MB 로 키운 사건이 있었음 (`ci.yml:42-45` 주석). 채택하면: 생성물 부풀림을 생성 시점에 잡음. Artibot 측 미확인.
  2. **"소스 상태 ≠ 설치 상태" 표** — 뭔가: 호스트마다 실제 설치본(캐시 디렉터리 등)을 읽어 상태를 적고, 무엇을 읽었는지 같이 적음 (`docs/nativization-map.md:38-43,60-63`). 채택하면: 릴리스 뒤 "설치본에 반영됐나"를 문서화된 절차로 확인. Artibot 측: 메모리에 `cache/<ver>/.in_use/<pid>` 로 설치본을 판별한 기록이 있음(메모리 기준, 코드·문서 미확인).
  3. **경고 규칙 본문에 사건 날짜·경위 기재** — Artibot 의 always-on 규칙 문서(`~/.claude/rules/artibot/verification-discipline.md`)가 이미 같은 형식을 씀 → 문서 층에선 이미 있음. 훅 코드 층은 미확인.
- **계수 대조**: 파일 188 / SKILL.md 50 / agents 2 / 테스트 5 / 워크플로 1 / `mcp-server/`·`hookify/` 존재 — 모두 같다.

### 4.4 stealth-factory/grok-bot-skills

- **한 줄 정체**: Grok Bot(여러 봇이 한 리눅스 머신을 공유하는 환경)에서 봇 명단·메시징·웹훅·커스텀 UI 를 다루는 스킬 2개. pstack 포팅이 아니다(§5.3).
- **강점**: (1) 플랫폼 메커니즘을 정리함(slug vs id, host vs other, 그룹 채널) `skills/grok-bot-platform/SKILL.md:20,77-97`. (2) 비신뢰 입력·키 처리 규칙 명시 `:52,91,116-118`. (3) 출처와 경계를 명시함("pstack Make Bot UI 의 복사본이 아니다") `README.md:27,31-38`.
- **약점**: (1) 스킬 2개 외에 코드·테스트·CI 0. (2) `name:` 이 slug 가 아닌 표시명 `skills/grok-bot-ui/SKILL.md:2` — ahmedbenaw 가 1.0.1 에서 고친 것과 같은 종류의 결함(`docs/nativization-map.md:30-31`). `npx skills` 와의 호환은 미확인. (3) 특정 머신 경로(`/home/box/...`)에 고정 `skills/grok-bot-platform/SKILL.md:24-26`.
- **Artibot 이 배울 만한 것**: 설명에 "쓰지 말아야 할 때"(부정 트리거)를 같이 적는 형식 (`skills/grok-bot-ui/SKILL.md:3-7`). Artibot 측 미확인.
- **계수 대조**: 파일 4 / SKILL.md 2 — 같다. 스타 수(전 레포)는 웹을 조회하지 않아 미확인.

## 5. 포팅 충실도

### 5.1 스킬 이름 기준 (분모 = 원본 SKILL.md 63 = `pstack/skills/` 60 + `pstack/automations/benny/skills/` 3)

| 포트 | 그대로 있음(이름 일치) | 그중 바이트 동일 | 그중 내용 변경 | 빠짐 | 이름 바뀜 | 포트가 새로 더함 |
|---|---|---|---|---|---|---|
| PickleBoxer | **52 / 63** (82.5%) | 3 (bro, maintain-verification-skill, tdd) | 49 | **11** | 0 | 0 |
| ahmedbenaw | **50 / 63** (79.4%) | 0 | 50 | **13** | 0 (스킬 단위). 참조 파일 1건 개명: `bugbot-triage.md`→`review-triage.md` | 0 |
| grok-bot-skills | **0 / 63** | — | — | 63 | — | 2 (grok-bot-platform, grok-bot-ui) |

비교 방법: `ls` 목록을 `comm` 으로 대조, 내용은 `diff -r --strip-trailing-cr` 로 디렉터리 단위 비교(측정 21:40 전후).

**빠진 스킬 이름**

| 포트 | 빠진 스킬 | 빠진 이유 |
|---|---|---|
| PickleBoxer (11) | make-bot-ui, setup-pstack | **의도적 제외** — "Grok Bot only", "Cursor rules 를 씀; 옵션으로 대체" `.github/README.md:75` |
| | create-formal-verification-skill, in-your-own-words, ketchup, ketchup-video, maintain-formal-verification-skill, no-prose, reframe, sharpen, statechart (9) | **버전 지연(추론)** — PickleBoxer 루트 README 는 0.15.15 시점의 업스트림 README 사본인데, 그 스킬 표에 이 9개가 없음(`diff` 로 원본 README 에만 in-your-own-words·sharpen·reframe·ketchup·ketchup-video 행이 있음을 확인). 원본에서 0.15.15 이후에 추가된 것으로 보임 |
| ahmedbenaw (13) | 위 9개 + benchmark-checklist, correct, poteto-help, principle-explain-the-number (4) | **버전 지연(추론)** — 포트 스스로 "47 skills … match upstream `cursor/plugins@0.15.2` exactly — nothing was dropped" (`docs/nativization-map.md:6-8`). 4개는 PickleBoxer(0.15.15)에는 있으므로 0.15.2→0.15.15 사이 추가로 보임 |

**내용 변경의 성격** (바이트 차이가 대부분 버전 지연과 섞여 있어 줄 수 자체는 의미가 약함)

| 포트 | 의도적 변경 | 근거 |
|---|---|---|
| PickleBoxer | 원칙 24개만: `description` 을 제목으로 바꾸고 `disable-model-invocation` 제거(24/24 실측). 나머지 원문은 그대로 두고 실행 시점에 번역 | `.github/README.md:5`; 예 `skills/principle-experience-first/SKILL.md:3` = "Experience First" |
| ahmedbenaw | 전 SKILL.md frontmatter 를 `name`·`description` 만 남기고 정리(플래그 0/50), `AskQuestion`→`AskUserQuestion`(잔존 0), `.cursor/`→`.claude/` 경로, 모델 설정 `~/.pstack/models.md`, `cursor-team-kit` 의존 대체, Graphite→gh, Bugbot→범용 자동리뷰 | `README.md:11-27`, `docs/nativization-map.md` 14행 |

**스킬 밖 차이**: 두 포트 모두 원본에 없는 `playbooks/orchestrate.md`, `scripts/orch/`, `scripts/check-plan.mjs` 를 갖고 있으나, 두 포트에 공통이므로 포트가 더한 것이 아니라 **원본에서 나중에 빠진 것**으로 보인다(추론; 원본 레포 루트에 별도 `orchestrate/` 플러그인이 있음). 플레이북 수: 원본 22, 두 포트 23.

### 5.2 옮긴 하네스와 더한 장치

| 포트 | 대상 하네스 | 원본에 없던 장치 |
|---|---|---|
| PickleBoxer | **Claude Code**(주). `.cursor-plugin` 유지로 Cursor 도 가능, `npx skills` 로 스킬만 설치 가능 | 훅 모듈 1(9종 이벤트·12 핸들러 `hooks/register.tsx`), 등록 커맨드 2(`/poteto`, `/pstack` 패널), plugin 옵션 4(모델 3 + 기본 모드), 테스트 1파일 39건, CI 1(3검사), `scripts/sync-upstream.sh`(subtree 동기화), `scripts/principle-reads.ts`(헤드리스 eval), `types/index.d.ts`, `+claude.<n>` 버전 규칙. MCP·hookify 없음 |
| ahmedbenaw | **Claude Code, Codex, ChatGPT(원격 MCP 커넥터), Cowork** (`docs/nativization-map.md:38-43`; 매니페스트 `.claude-plugin/`, `.codex-plugin/`, `.agents/plugins/marketplace.json`) | MCP 서버(Cloudflare Workers, 읽기 전용 3도구, 번들러+상한, 테스트 10건), hookify 경고 템플릿 4, CI 1(10스텝), eslint/prettier, 네이티브화 지도, CONTRIBUTING, 자체 버전 라인 1.x |

### 5.3 grok-bot-skills 는 pstack 포팅인가 — **아니다**

- 원본 63개 스킬 중 이름이 일치하는 것 0개. 스킬 2개 모두 새로 쓴 것.
- 레포 스스로 "`grok-bot-ui` is **not** a copy of pstack `/Make Bot UI`. It reuses that contract" 라고 밝히고(`README.md:27`), pstack 은 출처 표기 대상으로만 등장(`README.md:31-36`).
- 실제 겹치는 부분은 원본 `make-bot-ui` 의 계약 몇 가지뿐: 키를 채팅이 아니라 secret-request 로 받기(원본 `pstack/skills/make-bot-ui/SKILL.md:41` ↔ `skills/grok-bot-platform/SKILL.md:116`), Tailscale 용 `0.0.0.0` 바인드·기존 노드 재사용(원본 `:57,77` ↔ `:147`).
- 분류: **pstack 의 스킬 1개(make-bot-ui)에서 계약을 빌린 Grok Bot 전용 동반 스킬 묶음**. 사용자가 준 묶음 이름 "pstack 원본 및 포팅"은 이 레포에는 맞지 않는다.

## 6. 관측치 정합성 점검

| 관측 A | 관측 B | 함께 성립하나 |
|---|---|---|
| ahmedbenaw(2026-09-16): "업스트림은 0.15.2 이후 pstack 을 건드리지 않았다" (`docs/nativization-map.md:65`) | PickleBoxer(2026-10-08)는 0.15.15, 원본(2026-12-06)은 0.15.51 | 성립 가능 — 9/16~10/8 사이 업스트림이 움직였으면 됨. 얕은 클론이라 업스트림 이력은 미확인 |
| ahmedbenaw "Inventory is complete" (`docs/nativization-map.md:6-8`) | 같은 레포에 `generalPurpose` 6파일·grok 슬러그 15파일·`environment:"cloud"` 잔존 | **모순** — 지도가 세는 "Cursor 결합 참조"에 서브에이전트 필드·모델 슬러그가 빠져 있음. hookify README(`:41`)는 슬러그 무효를 알고 있으므로 지도만 갱신이 안 된 것으로 보임(추론) |
| 원본 CI 가 statechart 테스트를 돌림 (`validate-plugins.yml:35`) | 같은 테스트 7파일이 `TLA2TOOLS`/`LEAN_SYSROOT` 없으면 skip, 워크플로엔 둘 다 없음 | 성립 — 단 "CI 그린"이 TLC/Lean 경로를 증명하지 않는다는 뜻(추론, 실행 안 함) |
| PickleBoxer README "twenty-three playbooks" | 원본 README "twenty-two playbooks" | 성립 — orchestrate 가 원본에서 빠진 것과 일치 |
| 리더 계수(PickleBoxer 훅 스크립트 3) | 내 계수 4 | 단위 차이(`*.ts` vs `*.ts`+`*.tsx`)로 설명됨(추론) |

## 미확인

- 스타 수 4건(웹 미조회).
- 업스트림 이력: 원본이 Claude Code 생성 트리를 언제부터 배포했는지, 9개·4개 결손 스킬이 정확히 어느 버전에 추가됐는지, orchestrate/orch/check-plan 이 언제 빠졌는지(전부 얕은 클론이라 확인 불가, 위 서술은 추론).
- PickleBoxer 모드가 쓰는 `'claude-code'` 모듈 API·`claude plugin test` 명령의 실존 여부(호스트 쪽, 클론 밖).
- 테스트·CI 의 실제 통과 여부(아무것도 실행하지 않음). statechart 테스트 수 244 는 `test(`/`it(` 문자열 grep 근삿값.
- ahmedbenaw 의 Cowork 1.2.0 배포 상태(포트 스스로 unknown 표기), MCP 서버 실제 배포 여부.
- grok-bot-skills 의 표시명 `name:` 이 `npx skills` 에서 문제가 되는지.
- Artibot 측: 2.2·2.3·2.4 의 학습 후보는 "Artibot 측 미확인"으로 적은 것 그대로. 확인한 3건(patch-id·blind eval·읽은 원칙만 인용)도 rg 기본값(`.gitignore` 적용) 범위이며, 같은 뜻의 다른 표현은 못 잡았을 수 있음.
- F28 은 한·중·일 문자만 스캔했고 기타 언어는 미스캔.
