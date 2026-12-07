# NEXT-SESSION — 크로스머신 핸드오프 (2026-12-08 KST 갱신, **v4.72.1** — 패치 릴리스, 새 기능 없음: 수정 4건(SessionStart 자동 pull 이 UU 를 남기면 경고하고 브랜치 단계를 건너뜀 `96020146` · 트립 만료 뒤 꺼진 마스터 스위치를 배너가 알림 `70ed1b46` · 리뷰 게이트가 테스트 짝을 import 로도 인정 `793aabe1`+`cc90aa66` · artibot-cowork 에이전트 12개 strict 전환 `05f34080`) + 문서 1 커밋(`6f939843` 9개 레포 비교 보고서) + 릴리스 커밋 · 교차검수·최종 검수 APPROVE(2026-12-07 `/team`) · **다음 P0 = 설치본 갱신 후 라이브 확인 2건**: cowork 에이전트 스폰에서 도구 목록이 잡히는지, 리뷰 게이트 "Code without tests" 오탐이 사라졌는지 · 미확인: Claude Cowork 데스크톱 호스트의 프론트매터 파서(CLI 2.1.330 바이너리 판독만 있음), cowork 플러그인 자체 버전(3.1.0)은 올리지 않음)

> 이전 헤더(2026-11-23, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-23 KST 갱신, **v4.72.0** — 새 커맨드 `/orca`(Orca 기판 `/split`, 명령 81 → 82) · v4.71.17 위 11 기능 커밋 + 릴리스 커밋 · 독립 교차검수 3인 APPROVE · 실 런(변형) 통과 · 태그 `v4.72.0` = `989daa15`(origin/master 와 동일) · GitHub Release 공개 · release.yml 3잡 success(`Counted test cases: 29377` → 봇 커밋 0) · 이 PC 설치 4.72.0(레지스트리 sha `989daa15` · 캐시 2,198 파일 바이트 대조 상이 0·누락 0 · 전역 복사본 909 파일 상이 0·누락 0 — **재시작 전이라 로드 미확인**) · 이 설치로 `~/.claude/rules/artibot/` 의 손대지 않은 규칙 2개(`clean-state` · `test-patterns`)에 `paths:` 범위가 붙었고 오너가 고친 규칙 4개는 `.artibot-new` 로 옆에 남았다(합칠지는 오너 몫) · 로컬 `feat/orca-command` 는 리베이스 전 사본(9커밋은 master 에 새 SHA 로 있음) · 설계·보고서는 gitignore 경로 `.artibot/split/orca-command/DESIGN.md`(§10 P0 결과 · §11.6b 구현 편차)와 `reports/AUTOPILOT/ap-20261119-045204-wc7yxq.md` · 후속·한계는 `plugins/artibot/CHANGELOG.md` [4.72.0] 의 「알려진 한계」 절)

> 이전 헤더(2026-11-22, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-22 20시대 KST 갱신, **v4.71.17** — v4.71.16 이후 14 커밋(11-21 검수 잔여 28건 · 8.3 경로 10 커밋 + 11-22 `/team` 4레인 4 커밋: kill-switch fail-closed·트립 효과 보장·배너 사실화 · 플러그인 캐시 루트 runtime/ 제거 · 쓰기 실패 정직화 · preflight L1~L4) + 릴리스 커밋 · 이 헤더는 릴리스 전에 썼다 — 태그 · master 착지 · 설치 결과는 미반영 · 오너 손 항목·백로그는 `plugins/artibot/CHANGELOG.md` [4.71.17] 의 「업데이트 후 정리」·「백로그」 절)

> 이전 헤더(2026-11-08 03시대, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-08 03시대 KST 갱신, **v4.71.16 착지·태그·GitHub Release·설치 완료**(재시작 전, 로드 미확인) · 그 뒤 미릴리스 수정 3건([Unreleased]: WIP 경보 범위 · `writeHandoff` 의 Date · 로컬 cpSync 크래시) · 오너 손 항목은 아래 「2026-11-08 v4.71.16 이후」 절의 표가 최신)

> 이전 헤더(2026-11-08 03시대, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-08 03시대 KST 갱신, **v4.71.16** — v4.71.15 이후 2 커밋(`1d3ed827` 배선 감사 도구 삭제 + 마무리 기록 · `51bed492` 루트 문서 하한 109 → 124) + 릴리스 커밋 · 이 헤더는 릴리스 전에 썼다 — 태그 · master 착지 · 설치 결과는 미반영 · 남은 오너 손 4건은 아래 「2026-11-08 마무리」 절, 원격 브랜치 삭제 목록에 `ci/release-v4.71.16` 이 더해진다)

> 이전 헤더(2026-11-08 01시대, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-08 01시대 KST 갱신, **v4.71.15 착지·설치·로드 확인** — 태그 `v4.71.15` = `4f63ccc5`(원격 동일) · 이 PC 설치본 4.71.15 가 이 세션에 로드됨(실측) · 07 §B 오너 결정 8건 확정 · 배선 감사 도구 삭제(미릴리스, [Unreleased]) · 남은 것은 오너 손 4건 — 아래 「2026-11-08 마무리」 절)

> 이전 헤더(2026-11-08, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-11-08 KST 갱신, **v4.71.15** — v4.71.14 이후 3 커밋(보안 1 · 문서 2) + 릴리스 커밋: 보안 가드 2개 `onFailure: "block"` · 07 §A 다섯 항목 실측 · 이 헤더는 릴리스 전에 썼다 — 태그 · master 착지 · 설치 결과는 미반영. 헤더가 v4.71.11 에서 멈춰 있던 v4.71.12~14 는 아래 절에)

> 이전 헤더(2026-10-20, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-20 KST 갱신, **v4.71.11** — v4.71.10 이후 9 커밋(내용 6 · 문서 3) + 릴리스 커밋: 훅 쓰기 8곳의 `ARTIBOT_STATE_DIR` 리졸버 이전 · 읽기 추적 임시파일 정리 · `/rea` 증거 view-request 헬퍼 · master = 태그 대상 `f33430eb` · 이 PC 설치 4.71.11(재시작 전, 로드 미확인))

> 이전 헤더(2026-10-19, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-19 KST 갱신, **v4.71.10** — v4.71.9 이후 15 커밋(내용 13 · 문서 2) + 릴리스 커밋: `/rea`(명령 80 → 81) · SH-11 사용자 스위치 · lease-tick store-only · 테스트 게이트 3종 allowlist · master = 태그 대상 `c7ba5138` · 이 PC 설치 4.71.10(재시작 전, 로드 미확인))

> 이전 헤더(2026-10-19, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-19 KST 갱신, **v4.71.9** — v4.71.8 이후 8 커밋(내용 3) + 릴리스 커밋: 2026-10-14 컴팩트 정리(doctor Check 10 옛 충돌 분리 · `workflow-status` 비배열 거부 · `team-idle-handler` 정리 · `/task clear`) · master = 태그 `2e14407b` · 이 PC 설치 4.71.9(재시작 전, 로드 미확인) · 태그 뒤 master 에 v5 4줄기(`ead76030`)와 `/rea` 가 착지, 다음 릴리스에 실린다)

> 이전 헤더(2026-10-13, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-13 KST 갱신, **v4.71.8** — v4.71.7 이후 11 커밋(내용 8) + 릴리스 커밋: 공유 상태 파일 fail-closed · 재개 팀원 이중 bind 차단 · SubagentStop 서빙 모델 · Task 도구 disabled 내성 · /team 예산표·{sid} · 카탈로그 thinkingNote · master = 태그 `4f91e0c7` · 이 PC 설치 4.71.8, 2026-10-14 재시작 후 로드 확인)

> 이전 헤더(2026-10-12, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-12 KST 갱신, **v4.71.7** — v4.71.6 이후 13 커밋(내용 11) + 릴리스 커밋: Sonnet 5.5 cache read 0.10 · haiku 티어 = Haiku 5.5 · route-scorer cost 바닥 · SessionEnd 병합 · YAML 꼬리 주석 · test-status 정화 · 명령 문서 정정 · master = 태그 `3d0a4c0a` · 이 PC 설치 4.71.7(재시작 전, 로드 미확인))

> 이전 헤더(2026-10-06, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-06 KST 갱신, **v4.71.6** — v4.71.5(태그 `9d347d09`) 이후 8 커밋 + 릴리스 커밋: `/save` Lint 칸 `미측정` · Stop 게이트의 비정상 종료 판독 · SessionStart 경고 · 상태 파일 `agents` 맵 정리 · SendMessage 표기 현행화 · 이 헤더는 릴리스 전에 썼다 — 태그 · master 착지 결과는 미반영)

> 이전 헤더(2026-10-06, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-10-06 KST 갱신, master = `0c67ad59` = **v4.71.5**(태그 `9d347d09`) + 배지 동기화 자동 착지 · v4.71.2~v4.71.5 릴리스 4회 · 배지 착지 대기 루프 보강과 첫 자동 착지 성공 · runtime eval 2분 대기 수정(CI 확인) · 외부 재검수 패키지 수정 단위 A·B 는 브랜치 `fix/verify-completion-contract` 에 구현, master 착지 대기)

> 이전 헤더(2026-09-28, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-09-28 KST 갱신, master = `0dddb6ac` = **v4.67.0** · Wave 18~23 착지 · 모델 정책 = opus 단일 티어 + fable 휴면 · `/model-routing` 신설 · v5.0 진행률 52/100)

> 이전 헤더(2026-09-15, 원문 보존 — H1 표식 `# ` 만 뺌): NEXT-SESSION — 크로스머신 핸드오프 (2026-09-15 KST 갱신, AsusHeechangLee 머신, master = 9165196f = v4.62.0 + Wave 10 13/13 + **Wave 11 9/9 착지** · 호스트 재시작 완료(09-15 09:06, `session.ended` 라이브 시작) · 정리: 빈 dir 4 + 브랜치 6 + unlocked worktree 2 완료, locked worktree 8 + 브랜치 8 은 창 종료 뒤 `--teardown` 순서로 · Wave 11 오너 결정 4건 확정(DESIGN 부록 0-2 후속(4)) · 4.63.0 체크리스트 충족 3/6 · Wave 12 정찰 8건)

> 다른 머신에서는 `git pull` → 설치본 확인 → **이 파일을 직접 Read** 하고 시작한다. 로컬 전용(`.artibot/HANDOFF.md`·`.artibot/split/`·`runtime/split/`·`.artibot/runtime/`)은 이 머신에만 있다. 아래 수치는 각 절의 세션 리더 실측이다.

## 2026-11-08 v4.71.16 이후 (리더 실측 — 세션 `2df2db09`, `/team` 팀원 5명: investigator · tdd-guide ×2 · code-reviewer · 리더)

- **v4.71.16 릴리스 결과**: master = 태그 `v4.71.16` = `dcb6b1b9`(pre-push landing-flow: 필수 컨텍스트 4 + 체크 런 7 그린). Release 런 `42399575876` — Validate · **GitHub Release 게시(18:11Z)** · README 배지 동기화 모두 success(배지는 릴리스 커밋이 이미 맞춰 착지 커밋 없음). 설치: 마켓 사본 ff `4f63ccc` → `dcb6b1b` → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot`(4.71.15 → 4.71.16) → `install.sh files` 를 **마켓 사본에서** 실행(팀원이 리포 트리를 편집 중이라). `installed_plugins.json` 4.71.16 · `dcb6b1b9`. **재시작 전 — 로드 미확인**(확인법: 캐시 `4.71.16/.in_use/<claude.exe PID>`). 설치기가 오너가 고친 `~/.claude/rules/artibot/verification-discipline.md` 를 지키고 새 판을 옆에 `verification-discipline.md.artibot-new` 로 두었다.
- **미릴리스 수정 3건**(CHANGELOG [Unreleased]) — 조사관이 원인 판정, tdd-guide 2명이 RED→GREEN, code-reviewer APPROVE(제안 5건 중 4건 반영, 1건은 문서화된 트레이드오프), 리더 재측정 19파일 645/645:
  - WIP 경보가 이미 푸시된 이력 51건을 세던 거짓 경보 → 미푸시 WIP 만(`--not --remotes`). 이 리포 값 0.
  - `writeHandoff` 가 Date 를 받으면 `TypeError` → `lib/handoff/clock.js#asClock` 공유, 잘못된 Date 는 벽시계로 폴백. `/save` 실제 쓰기 1회로 확인(03:20 아카이브 `2026-11-08-0320`).
  - 로컬 vitest 세그폴트 = **Node 22.19.0 native `fs.cpSync` 재귀 복사가 win32 비ASCII 원본 경로에서 0xC0000005**(한글 경로 버그 3번째 클래스). 두 테스트에 `filter: () => true` → 로컬 71/71. 운영 코드의 `fs/promises#cp` 는 안전(프로브).
- **오너 손이 필요한 것 (최신 — 아래 「마무리」 절의 표를 대체)**: 에이전트 시도는 각 1회, 막히면 우회하지 않았다.

  | # | 할 일 | 막힌 이유 | 명령 |
  |---|---|---|---|
  | 1 | 원격 브랜치 7개 삭제(전부 master 에 내용 있음 — 근거는 아래 절 표) | 분류기 `[Git Destructive]` (2회) | `git push origin --delete chore/sync-readme-badges-v4.50.0 ci/split-wave19-b16-20260923 ci/onfailure-block-20261107 ci/release-v4.71.15 ci/wrapup-20261108 ci/release-v4.71.16 ci/fixes-20261108` 뒤 `git fetch --prune` |
  | 2 | `git stash clear` (11건 = archive ref 11개 1:1) | Artibot bash 가드 | 그대로 |
  | 3 | `C:\c` 삭제 | Artibot PowerShell 가드(`Remove-Item -Recurse -Force`) | `Remove-Item -Recurse -Force C:\c` |
  | 4 | `%TEMP%` 의 `artibot-auto-*` · `artibot-activation-*` 샌드박스 90개(일부가 실제 리포 `lib/`·`commands/`·`skills/`·`agents/` 로 가는 junction 보유) | 분류기 `[Shared Scratch Sweep]` | **`Remove-Item -Recurse` 금지**(junction 을 따라갈 위험). 링크를 먼저 끊는 아래 스크립트 — 에이전트가 실행해 보지 못한 미검증 스크립트이니 리포에서 `git status --porcelain` 을 전후로 확인 |
  | 5 | `verification-discipline.md.artibot-new` 병합 여부 | 오너 소유 규칙 | 두 파일 diff 후 결정 |
  | 6 | 재시작 → 4.71.16 로드 확인 → 스킬 목록 설명 잘림 재관측 | 재시작 필요 | 평면 커맨드 79개는 **이동 완료**(`~/.claude/commands.bak-20261108`, `hey.md` 만 남김) — 08 §4 |

  ```js
  // clean-sandboxes.mjs — node clean-sandboxes.mjs (미검증: 실행 전후 리포 git status 확인)
  import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
  const re = /^artibot-(auto-(absent|nomod|off|on)|activation-(partial|wiring|bare))-/;
  const cut = (dir) => { for (const e of fs.readdirSync(dir)) { const p = path.join(dir, e); const st = fs.lstatSync(p);
    if (st.isSymbolicLink()) { try { fs.unlinkSync(p); } catch { fs.rmdirSync(p); } } else if (st.isDirectory()) cut(p); } };
  let n = 0;
  for (const name of fs.readdirSync(os.tmpdir())) { if (!re.test(name)) continue;
    const d = path.join(os.tmpdir(), name); cut(d); fs.rmSync(d, { recursive: true, force: true }); n++; }
  console.log('removed', n);
  ```

## 2026-11-08 마무리 (v4.71.15 착지 뒤, 리더 실측 — 세션 `2df2db09`, 호스트 2.1.319)

- **릴리스 결과(아래 절 헤더가 "미반영"이라 적은 것)**: 태그 `v4.71.15` → `4f63ccc5`(`git ls-remote --tags origin v4.71.15` 동일). 원격 런 3종 success — Release `42387544304`(Validate · Create GitHub Release · Sync README badges) · CI `42387514964` · Plugin Validation `42387515063`(`gh run list`). `installed_plugins.json` = 4.71.15 · `gitCommitSha 4f63ccc5`.
- **로드 실측**: 캐시 `4.71.15/.in_use/5300` 이 있고 PID 5300 = 이 세션의 `claude.exe`(시작 00:57:30 KST, 설치 00:41 뒤). 캐시 `hooks.json` sha256 = 리포 HEAD, `onFailure: "block"` 2곳(`pre-write.js` · `pre-bash.js`). **함정**: `4.71.14/` 캐시(`.orphaned_at` 표식)의 `hooks.json` 도 `onFailure` 2곳인데 태그 `70b63650` 의 파일은 0곳이다 — 11-07 23:54 에 덮어써졌다. 캐시 디렉터리 이름만으로 내용을 판정하지 않는다(나머지 차이는 CRLF 뿐, `diff <(tr -d '\r' …)` 0줄).
- **07 §B 오너 결정 8건**: #1·#2·#3·#5 기본값 유지 · #4 **API 0 시운전까지만** — 같은 날 실행 **PASS**(격리 projects 디렉터리 + 원장 없음 → 영수증 1 · $0.00988 · `price_status verified`) · #6 **분류 제안서만** → [08_DMI_PROPOSAL.md](v5-design/practicality-improvement-20261023/08_DMI_PROPOSAL.md) · #7 현행 유지 · #8 **폐기**(스크립트 458줄 + 테스트 16건 삭제, README `20 → 19 CI scripts`, CHANGELOG [Unreleased]). 표와 근거는 [07 §B · §E](v5-design/practicality-improvement-20261023/07_PC_HANDOFF.md).
- **새 발견(08 §3)**: `~/.claude/commands/` 에 평면 사본 80파일 — Artibot 79(2026-09-09, **39개가 리포와 내용이 다름**) + 오너 소유 `hey.md`(Averify). 그래서 이 세션의 스킬 목록에 Artibot 커맨드가 접두 없는 낡은 사본과 `artibot:` 사본으로 두 번 실리고, 목록 뒤쪽 Artibot 스킬 101개 중 99개가 설명 없이 이름만 실렸다(이 세션 컨텍스트 수동 계수). 원인이 호스트 목록 예산 초과라는 것은 추론.
- **오너 손이 필요한 것 (갱신 — 전부 확인 끝, 명령만 남음)**:

  | # | 할 일 | 안전 근거(실측) | 명령 |
  |---|---|---|---|
  | 1 | 원격 브랜치 5개 삭제 | `chore/sync-readme-badges-v4.50.0`: `git cherry` `-` = 같은 패치가 `0f383b63`(#110)으로 master 에 있음(merge-tree 충돌은 그 줄이 뒤에 바뀐 탓) · `ci/split-wave19-b16-20260923`: master 와 merge-tree 결과 = master 트리(no-op) · `ci/onfailure-block-20261107` · `ci/release-v4.71.15` · `ci/wrapup-20261108`: master 조상 | `git push origin --delete chore/sync-readme-badges-v4.50.0 ci/split-wave19-b16-20260923 ci/onfailure-block-20261107 ci/release-v4.71.15 ci/wrapup-20261108` 뒤 `git fetch --prune` |
  | 2 | `git stash clear` | 11건 전부 `refs/stash-archive/2026-11-07/` 의 11개 ref 와 SHA 1:1 일치 | `git stash clear` |
  | 3 | `C:\c` 삭제 | 41 MB · 2,450 파일 · 안은 `Users\nowhe\AppData\Local\Temp\claude\C--Users-nowhe-OneDrive-------AI-artibot\<세션 id>\` — 옛 세션 스크래치(세션 `12a11836` · `92b67ac9`). 경로 변환 잔재로 보임(추론) | `Remove-Item -Recurse -Force C:\c` |
  | 4 | 평면 커맨드 사본 79개 이동(`hey.md` 는 남김) | 08 §3 — 되돌리기 1줄 | 08 §3 의 PowerShell 4줄 → 재시작 → 목록에서 설명 잘림이 줄었는지 확인 |

  로컬 브랜치 `backup/session1-master` 는 원본 보존용이라 그대로 둔다(지우려면 오너 결정).
- **`/save` 의 "WIP 51 (oldest 327611m)"**: 출처 미확인. 미푸시 0 이라 squash 할 것이 없다 — 쫓지 않았다.

## v4.71.15 (2026-11-07 23:20 ~ 11-08 KST, 리더 실측 — 재시작 뒤 세션, 호스트 2.1.319)

- **아래 절 「다음 세션 첫 일」의 처리**:
  - (1) PowerShell 가드의 호스트 발화 — **실측 PASS**. PowerShell 툴로 `Get-Help Format-Volume …`(막혀도 안 막혀도 무해한 프로브)를 보내자 `PreToolUse:PowerShell hook error: DANGEROUS COMMAND DETECTED: "Format-Volume (PowerShell)"` 로 막혔고, `$PSVersionTable.PSVersion` 은 통과했다(5.1.26100.9711).
  - (2) `onFailure: "block"` — 오너가 호스트를 2.1.291 → **2.1.319** 로 올려 선행 조건이 풀렸다. **대상은 `pre-bash.js` · `pre-write.js` 두 개로 바로잡았다**: 이 절이 적었던 `bash-risk-guard` 는 헤더가 정한 fail-open 보조 층이고, `pre-write-guard` 는 보안이 아니라 Write-Before-Read 가드다. Write|Edit 의 보안 가드(민감 파일·비밀값)는 `pre-write.js` 다. 근거·게이트·라이브 프로브는 CHANGELOG [4.71.15]. 착지 `9719cebf`, 오너 결정으로 v4.71.15 릴리스·설치. **라이브 실측(2.1.319, `--plugin-dir` 사본)**: import 실패 훅 + `block` → 막힘 · 같은 훅 + 키 없음 → 명령 실행됨(이전의 구멍) · 9초 훅 + `block` → timed out 막힘.
  - (3) 07 §A — 다섯 항목 모두 한 번씩 실행: §A-1 · §A-2(census 3종) · §A-4(Windows 3파일 46/46) 는 비용 0, §A-3 · §A-5 는 오너 승인(상한 약 $0.6) 뒤 $0.5344. D-01 호스트 통합 PASS, D-03 은 행 귀속 미확인, Write 1회 훅 벽시계 ≈ 414 ms(병렬, n=1). 결과 `v5-design/practicality-improvement-20261023/05_REVISED_DESIGN.md` §8.2, 증거 `v5-design/evidence/pc-handoff-host-probe-20261108.md`.
  - **프로브 비용 함정**: `--max-budget-usd` 는 턴이 끝난 뒤 검사된다. 기본 모델(Opus)의 첫 턴이 캐시 쓰기 58,793 토큰으로 $0.48 이라 상한 $0.2 를 1턴 만에 넘었다. 훅 프로브는 `--model claude-haiku-5-5`(실행당 약 $0.01)로.
- **오너 손이 필요한 것 (갱신)**: `C:\c`(41 MB, 안에 `Users\` 하나 — 폴더 수정 시각 2026-09-05 02:22) 삭제 · `git stash clear`(11건, `refs/stash-archive/2026-11-07/` 보존) — 둘 다 그대로. 여기에 **원격 브랜치 2개 삭제**가 더해졌다 — 자동 모드 분류기가 `git push origin --delete` 를 `[Git Destructive]` 로 거부했다. 내용은 둘 다 master 에 있다: `chore/sync-readme-badges-v4.50.0` = `b15850efbeb4c764fa72123f2f1fc341a470e79b`(`git cherry` 가 `-` = 같은 패치가 master 에 있음), `ci/split-wave19-b16-20260923` = `bf029aedcd78fd35b7a95bec8e410fd9e3d0d55e`(머지 커밋, 두 부모 `89f1cfec` · `cec3e6b3` 모두 master 조상). 명령: `git push origin --delete chore/sync-readme-badges-v4.50.0 ci/split-wave19-b16-20260923`. 이번 착지에 쓴 `ci/onfailure-block-20261107`(= master 에 ff 된 `3cae1ca8`)과 릴리스용 `ci/release-v4.71.15` 도 같은 이유로 지우지 못하고 남는다(RELEASE.md 5단계의 마지막 줄).
- **미추적 파일 — 결정됨(2026-11-08 오너)**: `v.4.71.2/` · `v.4.71.3/` · `v.4.71.5/` · `.artibot/REPORTS/` 옛 보고서 12항목 · `plugins/artibot/.artibot/` 을 **이 PC 의 `.git/info/exclude`** 에 등록했다(파일은 그대로, 커밋·푸시 없음, 줄을 지우면 다시 보인다). 다른 PC 에는 영향이 없다.

## v4.71.12 ~ v4.71.14 (2026-11-07 KST, 리더 실측)

- **하루에 세 번 릴리스**: v4.71.12(다른 PC 에서 미푸시였던 세션 1 의 6커밋 착지 — 에이전트 frontmatter 잘림·MCP 고정·CI fail-closed·nightly 해제), v4.71.13(jolly-newton 15커밋: 루프 감지 세션별 저장·REPORT 게이트 evidenceMode·스킬 활성화 때 전체 테스트 제거), v4.71.14(PowerShell 보안 가드·데드 모듈 13개 삭제·자동 발동 집합 상수·라우터 한국어). 각 절은 `plugins/artibot/CHANGELOG.md`.
- **v4.71.14 의 출발점**: `/ultraplan` 이 최근 3주 고스타 오픈소스(Anthropic 1st-party + 커뮤니티 13개 + 데드코드 도구)를 대조해 "그대로 들여올 기법 0, 실제 통증은 내부"로 판정했다. PRD 는 `docs/PRD/oss-lightweight-ultraplan-20261107.md`(docs/ 는 gitignore — 이 PC 에만 있다).
- **다음 세션 첫 일**: (1) Claude Code 재시작 후 PowerShell 로 위험 명령 1회 → block 이 오는지(새 matcher 의 호스트 발화는 미확인) (2) 호스트를 v2.1.295 이상으로 올린 뒤 보안 PreToolUse 훅(pre-bash·bash-risk-guard·pre-write-guard)에 `"onFailure": "block"` — 지금은 훅이 timeout·크래시하면 도구 호출이 진행된다(호스트 문서) (3) 07_PC_HANDOFF §A 라이브 측정(census 3종·host-probe·훅 지연)은 여전히 미실행.
- **오너 손이 필요한 것**: `C:\c` 폴더 삭제(자동 모드 분류기 거부), `git stash clear`(Artibot 자체 가드가 차단; 11건은 `refs/stash-archive/2026-11-07/` 에 보존). `~/.claude/agents` 평면 사본 31개는 `~/.claude/agents.bak-20261107/` 로 옮겼다 — 설치기는 네이티브 캐시가 있으면 다시 복사하지 않는다.
- **알려진 미결**: session-worklog 스킬은 설명이 "Automatic" 인데 dmi 다(사유 미기록) · "감사합니다" 가 라우터에서 audit 으로 위험 점수를 받는다(기존) · PowerShell 에서는 위험 명령을 문자열로 언급만 해도 막힌다(의도된 트레이드오프).

## 브랜치 `claude/jolly-newton-qmi4eb` 인수인계 (2026-10-23 클라우드 세션 실측 · 2026-11-07 master 착지 → v4.71.13)

- **무엇**: `.artibot/guides/v5-design/practicality-improvement-20261023/` 의 평가 문서(01~03)를 검증(04)하고 개정 설계(05)대로 코드 Wave 1~4 를 구현(루프 이력 세션별 매 호출 저장 · 미분류 Bash 수용 · REPORT 게이트 `evidenceMode` 키와 규칙 7 · 설정 읽기 3상태 · 리포터 `gitSha`), 파이프라인·토큰 점검(06)과 10-04 감사 NECESSARY 잔여 3건(스킬 활성화 때 전체 테스트 실행 제거 · lazyLoading OFF · 토큰 라벨)을 착지했다. 전체 vitest 28,090건 중 환경 요인 1건 외 그린 — 이 수치는 브랜치 `13b8069a` 시점의 실행이다(05 §8.1). 브랜치의 전체 스위트 실행이 대시보드 라벨을 바꾼 커밋보다 앞서서, 브랜치 끝은 모든 플랫폼에서 3건 red 였다(CHANGELOG [4.71.13]). 모델에 보이는 키 두 개(`cognitive.loopDetector.advisory` · `autopilot.reportVerifyGate.evidenceMode`)는 OFF 출하.
- **착지(2026-11-07)**: 브랜치 15 커밋을 `cherry-pick -x` 로 master 에 옮기고, 착지 때 브랜치 테스트 결함 2건을 고쳤다 — `c3989ce5`(대시보드 라벨 핀 3건, 전 플랫폼) · `9d4c222d`(rule-7 테스트의 스냅샷 경로, Windows 25건). `v4.71.12..9d4c222d` 는 17 커밋(15 + 2)이고, 릴리스 커밋은 `43a0b6cd release: v4.71.13` 이다. 테스트 수는 27,983 → 28,206(Ubuntu 3레그, Windows 레그 28,229) — 수치와 범위는 CHANGELOG [4.71.13]. 원격 브랜치 `claude/jolly-newton-qmi4eb` 는 삭제됐다. 05 §8 · 06 에 적힌 브랜치 SHA(예: 06 의 선두 `793e9aa9`)는 master 에 없다 — `-x` 가 각 커밋 메시지에 남긴 `(cherry picked from commit <sha>)` 줄로 찾는다(`git log --grep "<sha>" master`).
- **이 PC 에서 할 일과 오너 결정 8건**: 같은 폴더의 [07_PC_HANDOFF.md](v5-design/practicality-improvement-20261023/07_PC_HANDOFF.md) — 라이브 분모 3종(`verify-result-census` · `loop-detection-census` · `existence-audit`), `--plugin-dir` 호스트 통합 테스트, Windows 재현, 훅 지연 실측, 비교 실험 예산. **07 §A 의 라이브 측정(census 3종 · 호스트 통합 · 훅 지연)은 2026-11-07 착지·릴리스 시점까지 실행하지 않았다.**
- **바로 시작**: master 체크아웃의 리포 루트에서 `node .artibot/guides/v5-design/practicality-improvement-20261023/pc-handoff.mjs` — 점검(브랜치 = master · 설치본 vs 체크아웃 · claude 버전과 실험 플래그 · 상태 디렉터리 · 원장 · vitest) + 07 §A 순서 + 새 세션에 붙일 킥오프 프롬프트를 출력한다(07 §0). 하위 명령 `census` · `tests` · `host-probe` · `experiment-plan`. 모델 호출 0(`claude` 는 `--version`·`--help` 로만 띄운다), 쓰는 곳은 `evidence/`(census)와 `reports/`(experiment-plan)만. 설치본이 4.71.13 미만이면 이 작업이 설치본에 없다.
- **알아 둘 것**: 클라우드 컨테이너는 중첩 `claude -p` 인증이 안 되어 모델이 도구를 부르는 경로는 미검증이다(05 §8.1). `tool-tracker` 의 반복 호출 감지는 이제 cold start 에서 3회에 경고·5회에 차단 라벨이 나오고 파일이 `runtime/sessions/<sid>/loop-state.json` 에 생긴다(격리 재현) — v4.71.11 「다음 할 일」의 "발동 미확인" 항목은 코드 경로로는 이 작업(v4.71.13)이 닫았고, 실제 호스트에서 발동하는지는 07 §A-3 미실행이라 아직 미확인이다.

## v4.71.11 (2026-10-20 KST, 리더 실측)

### 출하 결과

- 릴리스 커밋 `f33430eb release: v4.71.11`, 주석 태그 `v4.71.11`(태그 객체 `9c00dbb2`). v4.71.10 이후 9 커밋(내용 6 · 문서 3) + 릴리스 커밋이고, 9 커밋의 범위는 36 files +3,026/−84(`git diff --shortstat v4.71.10 d969ee64`)이다. 내용은 둘이다. 하나는 훅이 `ARTIBOT_STATE_DIR` 를 받고도 실제 `~/.claude` 에 쓰던 여덟 곳을 리졸버로 옮기고 쌓이던 읽기 추적 임시파일을 정리하게 한 것(CHANGELOG 「`ARTIBOT_STATE_DIR`」 세 항목)이고, 다른 하나는 `/rea` 의 증거 view-request 헬퍼와 벤더 게이트 강화(`2459c624`·`af669c80`)다.
- 사전 트리 `d969ee64` 의 CI 두 런(ci 브랜치 · master push)이 같은 값을 냈다. Ubuntu Node 20 · 22 · 24 세 레그 모두 `Tests 27820 passed | 47 skipped (27867)`(921 파일) → N = 27,867, Windows 레그 `Tests 27868 passed | 22 skipped (27890)`. 릴리스 커밋(`ci/release-4-71-11` @ `f33430eb`)의 check-run 7개는 전부 success.
- release.yml 런 39393958534: Validate before release · Create GitHub Release · Sync README badges 3잡 success. GitHub Release "Artibot v4.71.11" 공개(2026-10-20T08:35:25Z, draft·prerelease 아님). 동기화 잡이 `Counted test cases: 27867` 과 「metadata already in sync」「README count prose already in sync」를 냈고 봇 커밋은 0이다(master 는 `f33430eb` 그대로). 새 badge-sync 브랜치·열린 이슈 0. `ci/release-4-71-11` 은 삭제했다.
- 로컬에서 전체 `npm run ci` 는 돌리지 않았다(CI 가 정본이고, 릴리스 커밋은 버전 문자열·수치·CHANGELOG/README 산문만 바꾼다). 로컬 게이트는 release-check · sync-marketplace-meta --check · sync-readme-claims --check · validate-readme-claims --full · validate-model-policy 모두 exit 0, pre-push 10종은 ci 푸시 25 s · master 푸시 29 s · 태그 푸시 27 s 에 통과했다.

### 설치 (이 PC)

- 마켓 사본 ff(`c7ba5138` → `f33430eb`, clean · 조상 확인) → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot`(4.71.10 → 4.71.11) → `bash plugins/artibot/install.sh files`. installed_plugins.json artibot@artibot 4.71.11, gitCommitSha `f33430eb`. 캐시의 `plugins/artibot` 추적 파일 2,102개를 릴리스 커밋과 git blob sha 로 대조했다: 원본 일치 15 + CRLF 정규화 일치 2,087 + 누락 0 + 상이 0. 전역 복사본 `~/.claude/artibot` 의 코드 디렉터리와 루트 3파일 907개도 정규화 일치 907 · 누락 0 · 상이 0 이고 `package.json` 은 4.71.11 이다(상태줄 버전 출처). 옛 캐시 4.71.10 은 orphaned 로 병존한다. 재시작 전이라 로드는 미확인이다.
- 알아 둘 것 둘. (1) 이 PC 의 `installPath` 가 Orca 프로필 junction 경로(`...\claude-profiles\<id>\home\plugins\cache\artibot\artibot\4.71.11`, 같은 디렉터리)로 기록됐다. 기능에는 영향이 없지만 그 프로필을 지우면 프로필 밖 세션에서 경로가 끊긴다. (2) `install.sh files` 는 오너가 고친 규칙 4개(agent-coordination · dev-protocol · question-recommendations · verification-discipline)를 덮지 않고 새 버전을 `.artibot-new` 로 옆에 뒀다. 병합은 오너 몫이다.

### 다른 PC 에서 할 일

① `git pull` → ② 설치 4.71.11(마켓 사본 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`; `npm run sync:local`·`npm run release` 금지) → ③ 재시작 후 상태줄 ⟨v4.71.11⟩ 확인.

### 다음 할 일

- v4.71.10 절의 「다음 할 일」(상태줄 확인 · `/rea` 실기 · 다음 /split 웨이브 W-1~W-5 · V5-BACKLOG 정정)은 그대로 유효하다.
- **SessionStart 예산(결정: 유지 — 코드 변경 없음, 2026-10-20 측정)**: 이 PC 에서 vitest 가 도는 동안 SessionStart 디스패처를 8번 돌리자 8번 모두 `session-start` · `memory-tracker`(5000 ms)가 끊겼고(`session-digest` 3000 ms 7번, `git-autopilot-setup` 5000 ms 6번도) 산출물은 0이었다. 그래서 예산을 올리면 되는지 보려고 핸들러 10개를 디스패처의 `spawnHook` 으로 띄우되 강제 종료 없이 실제 완료 시간을 쟀다(조건마다 반복 4~8회). 조용할 때 1.3~2.9 s. vitest `--maxWorkers=8`(오너 표준)이 도는 동안: `session-start` 중앙값 4.2 s · 최대 4.4 s(예산 5 s), `session-digest` 최대 2.96 s(예산 3 s, 여유 1%), 나머지 2.5~6.0 s(`git-autopilot-session` 최대 6.0 s, 예산 10 s), **예산 초과 0/8**. 기본 워커(31)가 도는 동안: 전 핸들러가 약 10~16 s 걸린다(`session-start` 최대 15.8 s). 자명한 `image-cleanup` 도 10 s 라 핸들러의 일이 아니라 노드 프로세스 시작 지연이다. 따라서 예산을 10 s 로 올려도 고쳐지지 않고, 덮으려면 20 s 이상이 필요한데 그러면 핸들러가 멈췄을 때 세션 시작이 그만큼 막힌다. 규칙: 테스트는 `--maxWorkers=8` 로 돌리고(`npm test -- --maxWorkers=8`, `VITEST_MAX_WORKERS` 환경변수는 쓰지 않는다), 기본 워커 vitest 가 도는 동안에는 새 세션을 시작하지 않는다. 감시: 표준 부하에서 타임아웃이 보이면 `session-digest`(3 s)를 5 s 로 먼저 올린다. 코어 1개로 묶어도 재현되지 않았다(4.1 s). 메모리 `project-sessionstart-handlers-time-out-under-load`.
- `tool-tracker` 의 반복 호출 감지가 실제로 발동하는지는 미확인이다. 호출마다 새 프로세스라 이력 저장 조건(루프 감지 또는 한 프로세스 안의 10번째 호출)이 코드상 충족되기 어렵고, 이 PC 의 실제 `~/.claude/artibot/loop-state.json` 이 없다(2026-10-20 측정). 이번 릴리스는 경로만 옮겼다.
- 로컬 PoC 브랜치 `Yoodaddy0311/check-promptfoo-artibot-eval`(이 PC comber worktree, **푸시 안 함 — 결정: 로컬 유지**): `evals/promptfoo` 44파일, 커밋 6개 + master 병합 1개. 이유: 저장소가 PUBLIC 이고 이 브랜치에는 WIP 체크포인트 커밋 3개와, 공개 저장소에 없는 문서(gitignore 된 PRD §8)를 가리키는 커밋 메시지(`e21836cd`)가 있다. 올리기 전에 squash·reword 를 하려면 이력 수정이라 오너 허가가 먼저다. 하네스 오프라인 게이트 7개 래퍼 34/34(`%TEMP%\pf\run` 에 js-yaml · nunjucks 두 패키지만 설치; promptfoo 본체는 지웠고 라이브 실행에는 `promptfoo@0.124.1` 재설치가 필요하다 — 고정 lockfile 은 함께 지워져 같은 705개 트리를 정확히 복원할 수는 없다). 본 평가(30행, 약 $6~7 추정, API 환산)는 **보류**한다: 누적 $6 중단선을 넘고, 평가가 가능한지에 대한 답은 이미 나왔다. 구체적인 평가 목표가 생기면 그때 다시 연다.

## v4.71.10 (2026-10-19 KST, 리더 실측)

### 출하 결과

- 릴리스 커밋 `c7ba5138 release: v4.71.10`, 주석 태그 `v4.71.10`. v4.71.9 이후 15 커밋(내용 13 · 문서 2) + 릴리스 커밋이고, 15 커밋의 범위는 63 files +6,262/−313(`git diff --shortstat v4.71.9 42189d50`)이다. 주요 내용은 `/rea`(명령 80 → 81) · SH-11 사용자 스위치 · lease-tick store-only · 테스트 게이트 3종 allowlist(CHANGELOG [4.71.10]).
- 사전 트리 CI 런 39207356249(`ci/pre-4-71-10` @ `42189d50`)에서 N 을 읽었다. 릴리스 커밋 CI 런 39213652152: check-run 7개 전부 success. Ubuntu Node 20 · 22 · 24 세 레그 모두 `Tests 27602 passed | 47 skipped (27649)` → N = 27,649, Windows 레그는 `Tests 27652 passed | 20 skipped (27672)`.
- release.yml 런 39215216597: Validate before release · Create GitHub Release · Sync README badges 3잡 success. GitHub Release "Artibot v4.71.10" 공개(2026-10-19T07:23:55Z, draft·prerelease 아님). 배지 동기화 봇 커밋 없음(`c7ba5138..origin/master` 봇 커밋 0). 열린 이슈 0. 임시 브랜치 `ci/pre-4-71-10`·`ci/release-4-71-10` 삭제.
- 검수(code-reviewer) PASS. 낮은 등급 제안 1건: 루트 README 의 4.71.10 문단에 CHANGELOG 의 「이 경고는 CLI 출력에 나오지 않는다」(`snapshot:write-failed`) 유보가 빠져 있다(생략일 뿐 모순은 아니다) — 다음 docs 묶음으로 미룬다.
- 로컬 게이트 관측(릴리스 팀원 실측, 커밋 메시지에도 기록): 이 PC 에서 기본 워커(31)로 그대로 돌린 `npm run ci` 는 부하 타임아웃으로 RED(27,672 중 30 실패, 19파일 — 단독 재실행 19/19 통과). `npm test -- --maxWorkers=8` 로 단계를 체인하면 green. `VITEST_MAX_WORKERS=8` 환경변수는 `state-dir-cleanup.test.js` 3건을 깨므로 쓰지 말 것.

### 설치 (이 PC)

- 마켓 사본 ff(`2e14407b` → `c7ba5138`) → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot`(4.71.9 → 4.71.10) → `bash plugins/artibot/install.sh files`. installed_plugins.json artibot@artibot 4.71.10, gitCommitSha `c7ba5138`, lastUpdated 2026-10-19T07:30:15Z. 캐시 4.71.10 의 `commands/rea.md`·`vendor/rea/skill/SKILL.md` 는 소스와 CR 제거 sha256 일치, 명령 파일 수 81 = 81. 전역 사본 `~/.claude/artibot` 은 4.71.10. **재시작 후 로드 확인·`/rea` 노출 확인은 미실시.**

### 다른 PC 에서 할 일

① `git pull` → ② 설치 4.71.10(마켓 사본 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`; `npm run sync:local`·`npm run release` 금지) → ③ 재시작 후 상태줄 ⟨v4.71.10⟩ 와 `/rea` 노출 확인.

### 다음 할 일

- 재시작 후 상태줄 ⟨v4.71.10⟩ 확인(설치본 로드).
- `/rea` 실기: setup 승인 → 재시작 → REA 툴 노출 확인.
- 다음 /split 웨이브(planner 계획 → auditor 감사 REPAIR_REQUIRED 반영본, 20건 중 반증 1 · 미확인 1). 5줄기, 부채 1/5:
  - W-1 SH-05·CA-17: code/spec/quality-reviewer 정의 파일에 v2 verdict + claim_audit 출력 지시 추가. 원장 `review.completed` 0행, `review.claim_audit` 5행(2026-10-01, 전부 리더 프롬프트를 받은 code-reviewer 산출) — 빠진 건 정의 파일 지시와 v2 판정문. `review-verdict-adapter.test.js` 어휘 핀·On Start 줄 핀 때문에 기존 줄은 불변, 추가만.
  - W-2 SH-11: `scripts/ledger/v51-census.mjs` 가 `scripts/split/task-feed.mjs#applyUserBindingSwitch` 를 재사용해 사용자 스위치 파일 값을 반영. 설치기 보존 정적 테스트는 이미 있음(`tests/scripts/task-feed-user-switch.test.js`).
  - W-3 CA-05: `lib/checkpoint/save-checkpoint.js`(이미 있음)를 감싸는 CLI `scripts/checkpoint/save-checkpoint.mjs` + `commands/save.md` 배선. 재구현 금지, 출하 config(false) 바이트 불변, 플립 없음.
  - W-4 CA-04 L0b (조건부·고위험, 먼저 뺄 후보): `lib/security/human-gate-enforce.js#decideHumanGate` 를 PreToolUse 경로에서 기록 전용 호출. 현재 테스트 밖 호출자 0.
  - W-5 부채: `split-completion-evidence.test.js` 두 beforeAll(:86 git 27회, :229 41회), `state-dir-cleanup.test.js:186-193` deny-list → allowlist, `main-entry.test.js:41`·`dispatcher-utils.test.js:175` 고정 BASE → mkdtemp(realpath), `tests/setup/state-dir.js` REACH 주석.
  - 공유 파일(CHANGELOG·README·V5-BACKLOG·NEXT-SESSION)은 리더 통합 전용. 첫 dispatch 전 `~/.claude/artibot/split-mission-binding.json` 에 `{"enabled":true}` 를 써서 SH-11 표본을 채운다.
- V5-BACKLOG 문서 정정(리더 몫, 감사 확정 4건; 줄번호는 2026-10-19 기준이고 행은 V5-BACKLOG.md, B 항목은 V5-RESCOPE-20260930.md 의 줄이다): SH-02 행(:106)이 B6(:187) 미반영, CA-09 행(:148 todo/—)이 SH-12 행(:116)의 report-only 회수 착지 미반영, CA-08 행(:147)이 B1(:182) 미반영, CA-01 행(:140)이 B2(:183) 미반영. §1 제목(:11)은 아직 `59dafab4` 기준.

## v4.71.9 (2026-10-19 KST, 리더 실측 — CI·release 런·태그·installed_plugins.json 은 통합 팀원이 다시 읽어 확인)

### 출하 결과

- 릴리스 커밋 `2e14407b release: v4.71.9`, 주석 태그 `v4.71.9`(태그 객체 `f9a5306b`). v4.71.8 이후 8 커밋(내용 3 · 문서 5) + 릴리스 커밋이고, 내용은 2026-10-14 컴팩트 정리다(CHANGELOG [4.71.9] · 아래 해당 절 — 그 절의 「미릴리스」는 작성 당시 표기이고 변경은 이 릴리스에 실렸다).
- CI 런 39193062451(헤드 `2e14407b`): Validate Node 20 · 22 · 24 · Node 22 on Windows 4잡 success. Ubuntu 세 레그 모두 `Tests 27322 passed | 47 skipped (27369)` → N = 27,369, Windows 레그는 `Tests 27372 passed | 20 skipped (27392)`.
- release.yml 런 39194151007: Validate before release · Create GitHub Release · Sync README badges 3잡 success. GitHub Release "Artibot v4.71.9" 공개(github-actions[bot], 2026-10-19T03:23:27Z, draft·prerelease 아님). 배지 동기화 봇 커밋 없음(`2e14407b..origin/master` 에 github-actions 작성 커밋 0, 2026-10-19 `git log` 실측). 열린 이슈 0.

### 설치 (이 PC)

- 마켓 사본 ff(`4f91e0c7` → `2e14407b`) → `claude plugin update artibot@artibot`(4.71.8 → 4.71.9) → `bash plugins/artibot/install.sh files`. installed_plugins.json artibot@artibot 4.71.9, gitCommitSha `2e14407b`, lastUpdated 2026-10-19T03:32:27Z. 캐시 4.71.9 는 소스와 2064 파일을 비교해 누락 0 · 상이 0, 전역 사본 `~/.claude/artibot` 은 4.71.9(이 두 가지는 리더 실측, 통합 팀원 미재확인). **재시작 후 로드 확인은 미실시.**

### 같은 날 이후 착지 (다음 릴리스에 실린다)

- 통합 배치 1 = master `ead76030`: v5 4줄기 — SH-11 · SH-12 · CA-14 · 테스트 게이트 부채(CHANGELOG [Unreleased] 「v5 웨이브 재개 4줄기」).
- 통합 배치 2 = `/rea`(명령 80 → 81): 업스트림 REA 스킬 vendor · 동기화 스크립트 · 명령 · 방화벽 테스트(`d273c437` · `44c8498e` · `8e313d71`, CHANGELOG [Unreleased] 「/rea」). 같은 배치의 문서 커밋이 이 절과 V5-BACKLOG 머리를 기록했다.

→ 이 두 배치는 v4.71.10 으로 출하됐다(위 절).

### 다른 PC 에서 할 일

① `git pull` → ② 설치 4.71.9(마켓 사본 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`; `npm run sync:local`·`npm run release` 금지) → ③ 재시작 후 상태줄 ⟨v4.71.9⟩ 확인.

### 다음 할 일

- 재시작 후 상태줄 ⟨v4.71.9⟩ 확인(설치본 로드).
- SH-11 로컬 스위치를 켜고(`~/.claude/artibot/split-mission-binding.json` 에 `{"enabled":true}` — 2026-10-19 이 PC 에서 `ls` 로 본 시점에는 이 파일이 없었다) 다음 /split 웨이브를 돌려 SH-11 · SH-12 의 라이브 표본을 채운다.
- `/rea` 실기: setup 승인 → 재시작 → REA 툴 노출 확인.

## 2026-10-14 컴팩트 정리 (세션 5cf4c941, 미릴리스)

오너 가치관 추가: **컴팩트**. 과설계·미사용은 버리고, 살릴 가치가 있거나 덜 구축된 것만 키우며, 큰 과설계는 리더가 통제한다. 후속 항목마다 버림 / 발전 / 유지 판정을 붙이고, "나중에"는 판정으로 치지 않는다.

| 항목 | 판정 | 결과 |
|---|---|---|
| doctor Check 10 옛 `agent_bound_twice` | 발전 | 고정 컷오프 `RESUME_REBIND_FIXED_AT`(v4.71.8 릴리스 시각) 이전의 이 종류만 `legacyConflicts` 로 분리. 원장 실측 fail → warn(2차에서 잔여 warn 도 버려 → **pass**). 실측 정정: 충돌 5건은 id 5개다("4개 id" 아님) |
| `workflow-status.js` 비배열 `tasks`/`events` | 발전 | 쓰기 거부 + stderr 한 줄. 인접 결함 `tasks:[null]` 은 이 리포에 생산자가 없어 버림 |
| `team-idle-handler` 의 `autoStopIdle`·`stop:true` | 버림 | 문서에 없는 출력 필드이고 출하 config 에도 없음. 훅 201 → 108줄. 옛 JSDoc 의 "`continue:false` = 계속 일함" 은 현행 hooks 문서와 반대였다(현행: 팀원을 멈춤) |
| `/task clear` 도구 | 발전 | `TaskUpdate(status="deleted")`, 태스크마다 1회(공식 문서 근거, 호스트 실측 아님) |
| `team.md:53` 이름 스폰 서술 · 에이전트 2·4단계 `TaskUpdate` | 종결 | `8fde2443`(v4.71.8)이 이미 고침. 후속 문구가 낡았던 것 |
| 서빙 티어 대 영수증 `requested_model` 대조 | 버림 | `servedModel` 이 이미 서빙 진실이다. 대조가 없어서 깨지는 것이 없다 |
| 128 KB 창 밖 resume 종단 테스트 | 버림 | `skipped:already-bound` 가드가 있고, 릴리스 뒤 라이브 발생 0 |
| 라이브 측정 대기(TeammateIdle 키·TaskStop·거부 stderr 라벨·조건부 줄 준수·SessionEnd 창 닫기·유령 행) | 버림 | 결과에 따라 할 일이 정해진 항목이 없다. 자연히 관측되면 그때 기록한다 |
| `subagent-handler.js` 분할 | 종결 | `48e85610` 에서 973 → 772줄(`(Get-Content f).Count`; `Measure-Object -Line` 은 빈 줄을 빼서 738 로 나온다) |
| 로컬 브랜치 `docs/v4710-followup-o` | 종결 | 추가 줄이 master V5-BACKLOG 에 그대로 있음을 확인하고 `git branch -D` |
| cowork 옛 표기(ZIP 고정) · split-wave24 suspended 2건 | 유지 | 다음 cowork 릴리스 / done 조작 금지 |

2차(같은 날):
- Check 10 `route-bind-residue-mismatch` warn → **버림**. spawn 쪽 unbound 313 의 원인을 분해했다(수정 전 resume 재START 222 · `no-receipt` Agent 호출 40 · forked-skill 20 · Workflow `agent()` 20 · 다른 agent 에 묶인 receipt 10 · 미확인 1). receipt 쪽 6 과는 다른 집단이다. 진짜 bind 누락은 두 수를 똑같이 1씩 올리고, receipt 훅이 죽으면 receipt 쪽이 0이 되어 규칙이 침묵한다. 그래서 이 규칙이 잡는 것은 정상 비대칭뿐이었다. 라이브 판정은 warn → **pass**. 재현 스크립트는 이 PC scratchpad `residue-311\`(세션 5cf4c941)에 있다. 선택안이던 "`countUnboundSpawns` 가 bound id 를 빼게 하기"는 정보용 수치라 하지 않았다.
  - 알려진 한계(기존 그대로): 카운트가 하나 빠지면 conflicts 보다 먼저 `unmeasured` 가 된다. 그래서 spawn 파일이 없고 라이브 충돌이 있으면 상태는 fail 이 아니라 unmeasured 다(`counts.conflicts` 에는 찍힌다). → **2026-10-19 발전(고침)**: 라이브 충돌이 있으면 카운트 누락이어도 fail 이고 `residue-inputs-absent` finding 이 뒤에 함께 남는다(`doctor-checks.js#checkRouteBindResidue`, CHANGELOG [Unreleased]).
- Task 도구 opt-in → **문서화(유지)**. 공식 `tools-reference.md`(2026-10-14 curl, CLI v2.1.268+, 설치본 2.1.299): `Task*`·`TodoWrite` 는 구세대 모델에만 기본 제공이고, 그 뒤 모델은 `CLAUDE_CODE_ENABLE_TODO_TOOLS=1` · `--allowedTools` · `--tools` 로 opt-in 한다. 서브에이전트와 in-process 팀원은 리더 세션을 따른다. 리더(Opus 5.5)와 팀원 모두 도구 목록에 Task 도구가 없다(실측). Artibot 은 이미 도구가 없어도 동작한다. 남아 있던 무조건 호출은 `save.md` TaskList 1곳이었고 고쳤다. env 설정은 권하지 않는다(도구 정의가 컨텍스트를 먹는다). 오너가 공유 task list UI 를 원할 때만 고를 선택지다. 10-13 의 "disabled for this session" 응답이 같은 현상인지는 미확인이다.

## v4.71.8 (2026-10-13 KST, 세션 f518ab8b — /autopilot 자율 런, 리더 실측)

### 출하 결과

- 릴리스 전 트리 `8fde2443` → `ci/pre-release-4718` check-run 7/7 success(런 38386626789). Ubuntu Node 20/22/24 세 레그 모두 `Tests 27315 passed | 47 skipped (27362)` → N = 27,362(Windows 레그 미사용).
- 릴리스 커밋 `4f91e0c7 release: v4.71.8`(14 files +61/−22) → `ci/release-v4.71.8` 7/7 success → master ff(`425220ad..4f91e0c7`, pre-push 게이트 통과) → 주석 태그 `v4.71.8` push.
- release.yml 런 38389320885: Validate · Create GitHub Release · Sync README badges 3잡 success. GitHub Release "Artibot v4.71.8"(github-actions[bot], 2026-10-13T11:21:46Z). 배지 동기화 봇 커밋 없음 — `git ls-remote origin refs/heads/master` = 태그 커밋 `4f91e0c7`. 열린 이슈 0.
- 이 PC 설치: 마켓 사본 `git pull --ff-only`(3d0a4c0a → 4f91e0c7) → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot`("updated from 4.71.7 to 4.71.8") → `bash plugins/artibot/install.sh files`(루트 install.sh, exit 0). installed_plugins.json 4.71.8@4f91e0c7, 캐시 4.71.8 에 `lib/runtime/subagent-state-guard.js` 존재, `~/.claude/artibot/package.json` 4.71.8. **재시작 전이라 로드는 미확인.**
- 로컬 `npm run ci`(최종 트리): 27,198 pass / 29 fail(18파일, 거의 전부 timeout — 다른 터미널 런과 부하 경합) → 그 18파일 `--maxWorkers=4` 재실행 401 pass. eval·release 게이트 11종 통과.

### 이번 세션에서 알게 된 함정

- **작업 중인 팀원에게 보낸 메시지는 턴이 끝날 때까지 배달되지 않는다**(이 세션 실측 2회: 승인 메시지가 팀원 DONE 뒤에 도착). 소유 밖 파일 허락 같은 결정은 스폰 프롬프트에 미리 넣는다.
- 권한 분류기가 `git cherry-pick caa3d2eb` 를 다시 거부했다(Git Destructive). 내용을 손으로 옮기는 우회는 하지 않았다. 2026-10-14 오너가 명시적으로 맡긴 뒤에는 통과했다(master `ebd6b069`).
- Bash PreToolUse 훅이 명령 문자열에 단어 "Shutdown" 만 있어도 system shutdown 으로 차단한다(오탐, 팀원 보고 2회). 그 단어는 Grep 도구로 찾는다.
- 측정 원장은 `.git/artibot/spawns.ndjson`(9,890행, START 1,547)이다. `.artibot/ledger/spawns.ndjson`(1,347행)은 다른 파일이라 같은 수치가 안 나온다.

### 다른 PC 에서 할 일

① `git pull` → ② 설치 4.71.8(마켓 사본 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`; `npm run sync:local`·`npm run release` 금지) → ③ 재시작 후 상태줄 ⟨v4.71.8⟩ 확인.

### 남은 것

- ~~`caa3d2eb` 오너 cherry-pick~~ — 2026-10-14 처리: master `ebd6b069`(같은 내용, V5-BACKLOG 1줄). 로컬 브랜치 `docs/v4710-followup-o` 는 2026-10-14 삭제.
- (2026-10-14 컴팩트 정리 절에서 판정: Check 10 · `workflow-status.js` · `/task clear` · 라이브 미측정 · `requested_model` 대조) doctor Check 10: 과거 원장의 `agent_bound_twice` 5건(4개 id)이 append-only 원장에 남아 계속 FAIL 로 읽힌다(hooks 팀원 재구성, 실제 `/doctor` 미실행). 창·기준선 처리 결정 필요. 수정 전후 행이 섞여 unbound KPI 가 두 체제를 함께 센다(투영: 308 → 88).
- artibot-cowork 의 같은 옛 줄(에이전트 11 · `commands/sdk.md`)과 `/team` 관련 문서 — 다음 cowork 릴리스(ZIP 고정).
- `workflow-status.js`: 유효 객체인데 `tasks`/`events` 가 문자열이면 문자 배열로 다시 쓰인다(state2 팀원 실측, 현실성 낮음). 그 밖의 비배열 타입은 TypeError 로 훅이 죽고 파일은 그대로.
- `commands/task.md` 의 `clear` 가 어떤 도구로 수행되는지 미확인. `/task` 의 `allowed-tools` 확장이 호스트 권한 프롬프트에 주는 영향 미확인.
- 재시작 후 로드 실측(2026-10-14, 세션 5cf4c941): 세션 transcript 의 플러그인 캐시 경로는 `4.71.8` 만(2건), 옛 버전 0. doc-updater 프로브(`model:"sonnet"`) 의 `.git/artibot/spawns.ndjson` STOP 행에 `servedModel:"claude-sonnet-5-5"`·`servedTier:"sonnet"`·`servedDrift:true` — 서브에이전트 transcript `"model"` 도 `claude-sonnet-5-5` 2/2. `servedDrift:true` 는 정책 티어(`canonicalModel:"opus"`) 대 서빙 티어 비교라 라우팅된 sonnet 스폰에서 설계대로다(`spawn-ledger.js` SERVED COLUMNS 주석).
- 라이브 미측정: 거부 경로 stderr 라벨, 팀원이 새 조건부 줄을 따르는지, TeammateIdle(Agent 도구 서브에이전트에서는 0회 — 추론: Agent Teams 팀원이 아니라서)·TaskStop.
- 서빙 티어 대 영수증 `requested_model` 대조는 STOP 경로에 영수증 조회가 없어 구현하지 않았다 — `lib/replay` 쪽 읽기 시점 조인이 권고.
- ~~git-ignored 스크래치 폴더 삭제 결정~~ — 2026-10-14 오너 지시로 삭제: 안의 `jx` 는 없는 경로(`C:\Users\HeechangLee\Desktop\Artibot\…`)를 가리키는 junction 하나뿐이었고, 링크만 지운 뒤 빈 폴더를 지웠다(이 PC 전용, git 추적 밖).

## v4.71.7 (2026-10-12 KST, 릴리스 엔지니어 팀원)

**한 줄**: v4.71.6 이후 패치 릴리스 1회. 가격·라우팅(Sonnet 5.5 cache read 0.20 → 0.10 $/MTok · haiku 티어가 Claude Haiku 5.5 로 이동하며 가격 구간 계수 추가 · route-scorer 의 cost 항을 선호 티어에서 바닥 처리), 공유 상태 파일 보호(SessionEnd 가 덮어쓰지 않고 병합 · 등록된 적 없는 SubagentStop 은 행을 만들지 않음), 파서·경고 수정(프론트매터 블록 목록의 YAML 꼬리 주석 · SessionStart test-status 경고 정화), 명령 문서 정정(effort 기본값 · Agent 도구 effort 매개변수의 사실 등급 · `/assemble` 모델 라우팅 · `/implement` effort 절 · 스폰 보고 주소)이다. 줄기별 정본은 `plugins/artibot/CHANGELOG.md` [4.71.7]. v4.71.6 이후 13 커밋 = 65 files +3,604/−437(`git rev-list --count v4.71.6..8aee6541` · `git diff --shortstat v4.71.6 8aee6541`, 2026-10-12 측정 — 릴리스 커밋 제외), 그중 내용은 11 커밋(`4980e43f..8aee6541`) = 59 files +3,597/−430이다. **출하 결과**(릴리스 엔지니어 실측 2026-10-12): 릴리스 전 트리 `8aee6541`(`ci/w2-20261012`)은 check-run 7/7 success(CI 런 `38234315266`). 릴리스 커밋 `3d0a4c0a` = 태그 `v4.71.7`(주석 태그, 태그 객체 `47edabb9`)는 `ci/release-v4.71.7` 의 check-run 7/7 success(CI 런 `38235840024`) 뒤 `--ff-only` 로 master 에 착지했고(pre-push landing-flow ok, 훅 우회 0) master 푸시의 CI 런 `38237249954` 도 success 다. release.yml 런 `38237320590` success(3 잡, 7분 27초), GitHub Release 게시 2026-10-12T10:40:11Z, 열린 이슈 0건. 시험 수 N = 26993 — Ubuntu Node 20/22/24 세 레그가 모두 `Test Files 888 passed (888)` · `Tests 26946 passed | 47 skipped (26993)` 였고(릴리스 전 트리와 릴리스 커밋이 같다), Windows 레그는 `26996 passed | 20 skipped (27016)` 라 문서 값이 아니다. 배지 동기화가 `Counted test cases: 26993` · "metadata already in sync" · "prose already in sync" · "No README / marketplace changes to land" 로 끝나 **봇 커밋이 없다**(master = 태그 = `3d0a4c0a`). 로컬 전체 스위트는 돌리지 않았다(이 PC 부하) — 전체 판정은 CI 다. **이 PC 설치**: 레지스트리 `artibot@artibot` 4.71.7 · gitCommitSha `3d0a4c0a` · lastUpdated 2026-10-12T10:46:15Z, 릴리스 트리 2,052 파일 대 캐시 4.71.7 상이 0 · 누락 0(원본 일치 5 + CRLF 정규화 일치 2,047; 음성 대조로 4.71.6 캐시는 상이 62 · 누락 6 이고 `git diff --name-status e5117219 3d0a4c0a -- plugins/artibot` 의 M 62 · A 6 과 같다), 전역 사본(`install.sh files`)은 버전 4.71.7 이며 관리 대상 902 파일에서 상이 0 · 누락 0 · 잉여 0(원본 일치 55 + 정규화 일치 847). `settings.json` 해시와 `~/.claude/agents`(4) · `commands`(0) 파일 수는 설치 전후 같고, `~/.claude/rules/artibot` 의 사용자 편집 규칙 3개는 병합하지 않고 `.artibot-new` 만 갱신했다. **Claude Code 를 재시작하기 전이라 4.71.7 이 실제로 로드됐는지는 미확인이다.**

| 줄기 | 커밋 | 제목 |
|---|---|---|
| v4.71.6 배지 동기화 | `e5117219` | `docs(release): sync marketplace meta + count prose to v4.71.6` |
| v4.71.6 출하 결과 기록 | `93d82b4e` | `docs(release): record the v4.71.6 ship results for the next machine` |
| Sonnet 5.5 cache read | `4980e43f` | `fix(pricing): Sonnet 5.5 cache read 0.20 -> 0.10 per MTok, re-read 2026-10-12` |
| effort 기본값 · `/assemble` 라우팅 | `1d55e389` | `docs(commands): per-model effort defaults, graded Agent effort facts, /assemble model routing` |
| Haiku 5.5 문서 행 · Dreams PRD | `d477212a` | `docs: Haiku 5.5 row, sampling-param allowlist, Dreams PRD status` |
| 갭 검토 보고서 | `c3a48f3d` | `docs(reports): Claude updates 2026-10-02..12 gap review` |
| route-scorer cost 바닥 | `8bb76ecc` | `fix(routing): floor the scorer's cost term at the class's preferred tier` |
| haiku 티어 → Haiku 5.5 | `101e84ea` | `feat(catalog): haiku tier moves to Claude Haiku 5.5` |
| YAML 꼬리 주석 | `2a228bcb` | `fix(core): strip YAML trailing comments from frontmatter block lists` |
| test-status 정화 | `6a7a90ac` | `fix(core): sanitize the SessionStart test-status warning` |
| dream 슬롯 게이트 문서 | `d6a0436b` | `docs(dream): say what gates the nightly slot, and pin it` |
| SessionEnd 병합 | `303dd7f5` | `fix(hooks): SessionEnd merges into the shared state file instead of replacing it` |
| `/implement` effort 절 · 보고 주소 | `8aee6541` | `docs(commands): honest effort/task-budget section in /implement, report address in spawn commands` |
| 릴리스 | `3d0a4c0a` | `release: v4.71.7` |

### 이번에 알게 된 함정

- **`files` 모드 설치기는 `plugins/artibot/install.sh`(플러그인 루트)다. `plugins/artibot/scripts/install.sh` 가 아니다.** 후자는 원클릭 설치기(curl 용)로 `files` 모드가 없고, `files` 인자를 무시한 채 기본 대상(`--plugin-dir`·`ARTIBOT_PLUGIN_DIR` 로 바꾸지 않으면 `~/.claude/plugins/artibot/`)에 플러그인 소스 전체를 `cp -r` 한다. v4.71.6 절 ① 이 후자를 적고 있었고, 이번 릴리스에서 그 경로를 그대로 돌렸다: `~/.claude/plugins/artibot/`(81MB · 4,345 파일 · 심볼릭 링크 0)이 생겼고 이 PC 에서는 소스 트리의 오래된 찌꺼기(아래 「남은 것」) 때문에 `cp` 가 exit 1 로 죽었다. `npm ci` · 검증 단계는 돌지 않았다. 생긴 디렉터리는 가드를 건 PowerShell(경로 일치 · reparse point 0 · 실행 시작 전 파일 0)로 삭제했고 `~/.claude/plugins` 목록이 실행 전과 같음을 확인했다. v4.71.6 절 ① 의 경로는 이번 커밋에서 바로잡았다.
- 이 PC 에서 `claude plugin marketplace update artibot` 와 `claude plugin update artibot@artibot` 는 비-TTY Bash 에서도 동작했다(`Successfully updated marketplace: artibot` · `Plugin "artibot" updated from 4.71.6 to 4.71.7 for scope user. Restart to apply changes.`).
- 직전 릴리스 태그 v4.71.4 ~ v4.71.6 은 경량 태그이고 v4.71.7 은 주석 태그다(`git cat-file -t`). release.yml 은 `v*` 태그 푸시면 어느 쪽이든 돈다.

### 다른 PC 에서 할 일

- ① `git pull` 후 설치본을 4.71.7 로 올린다: 마켓 사본(`~/.claude/plugins/marketplaces/artibot/`)을 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`(**플러그인 루트의 `install.sh`** — `scripts/install.sh` 가 아니다). `npm run sync:local` 은 `install.sh install` 전체라 쓰지 않는다. 그다음 Claude Code 를 재시작한다.
- ② (v4.71.6 절에서 이월) 그 PC 의 미추적 파일 13개와 `v.4.71.x/` 외부 검수 패키지를 처리한다 — 커밋 · gitignore · 삭제 중 결정. 이 PC 에는 없다.
- ③ (이월) `/theme` 을 쓰는 PC 는 한 번 다시 적용한다(아래 v4.71.2 ~ v4.71.5 절의 "다른 PC 셋업").
- ④ 그 PC 의 `~/.claude/artibot-state.json` 을 확인한다: `endedAt` 이 최근 날짜로 갱신되는지, 그리고 SessionEnd 가 이제 병합하므로 다른 세션이 살아 있는 동안 한 세션이 끝나도 그 세션의 `agents` 행이 남는지. 이 PC 는 2026-10-01 이후 SessionEnd 가 끝까지 돈 기록이 없다(원인 미확인).
- ⑤ (이월) `~/.claude/rules/artibot/` 의 `.artibot-new` 는 병합하지 않는다(오너 결정 2026-10-05).

### 이 릴리스로 닫힌 것 (v4.71.6 절의 「남은 것」에서)

- `lib/core/agent-registry.js#consumeBlockList` 의 꼬리 주석 문제 — `2a228bcb`.
- `lib/core/test-status.js` 의 기존 결함 3건(`failedFiles` 원문 출력 · 미래 시각 음수 나이 · 음수/소수 `failed`) — `6a7a90ac`.
- SessionEnd 의 공유 상태 파일 덮어쓰기(D1)와 stop-only `agents` 행 — `303dd7f5`.
- `plugins/artibot/rules/verification-discipline.md:145` 의 `to="team-lead"` — **결함이 아니다**: 리더 프로브(2026-10-12)에서 `SendMessage(to="team-lead")` 가 리더에게 전달됐다(릴리스 엔지니어가 재현하지는 않았다). 오너 결정 대상에서 뺀다.

### 남은 것

- `caa3d2eb` — 이 PC 의 로컬 브랜치 `docs/v4710-followup-o` 에 있는 커밋. 권한 분류기가 cherry-pick 을 거부해 옮기지 못했다. 오너가 직접 처리한다.
- artibot-cowork 의 옛 SendMessage 표기 13파일(에이전트 10 · skill 2 · 커맨드 1) — 배포 ZIP 고정(`tests/firewall/cowork-plugin-zip-drift.test.js`) 때문에 다음 cowork 릴리스 때 고친다.
- split-wave24 의 suspended 2건 — `lib/supervisor/contracts.js#LANE_OPS_STATES` 에 인계 상태가 없다. done 조작 금지라 그대로 둔다.
- 스폰 경로의 보고 주소: `/assemble` · `/spawn` · `/orchestrate` 는 이 릴리스에서 `[보고 주소]` 블록을 얻었다(`8aee6541`; `/go` 는 이름 없는 스폰이라 불변). 새 블록을 읽은 팀원이 실제로 `to="main"` 으로 보내는지(라이브 스폰)는 측정하지 않았다.
- `/team` 런 실측 2건 — TeammateIdle 페이로드의 키 이름(`agent_id` 는 추론이고 관측하지 않았다), `TaskStop` 이 팀원 이름으로 멈추는지. 2026-10-13 의 두 런(점검 대상 8명 · 이 세션 5명)에서도 TeammateIdle 0회 · TaskStop 미사용이다. SubagentStop 은 5/5 발화했다. Agent 도구 서브에이전트는 Agent Teams 팀원이 아니라서 TeammateIdle 이 안 나는 것으로 보인다(추론).
- SessionEnd 가 창을 닫을 때 호출되는지(`/exit` 대 창 X 를 비교 측정). 그리고 `agents` 맵의 유령 행 — 세션 `08c5f089` 에서 나온 5행의 출처는 미확인이다.
- ~~Sonnet 5.5 `thinkingMode` 어휘~~ → **처리(2026-10-13)**: `thinkingMode` 로 분기하는 코드가 0곳이라 데이터는 두고 typedef 주석과 생성 문서 노트로 서술했다(Sonnet: `disabled` 400, 최저 `between_tools` · Haiku: effort high 이하에서만 `disabled`). 노트는 생성기에 직접 쓴 텍스트라 카탈로그 주석과 따로 낡을 수 있다.
- ~~`meta.overPriceBandRequests` 를 `scripts/ledger/usage-cost-table.mjs` 가 인쇄하지 않는다~~ → **처리(2026-10-13)**: `--live-session` 읽기에서 `live.over_price_band_requests` 로 싣고 표 아래 한 줄로 인쇄한다(원장 영수증은 이 수를 저장하지 않아 원장 행은 "미측정"). 생성 문서의 가격 구간 각주(† 표식)도 같은 날 처리했고, 커밋된 문서와 렌더 결과를 대조하는 드리프트 테스트가 붙었다(기존 `--check` 는 CI 에 연결돼 있지 않았다).
- ~~`commands/team.md:69` 의 "권장 task_budget" 열 이름~~ → **처리(2026-10-13)**: 제목·열을 "토큰 상한(권고)" 로 바꾸고 API task budgets 와 별개라고 적었다. 표 값(리뷰 40,000 · 짧은 배치 20,000)은 코드가 내는 값이 아니었다(2026-04-20 `27bca93f` 이후 불변) → 같은 날 `budgetMap`(64,000 / 32,000)으로 맞추고 표 ↔ config ↔ 코드 기본값 대조 핀을 붙였다.
- ~~`{sid}` 구분자가 `/assemble` · `/spawn` · `/orchestrate` 의 팀원 이름에 없다~~ → **처리(2026-10-13)**: 이름 리터럴 5/8/9개 전부 `{sid}` 를 싣고 `tests/firewall/teammate-name-session-discriminator.test.js` 의 CARRIERS 에 합류. 라이브 스폰에서 리더가 실제로 그 이름을 짓는지는 미측정.
- `/team` 라이브 점검(2026-10-13, 다른 터미널의 팀 `team-06383969`, 점검 팀원 보고 — 리더 재현 없음): 작업 중인 팀원에게 리더 메시지가 16분+ 미배달(`read:false` 3회) · 병렬 스폰 8개 중 2개가 `Lock file is already being held` 로 실패 후 재시도 성공 · Bash 없는 doc-updater 에 셸 재측정 배정 · 팀원 7/8 이 첫 호출 TaskList 에서 "disabled for this session" · `~/.claude/artibot-state.json#agents` 가 sonnet 서빙 팀원을 `canonicalModel:"opus"` 로 기록(서빙값이 아니라 정책값으로 보임) · TeammateIdle·TaskStop 은 이 런에서도 0회라 여전히 미측정. 서빙 모델은 8/8 일치.
  → **처리(2026-10-13)**: team.md Phase 2 「스폰 운영 주의」(지시는 스폰 프롬프트에 · Lock 오류 시 1회 재시도 · 셸 작업 전 tools 확인, Bash 없는 7종 명시) · 에이전트 29종 On Start 를 "TaskList 가 있으면" 조건부로(`tests/firewall/teammate-task-tool-availability.test.js`) · delegation · spawn · compaction-survival 의 TaskList 도 조건부. SubagentStop 행에 `servedModel` · `servedTier` · `servedDrift`(transcript 의 실제 서빙 모델, 의도된 라우팅 포함)를 더했고 `modelMismatch` 는 START 의미를 유지한다. resume START 가 정책 열을 null 로 지우던 것도 `carryPolicyColumns` 로 막았다. 설치본은 업데이트 전까지 옛 코드다.
  → 후속: SubagentStop 경로에서 손상된 상태 파일을 `{agents:{}}` 로 덮어 다른 행을 지울 수 있음(SessionEnd 의 `readStateForMerge` 가드 미적용) · `scripts/hooks/subagent-handler.js` 973줄 분할 · `servedTier` 를 영수증 `requested_model` 과 대조 · 바인드 줄이 128 KB 창 밖으로 밀린 뒤의 resume 은 종단 테스트 없음 · team.md:53 의 이름 스폰 서술(실제로는 영수증 폴백 경로) · 에이전트 2·4단계 `TaskUpdate` 는 여전히 무조건 · cowork 같은 옛 줄 12곳(ZIP 고정).
- ~~**오너 결정**: `/implement` 의 effort 정책 — 플러그인 정책 `xhigh` 대 공식 문서의 medium 기본 권장.~~ → **결정됨(2026-10-13): `xhigh` 유지.** 현행 `lib/cognitive/effort-policy.js#EFFORT_POLICY.implement` · `commands/implement.md:75` 가 이미 xhigh 라 코드 변경 없음.
- 점검(2026-10-13, 이 PC): 설치 4.71.7 ✅(로드는 재시작 후 상태줄로 확인 — 미확인) · `endedAt` 2026-10-13T00:11:58Z 로 SessionEnd 완주 재개 ✅ · `caa3d2eb` 여전히 master 밖(`git cherry` = `+`) · 위 나머지 항목은 미처리 그대로.
- ~~사소: `lib/core/model-catalog.js` 의 `CATALOG_VERSION` 주석~~ → **처리(2026-10-13)**: `git tag --contains 4980e43f` = `v4.71.7` 로 고쳐 적었다. 원래 항목: `CATALOG_VERSION` 주석("No release tag contains the commit that set it, 4980e43f (`git tag --contains` was empty on 2026-10-12; latest tag v4.71.6)")은 작성일 기준 사실이고, v4.71.7 이 `4980e43f` 를 담게 되어 이제 낡았다. 동작과 무관하다.
- 이 PC 로컬 찌꺼기(소스 트리, git-ignored): `plugins/artibot/UsersHeechangLeeAppDataLocalTempclaudeC--Users-HeechangLee-Desktop-Artibote05dd64b-097a-44e8-9ef1-78178b7a810escratchpad/`(2026-08-24, 안에 심볼릭 링크 `jx`)는 `.gitignore:64` 의 `*AppDataLocalTemp*` 에 걸려 `git status` 에 안 보이지만 플러그인 루트를 통째로 `cp -r` 하는 것을 깬다. 지울지는 오너 결정이다(이번에 건드리지 않았다).

---

## v4.71.6 (2026-10-06 KST, 세션 0730156d)

**한 줄**: v4.71.5 와 같은 날의 패치 릴리스 1회. 핸드오프 Lint 칸 오표시 수정, Stop 게이트와 SessionStart 경고가 vitest 의 비정상 종료(`failed: 0` 인 실패 실행)를 놓치던 것 수정, 공유 상태 파일 `agents` 맵의 무한 증가 정리와 정지한 에이전트가 statusline 팀 목록에서 바로 빠지게 하는 수정, SendMessage 호출 표기 현행화(artibot 만)다. 줄기별 정본은 `plugins/artibot/CHANGELOG.md` [4.71.6]. v4.71.5 이후 8 커밋 = 61 files +2,442/−233(`git rev-list --count v4.71.5..487b7ceb` · `git diff --shortstat v4.71.5 487b7ceb`, 2026-10-06 측정 — 릴리스 커밋 제외). **출하 결과**(리더 실측 2026-10-06): 릴리스 커밋 `e3dc9410` = 태그 `v4.71.6`, `ci/release-v4.71.6` check-run 7/7 success 뒤 `--ff-only` 로 master 착지, GitHub Release 게시 2026-10-06T07:48:41Z, 배지 동기화 `e5117219` **자동 착지**(이슈 0건). 이 PC 설치: 레지스트리 4.71.6 · gitCommitSha `e5117219`, 릴리스 트리 2,046 파일 대 캐시 4.71.6 상이 0 · 누락 0(CRLF 정규화 비교, 음성 대조 4.71.5 캐시 상이 60 · 누락 1), 전역 사본(`install.sh files`) 4.71.6. 로컬 표적·firewall 런에서 git 계열 파일 단위 실패(`beforeAll` 30초)는 단독 재실행에서 전부 통과했다 — 부하 경합으로 본다.

| 줄기 | 커밋 | 제목 |
|---|---|---|
| v4.71.5 배지 동기화 | `0c67ad59` | `docs(release): sync marketplace meta + count prose to v4.71.5` |
| v4.71.5 라이브 결과 기록 | `9cb4a181` | `docs(release): record the v4.71.5 live results for the next machine` |
| 핸드오프 Lint 칸 | `1215378d` | `fix(handoff): stop showing a test result as a lint verdict in the handoff state table` |
| Stop 게이트 비정상 종료 판독 | `131270ea` | `fix(verification): do not read a run vitest itself failed as a deterministic pass` |
| 위 두 수정의 기록 | `62cb1908` | `docs: record the handoff Lint and verification completion fixes` |
| SessionStart 경고 | `dee080c1` | `fix(core): warn at SessionStart when the last test run did not end cleanly` |
| SendMessage 표기 · [4.71.0] 수치 | `81652114` | `docs: current SendMessage syntax everywhere in the plugin, and 4.71.0 numbers at the tag range` |
| 상태 파일 `agents` 맵 | `487b7ceb` | `fix(hooks): stop the agents map in the shared state file from growing without bound` |

### 다른 PC 에서 할 일

- ① `git pull` 후 설치본을 4.71.6 으로 올린다: 마켓 사본(`~/.claude/plugins/marketplaces/artibot/`)을 ff → `claude plugin marketplace update artibot` → `claude plugin update artibot@artibot` → `bash plugins/artibot/install.sh files`. `npm run sync:local` 은 `install.sh install` 전체라 쓰지 않는다. 그다음 Claude Code 를 재시작한다.
- ② 그 PC 의 미추적 파일 13개와 `v.4.71.x/` 외부 검수 패키지를 처리한다 — 커밋 · gitignore · 삭제 중 결정. 이 PC 에는 없다.
- ③ `/theme` 을 쓰는 PC 는 한 번 다시 적용한다(기존 안내 그대로 — 아래 v4.71.2 ~ v4.71.5 절의 "다른 PC 셋업").
- ④ 그 PC 의 `~/.claude/artibot-state.json` 에서 `endedAt` 이 최근 날짜로 갱신되는지 확인한다. 이 PC 는 2026-10-01 이후 SessionEnd 가 끝까지 돈 기록이 없다(원인 미확인).
- ⑤ `~/.claude/rules/artibot/` 의 `.artibot-new` 는 병합하지 않는다(오너 결정 2026-10-05).

### 남은 것

- `caa3d2eb` — 이 PC 의 로컬 브랜치 `docs/v4710-followup-o` 에 있는 커밋. 권한 분류기가 cherry-pick 을 거부해 옮기지 못했다. 오너가 직접 처리한다.
- artibot-cowork 의 옛 SendMessage 표기 13파일(에이전트 10 · skill 2 · 커맨드 1) — 배포 ZIP 고정(`tests/firewall/cowork-plugin-zip-drift.test.js`) 때문에 다음 cowork 릴리스 때 고친다.
- 보고 계약이 없는 스폰 경로(`/assemble` · `/go` · `/orchestrate` · `/spawn`)의 보고 주소 폴백 설계.
- `plugins/artibot/rules/verification-discipline.md:145` 의 `to="team-lead"` — 오너 결정이 필요하다(안전 계약 면제 문서).
- `lib/core/agent-registry.js#consumeBlockList` 가 frontmatter `tools` 목록 항목의 줄 끝 주석을 tools 문자열에 남긴다(MCP 응답에 노출).
- SessionEnd 가 끝까지 안 도는 원인(이 PC, 2026-10-01 이후)과 `agents` 맵에 유령 행이 생기는 원인 — 둘 다 미확인.
- `/team` 런 실측 2건 — TeammateIdle 페이로드의 키 이름, `TaskStop` 이 팀원 이름으로 멈추는지.
- split-wave24 의 suspended 2건 — `lib/supervisor/contracts.js#LANE_OPS_STATES` 에 인계 상태가 없다. done 조작 금지라 그대로 둔다.
- `lib/core/test-status.js` 의 기존 결함 3건 — `failedFiles` 원문 출력 · 미래 시각이면 `-30m` 처럼 음수로 찍히는 나이 · 음수나 소수 `failed`.

---

## v4.71.2 ~ v4.71.5 (2026-10-04 ~ 10-06 KST, 세션 artibot-e8)

**한 줄**: 한 세션에서 패치 릴리스 4회. 내용은 릴리스 착지 자동화의 실패 원인 제거(대기창 10분 → 25분, 대기 루프의 오판 3종, CI 스텝 2분 낭비, 타이밍 테스트 플레이크)와 output style 코딩 지침 유지, 검증 규율 §11 정정이다. 줄기별 정본은 `plugins/artibot/CHANGELOG.md` [4.71.2]~[4.71.5], 대기 루프 설계·실측은 `RELEASE-WAIT-WINDOW-DESIGN.md` §6~§8, 미구현 제안은 `VERIFICATION-ECONOMICS-DESIGN.md`. v4.67.0 뒤 ~ v4.71.1 구간은 이 파일에 절이 없다 — CHANGELOG 가 정본이다.

**v4.71.5 라이브 결과**(리더 실측 2026-10-06 02:20~02:50 KST — 이 절은 릴리스 뒤 문서 커밋으로 갱신했다. 상세·분 단위 타임라인은 `RELEASE-WAIT-WINDOW-DESIGN.md` §8 "v4.71.5 라이브 실행"):

| # | 항목 | 결과 | 근거 |
|---|---|---|---|
| 1 | 릴리스 착지 | 태그 `v4.71.5` = `9d347d09`, GitHub Release 게시(2026-10-05T17:26:04Z) | `ci/release-v4.71.5` CI 7/7 success 뒤 `--ff-only`. Node 22 레그 881 files, 26549 passed · 47 skipped (합계 26596) |
| 2 | 배지 동기화 | **자동 착지 성공** — master = `0c67ad59`(`docs(release): sync marketplace meta + count prose to v4.71.5`). 이슈 0건, 경고 0건 | 릴리스 런 `37347785308` 로그: `green after 44 polls (~11 min of a 25 min ceiling)` → `Fast-forwarded master onto ci/sync-badges-v4.71.5`. 이전 한도(40폴링)였다면 시간 초과였다(44 > 40) |
| 3 | 대기 루프 수정의 라이브 범위 | **정상 경로만 증명됐다**: 폴링 44회 전부 쓸 수 있는 payload(`timeout` 접두 · 실제 `jq` · 숫자 가드 통과) | 가동되지 않아 여전히 미검증: `zero_polls` 리셋, 비숫자 `total_count` 분기, 멈춘 `gh` 를 `timeout` 이 끊는지, 100폴링 상한의 timeout 판정, red 경로의 새 라벨, rebase 재대기 |
| 4 | runtime eval 스텝 | **약 2분 → 0~2초**(4개 레그: 0 · 1 · 1 · 2초) | CI 런 `37346102391`(`9d347d09`) 대 직전 master 런 `37295728668`(2분 0~1초 × 4)의 스텝 시작·종료 시각 |
| 5 | Windows 잡 전체 | 11분 13초 · 11분 8초(표본 2건) | 직전 구간 중앙값 13.27분(조사관 측정). 줄어든 약 2분은 4번과 맞는다 |
| 6 | CI 가 잡은 실결함 | 릴리스 브랜치 첫 푸시(`75caaf0f`)가 4개 레그 모두 1건 실패 — 락스텝 테스트 주석의 리터럴 백스페이스 1바이트(`no-control-bytes` 게이트) | 릴리스 커밋 뒤 1 커밋(`9d347d09`)으로 수정. **로컬 전체 스위트는 릴리스 전에 돌리지 못했다**(메모리 부족으로 실행이 중단됨) — 다음 세션은 릴리스 전에 전체 스위트를 로컬에서 먼저 돌릴 것 |

**다른 PC 에서 처음 할 확인**: `git fetch --tags origin` → `git rev-parse --short v4.71.5 origin/master`(`9d347d09` 와, `0c67ad59` 또는 그 뒤의 문서 커밋) → `gh issue list --state open`(0건이어야 한다) → master 최신 CI 런이 green 인지.

**다른 PC 셋업**(v4.71.5 당시 안내 — **v4.71.6 부터는 위 절의 「다른 PC 에서 할 일」 ① 을 따른다**, `sync:local` 은 `install.sh install` 전체라 쓰지 않는다): `git pull` → `plugins/artibot` 에서 `npm run sync:local`(설치본을 4.71.5 로) → Claude Code 재시작. `/theme` 을 쓰는 PC 는 한 번 다시 적용해야 한다 — `~/.claude/output-styles/*.md` 생성물은 PC 별이고 v4.71.3 이전 생성물에는 `keep-coding-instructions: true` 가 없다(업데이트 경로 없음). 설치된 `~/.claude/rules/artibot/verification-discipline.md` 는 설치기가 덮지 않고 새 판을 `.artibot-new` 로 둔다 — 병합하지 않기로 한 것이 오너 결정이다(아래).

**넘어오지 않는 것(로컬 전용)**: `.artibot/HANDOFF.md`·`handoffs/`, 자동 메모리, 미추적 외부 검수 패키지 `v.4.71.2/`·`v.4.71.3/`·`v.4.71.5/`, 스크래치의 실험 원자료(조사관 타이밍 표본·검수 하네스).

| 릴리스 | 릴리스 커밋 / 배지 커밋 | 내용 | 배지 착지 |
|---|---|---|---|
| v4.71.2 | `bc98327a` / `5a3bb327` | 계층 메모리를 휴면으로 표기(`learning.hierarchicalMemory.enabled:false`, `rolloutStage:"phase-c"`), 거짓 주석 정정, `scripts/evals/context-roi-census.mjs` | 10분 한도 시간 초과 → 수동 ff (#121) |
| v4.71.3 | `d7b0bf2b` / `b1a855e3` | `/theme` 생성 스타일에 `keep-coding-instructions: true`(`scripts/theme/registry.js#buildOutputStyle`) | 시간 초과 → 수동 ff (#122) |
| v4.71.4 | `78db75ac` / `8994caed` | 대기창 25분(`WAIT_ATTEMPTS=100` × 15초) + red check / timeout 구분, 검증 규율 §11 의 tsc·prebuild·build 를 "(있으면)" 으로 | 18폴링에 red check(타이밍 테스트 1건) → 실패 잡 재실행 후 수동 ff (#123) |
| v4.71.5 | `75caaf0f`(+ 수정 `9d347d09` = 태그) / `0c67ad59` | 대기 루프 오판 3종 수정, 정적 output style 파일 8개 플래그, runtime eval 가드 타이머 해제, ReDoS 양성 대조 플레이크 완화 | **자동 착지**(44폴링, 약 11분) — 수동 개입 없음 |

**오너 결정 (2026-10-05, `VERIFICATION-ECONOMICS-DESIGN.md` §0.2 에 기록)**: ① §11 은 없는 명령 3종(tsc·prebuild·build)만 조건부로 — 전체 vitest·교차검수·경로 명시 add·lint-staged 재게이트는 유지 ② 설치된 개인 규칙(`~/.claude/rules/artibot/`)은 병합·수정하지 않는다 ③ 검수·체크포인트 완화는 하지 않는다(현행 유지) ④ 사람 게이트 HG-12/13 은 기존 일정(CA-04, R-5) ⑤ coverage 4환경 → 1환경 축소는 하지 않는다(재제안 금지).

**v4.71.5 에서 실측으로 바뀐 사실**:

- **Windows CI 가 느려진 원인은 Windows 가 아니라 스위트 증가다**(조사관 측정 2026-10-05, 리더 미재측정): 09-17 → 10-05 테스트 18,836 → 26,594(+41%), Linux 테스트 스텝 ×2.35 · Windows ×1.97, `ci.yml` 불변. 10-02 → 10-05 는 평평(n=21, p50 13.27 · max 13.78분). 25분 상한 도달 추정(11월 중·하순)은 외삽이다.
- **`Run runtime eval gate` 가 4개 레그 모두 약 2.0분이던 것은 `lib/runtime/evaluator.js#evaluateRuntimeSuite` 의 미해제 120초 가드 타이머였다**(스위트 자체는 1초 미만). `finally { clearTimeout }` 로 수정, 로컬에서 러너 1.05초(리더 실측). CI 단축은 위 표 4번으로 확인.
- **과거 배지 착지 실패 5건(#115·#117~#120) 중 타이밍 계열은 #119 하나**(다른 테스트 — `tests/autopilot/safety.test.js` 절대 50ms 상한)이고 4건은 버전 lockstep·README 카운트 문구의 결정적 실패였다(조사관이 각 SHA 의 잡 로그로 확인).
- **#123 의 테스트**: `tests/security/human-gate-enforce-redos.test.js` 양성 대조는 8,192B/49,152B 의 2차식 성장비 `(큰+4)/(작은+4) > 18` 을 재는데 작은 쪽이 약 25ms 창이라 CPU 경합에 뒤집힌다. 작은 쪽을 앞뒤 2회 재고 작은 값을 쓰도록 바꿨다(임계 18·실제 게이트·헬퍼 불변). CI 잔여 실패율은 미확인.

**배지 착지 수동 절차**(이슈 `chore(release): badge sync vX could not land on master` 가 열렸을 때): ① `gh api repos/Yoodaddy0311/artibot/commits/<sha>/check-runs` 로 그 SHA 의 체크 7/7 success 확인(빨간 잡이 있으면 원인을 읽고, 플레이크면 `gh run rerun <run id> --failed` 1회) ② `git fetch origin` → `git merge --ff-only origin/ci/sync-badges-vX` ③ `git push origin master` ④ 이슈에 사유 댓글 후 닫기 ⑤ `git push origin --delete ci/sync-badges-vX`. `ARTIBOT_ALLOW_DIRECT_PUSH=1` 은 쓰지 않는다. 릴리스 절차 정본은 `plugins/artibot/RELEASE.md`.

**다음 작업 후보(백로그)**:

1. **외부 재검수 패키지 `v.4.71.5/` 의 수정 단위 A·B + 결과 없는 완료**(작성 2026-10-05 21:19 KST, 기준 `8994caed`, 이 PC 에만 있음. 패키지의 권고는 지시가 아니며 **오너 승인 뒤 착수** — 오너 승인 2026-10-06). 해당 줄은 리더가 2026-10-06 열람해 사실임을 확인했다:
   - **A — Lint: OK 오표시 — 완료(2026-10-06, 브랜치 `fix/verify-completion-contract`, master 착지 `1215378d` — v4.71.6)**: `lib/handoff/handoff-builder.js#renderStateTable` 의 Lint 칸이 항상 `미측정` 이다 — 테스트 결과는 린트 증거가 아니다. 종전에는 `lintCell` 이 `quality.summary.failed === 0` 이면 `OK` 여서, 낡은 snapshot 이어도 테스트 실패 0 을 린트 통과로 표시했다. 인계 생성 시 린트 자동 실행·새 evidence DB 는 범위 밖.
   - **B — 테스트 결과 생산/소비 계약 — completion 부분 완료(2026-10-06, 브랜치 `fix/verify-completion-contract`, master 착지 `131270ea` — v4.71.6)**: `tests/reporters/test-status-reporter.js` 가 `schemaVersion: 2` 와 `completion { reason, unhandledErrorCount, unfinishedCount }` 를 쓰고(reason·unhandledErrorCount 는 모르면 null, `unfinishedCount` 는 `options.mode` 가 아니라 결과 state 로 센다), `lib/verification/deterministic-source.js` 는 v1 기록을 종전과 바이트 동일하게 판정하고 v2 는 fail-closed 로 판정한다 — failed>0·unhandled>0·reason `failed` 는 exitCode 1, reason `interrupted`·unfinished>0·읽을 수 없는 completion 은 UNMEASURED, exitCode 0 은 reason `passed` + unhandled 0 + unfinished 0 뿐이다(새 REASONS 3종: `interrupted`·`unfinished`·`completionUnreadable`). 실제 vitest(4.0.18)로 18 시나리오를 돌린 프로브(리더·구현자 실측 2026-10-06): 수정 전 vitest 가 exit 1 인데 exitCode 0 으로 읽힌 시나리오 6 → 수정 후 0, exit 0 인 시나리오가 막힌 경우 0. 수집 오류만 있는 실행은 0테스트 가드가 먼저 걸려 UNMEASURED(`emptyRun`) 로 남는다 — PASS 가 아니다. 기존 고정 테스트 2개도 함께 갱신(키 8→10, REASONS 6→9). selection·source·environment·runId 와 원자적 snapshot 쓰기는 DEFER 그대로. 설계는 `VERIFICATION-ECONOMICS-DESIGN.md` §3.2(completion 부분 NECESSARY 판정).
   - **결과 없는 VERIFY 완료**: `lib/autopilot/report-verify-gate.js` rule 6 은 명시적 FAIL 만 거부하고 부재·`UNMEASURED` 는 통과한다(파일 머리말에 한계로 적혀 있음). 생산자(B)가 안정화되기 전에 strict 거부부터 켜지 않는다.
   - **후속 — `lib/core/test-status.js` 가 `completion` 을 읽는다 — 완료(v4.71.6, 2026-10-06, `dee080c1`)**: SessionStart 경고(`lib/core/test-status.js#getLastTestStatus` → `scripts/hooks/session-start.js#appendTestStatus`)가 v2 snapshot 의 `completion`(unhandled·interrupted·unfinished)을 읽어, `failed: 0` 인 비정상 종료 실행에도 경고한다(`failed > 0` 이면 종전 문구 뒤에 덧붙이고, `completion` 이 없는 기록은 종전과 바이트 동일). 종전에는 `failed` 만 보았다. 못 본 것: SessionStart 훅이 배너를 내는 end-to-end 는 실행해 확인하지 않았고, 이 판독기의 기존 결함 3건은 위 v4.71.6 절의 "남은 것"에 있다.
   - 패키지의 단위 C(양성 대조)와 잔여 2건(`zero_polls` 리셋·`gh api` 타임아웃)은 v4.71.5 에서 처리했다.
2. **Windows 절대 ms 게이트 플레이크 2건**(CI 400런 창 2026-09-05 ~ 10-05): `tests/autopilot/safety.test.js` 50ms 상한(#119, `50.54 < 50`), `tests/core/command-segments.test.js` 200ms 상한(`248.17 < 200`, 재실행 없음 — 잡음인지 회귀인지 미확인).
3. **25분 상한 여유 감시**: 스위트가 계속 커지면 소진된다. `tests/autopilot/safety.test.js` 의 무거운 스윕을 직렬 프로젝트 밖으로(보류), Windows coverage A/B(보류), sharding(보류). 대기 대상에서 비필수 레그를 빼는 안은 기각(게이트 약화).
4. **npm install 경고**: v4.71.4 릴리스 런 로그에 `9 vulnerabilities (1 low, 2 moderate, 4 high, 2 critical)`(외부 패키지의 발췌, 리더 미확인). 의존 경로·악용 가능성 미분류, `npm audit fix` 는 돌리지 않았다.
5. **`VERIFICATION-ECONOMICS-DESIGN.md` 나머지**(미구현 제안)와 `v.4.71.3/` 패키지 후보 C(오너의 v5.1 결정 대기).
6. **미추적 파일 정리 결정**: `v.4.71.x/` 3개, `.artibot/REPORTS/` 의 옛 보고서 9개, `plugins/artibot/.artibot/`(런타임 산출물) — 둘지 · gitignore 할지 · 커밋할지 오너에게 묻지 못했다.

**미확인(다음 세션이 물려받는 것)**: v4.71.5 대기 루프에서 라이브로 가동되지 않은 분기(러너 `timeout` 이 멈춘 `gh` 를 끊는지, `zero_polls` 리셋, 비숫자 `total_count` 분기, 실제 100폴링 상한 경로 — 정상 경로는 v4.71.5 에서 증명됨) · 호스트가 플러그인 `output-styles/` 를 선택 가능한 스타일로 로드하는지와 플래그의 실효 · ReDoS 양성 대조의 CI 잔여 실패율 · 등록상 로드되는 플러그인 캐시 버전(2026-10-05 이 PC 에서 4.57.0 캐시가 등록돼 있었다 — 실제 로드 사본 미확인).

**이 세션의 작업 방식과 함정**: 사용자 지시로 검수·조사는 Fable 5.1, 구현은 Sonnet 5.5 로 돌렸다(`artibot.config.json` 의 모델 정책과 별개인 세션 지시). ① 이름 있는 팀원의 최종 메시지는 자동 전달되지 않는다 — 보고 주소는 리더가 메인 세션이면 `main` 이다(`commands/team.md` 의 보고 계약. `to="team-lead"` 는 success 를 받고도 리더에게 도착하지 않았다 — 이 파일 아래 "이 세션 관찰(도구)" 절) ② `npm test` 는 `plugins/artibot/runtime/last-test-result.json` 을 덮어쓴다 — 표적 실행은 `npx vitest run <파일> --reporter=default` ③ CI 대기는 백그라운드 sleep 루프가 아니라 포그라운드 `gh run watch <id> --exit-status` ④ PC 가 절전에 들어가면 서브에이전트가 "600초 무진행"으로 끊긴다 — `SendMessage` 로 같은 에이전트를 재개하면 이어서 한다 ⑤ 타이밍 테스트를 재는 동안 같은 PC 에서 다른 테스트를 돌리면 표본이 오염된다.

---

## Wave 18~23 착지 + v4.67.0 (2026-09-23 ~ 09-28 KST, master = `0dddb6ac`)

**한 줄**: Wave 18 잔여(sh18) + Wave 19~23 이 run `split-wave19-20260923` 하나로 **25줄기 착지**(first-parent merge 25건, `89bb0cde`..`45baf6c5`), 릴리스 `0dddb6ac` = **v4.67.0**(태그 `v4.67.0` = `0dddb6ac`, 2026-09-28 문서 작성자 `git tag --points-at` 확인). 줄기 목록·웨이브 귀속·비율·재측정 수치의 정본은 `V5-BACKLOG.md` **§4-g**, 줄기별 내용은 CHANGELOG [4.67.0]. Wave 13~17 경과는 이 파일에 절이 없다 — `V5-BACKLOG.md` §4-b~§4-e 가 정본이고, Wave 18 본체는 §4-f.

**진행률**(`V5-BACKLOG.md` §1, 2026-09-28): done **52/100**(직전 48). 이번 전환 = OB-15 · OB-17 · SH-18 · SH-10 → done, SH-15 todo → in-progress. SH-12 는 lease heartbeat 갱신 0 으로 유지.

**모델 정책(현행 — 오너 결정 2026-09-23, `37b3f156`)**: **opus 단일 티어**. `agents.modelPolicy.fable.enabled=false`, `phaseRoles` build·review 모두 opus, agents frontmatter 30/30 opus. **fable 은 휴면** — 카탈로그 `fable` 항목 · allowlist 10 · `FABLE_DENYLIST` 는 남아 있으나 게이트가 꺼져 전부 opus 로 해석된다. 이 파일 아래 절들의 "Fable 2티어"(build opus / review fable) 서술은 **당시 정책 기록**이며 현행이 아니다. 단일 진실원 = `lib/core/model-policy.js#resolveModel` + `artibot.config.json#/agents/modelPolicy`.

**`/model-routing` 신설**(Wave 22~23): `commands/model-routing.md` + `scripts/model-routing/model-routing.mjs`. 해석 = `lib/core/model-overrides.js#resolveEffectiveModel`(agent > task > phase > plugin > 출하값, 그 뒤 fable 게이트), task 층 어휘 = `lib/routing/action-classifier.js#ACTION_CLASSES` 8종. 리더가 `resolve` 결과를 Agent 호출 `model` 파라미터로 넘기는 방식이라 **강제 훅이 없다** — 사후 판정 `lib/replay/routing-honor.js#foldRoutingHonor`(`validate --live`)의 판정률은 0.5%(joined 190 중 measured 1 — 비측정 189 는 전부 `unqualified-agent-type`; bind 565 중 join 안 된 375 는 원인 미확인; 출처 `.artibot/split/followups-wave19-20260928.md` 항목 6).

**다음 순서**:
1. **정본 통합**(2026-09-28 이번 작업) — V5-BACKLOG §1·§2·§4-g, 이 파일, 설계 문서 산문 드리프트.
2. **Wave 24 plan** — CA-15(선행 SH-18 해소) · CA-04 + routing-honor 부채(판정률 0.5%). **부채 25% 상한**(오너 2026-09-11)을 지켜라 — 이번 run 은 초과했다(§4-g).
3. **오너 결정 묶음** — GA-02 재정의(fable 휴면에서 "4티어 전면" 의 의미 + `/model-routing` task 층을 CA-02 작동기로 인정할지) · 정리 항목.

**미확인**: 설치본 버전·호스트 재시작 상태(이 문서 작성 시 재측정 안 함) · 리포 전체 vitest · `0dddb6ac` check-runs.

---

## Wave 12 — 8/8 착지 (2026-09-17 KST, 세션 artibot-e8, master = `6b472785`)

**한 줄**: Wave 12 는 **8줄기 전부 배치 4회로 착지**했다(재빌드 0, CI RED 0). base `8f614184`(v4.63.0 뒤) → `6b472785` = **83 files +7,921/−302**(`git diff --shortstat 8f614184..6b472785`, 리더 13:2x KST), 25 커밋. 통합 소요 11:14→13:19 KST(배치 1→4).

| 배치 | master SHA | 줄기(도착 커밋) |
|---|---|---|
| 1 | `65aaaaf1` | `team-config-hygiene-bundle`(`13c731ae`: team-config-semantics + wave11-hygiene (a)(b)(d)(e)) |
| 2 | `2da29dd6` | `session-store-hygiene`(`b55cb895`) · `verdict-adapter-warn`(`ae8404c2`) · `report-generator-recovery-journal`(`ba55bd7a`) · `route-bound-canonical-model`(`62d8a590`) |
| 3 | `fe9d5c81` | `ca03-nextphase-decide`(`58422a3b`) · `nl-activation-numerator-writer`(`5f8ddb7f`) |
| 4 | `6b472785` | `sh29-command-hook-carriers`(`970e2aa3`: 파트 A `hook.fired` 42397c99 + 배치 3 master merge 7c798498 + 파트 B command carrier · O8-i `ledger.hookFired.slots` · README 76) — land 는 `--base fe9d5c81`(merge 한 master) 기준 7/7 PASS |

**Wave 13 정찰 초안 7건**(유휴 창이 읽기 전용으로 작성, 코드 0) — 전부 `.artibot/split/<이름>/brief-draft.md`:
`ob10-mission-controller-record-only`(S~M) · `ca05-save-checkpoint`(S) · `sh04-topology-actual`(S) · `sh05-recommended-spawn-receipt-compare`(S) · `autopilot-test-store-isolation`(S) · `decision-store-dir-strict-options`(S) · `recovery-judge-replan-counter`(S).

**부채 비율 주의**: 초안 7건 중 **2건이 부채**(`autopilot-test-store-isolation` · `decision-store-dir-strict-options`) = 2/7. Wave 13 plan 편성 시 부채 상한 25% 를 넘지 않는지 먼저 확인하라.

**Wave 13 순서 제약(중요)**: CA-03 의 게이트 `autopilot.recovery.transitionFromVerdict` 는 **`recovery-judge-replan-counter` 가 착지한 뒤에만** ON 으로 뒤집는다 — 지금 뒤집으면 같은 class 반복 실패가 `replan`→PLAN 으로 무한 반복한다(실측: 연속 실패 6회 = repair 1 + replan 5, 상한 도달 0, pause 0).

**오너 정리 잔여(사람이 실행)**: ① `.claude/worktrees/async-giggling-quasar` 디렉터리 삭제 ② `git branch -D worktree-split-artibot-ob17-models-current`(O1 승인 완료, 실행만 남음) ③ `archive/*-20260519` 태그 뒤 stale 브랜치 2개 `-D` ④ `_reports/` 미추적 디렉터리 2개 처분.

**전체 게이트(리더 실측)**: `npm test` @ `6b472785` 13:2x~13:3x KST 210s = 723 파일 중 722 passed / **18,823 passed · 1 failed · 12 skipped**. 실패 1 = `tests/firewall/stash-ref-isolation.test.js` "drops surplus checkpoints"(102s, `expected 12 to be less than 12`) — Wave 12 diff 에 stash/checkpoint 파일 0, **단독 재실행 6/6 pass** → 부하 플레이크(창 8개 열린 채 측정, refs/stash 공유). 릴리스 차단 아님. 원인 미확인.

**라이브 재계수 (2026-09-21 09:2x~09:4x KST, 세션 artibot-35/391b5a, 설치본 4.64.0 = package.json mtime 2026-09-17T05:19:25Z, 호스트 재시작 2026-09-21T00:10:19Z)** — 팀 investigator 3 + auditor 3(fable), 리더 재확인 완료:
- ① `route.bound` `selected_model` 결손율(`rb-census.mjs`, 원장 `.git/artibot/ledger.jsonl`): **재시작 이후 5행 중 결손 0(0.0%)**, 00:33Z 기준 — 단 5행 전부 이 세션의 `team-*` named 스폰(prompt_id+name 매치)이라 **결손 해소를 일반화할 수 없다**. 설치(05:19Z)~재시작 구간 스폰 0 이라 since=install 과 since=t0 결과가 같다. 옛 코드 프로파일 확인: 기준선~설치 사이 298행 중 missing 291, 전부 `matched_on=name`/undefined(subagent_type 매치는 100% present). 결손의 주범이던 `split-artibot-*` named 스폰은 설치 이후 표본 0 → **미검증**. 산출: 세션 스크래치패드 `rb-census-2026-09-21T00-10-19Z.out.txt`.
- ② `activation-observed` slash 분모(`scripts/evals/nl-activation-report.mjs --project-root <repo>`): reporter 는 **2/2 (ratio 1)** 를 내지만 두 행은 `tests/hooks/runtime-prompt-command-wiring.test.js:218/255/261` 의 `/split status` 픽스처(sid `sess-cmd-e`/`sess-cmd-g`, `cwd:null`)가 2026-09-17 04:30Z 통합 게이트 vitest 때 `process.cwd()` 폴백으로 라이브 스토어 `.artibot/runtime/decisions/` 에 남긴 **테스트 오염**이다. **라이브 분모 0/0**(since install·since t0 동일). 이 세션의 `/resume`·`/team` 프롬프트는 행을 남겼으나(2/2 도달) `SPLIT_PATTERNS`(`lib/topology/topology-router.js`: `/split` 토큰 + 한국어 4구) 미매치라 분모 자격 없음. **남은 행동 1건: 리포 cwd 세션에서 `/split status` 를 한 번 입력** → 첫 라이브 분모 행. 부수 결함(보고만): activation writer 는 훅 페이로드에 cwd 가 없으면 `resolveProjectRoot(undefined)` 로 라이브 스토어에 쓴다 — ledger 카운터(`runtime-prompt.js` fail-closed)와 정책 불일치. `decision-store-dir-strict-options` 줄기의 권장 allowlist(storeDir/projectRoot/cwd)는 이 누수를 막지 못한다(cwd 는 허용 키).
- 오너 정리 상태: **미실행**(00:31Z 실측) — 등록 worktree 8개 locked(pid 8/8 사망, dirty 0, 전부 merged), 미등록 디렉터리 9개(≈530MB 합산 17개), 로컬 브랜치 4개(`ob17-models-current` 패치 동등 · `artibot/*` 2개는 `archive/*-20260519` 태그 동일 SHA · **`ci/split-wave12-20260916` 추가 발견**), 원격 `ci/*` 5개 전부 master 조상, 고아 메타 `.git/worktrees/agent-aed3d2675a58b2bfd`(`git worktree prune` 대상). **Wave 13 `/split plan` 을 막지 않는다**(plan 은 worktree 미조회). `/split open` 은 새 limb 이름이 기존 `worktree-split-artibot-<limb>` 브랜치와 같을 때만 막힌다 — Wave 13 후보 7건 이름은 전부 다르다.
- 후속 후보 3건 처분: (a) goal-queue `newQueueId` — **defer**: c10451b4 RED 의 실제 원인은 `tests/firewall/git-hooks-install.test.js` 30s 타임아웃(Windows Node 22 잡, informational)이고 두 실패 런 로그에서 goal-queue 는 전부 ✓. 접미 엔트로피 20.7비트, 100회 충돌 ≈0.29%/실행(이론), 관측 0건. (b) sh29 wiring Node 20 — **fix-now 테스트 1파일**: 실제 diff `lifecycle=teardown(1ms)` vs `(0ms)`, `lib/runtime/middleware/lifecycle.js` teardown 의 durationMs 를 테스트 `:277` normalize 가 치환하지 않음. (c) AGENTS.md §1 — **fix-now docs 1파일**: `:15-17` 표 28/113/72 → 30/114/79(`:4`·CLAUDE.md·plugin.json 과 일치), 같은 `:15` 의 "fable 게이트 OFF" 도 config `fable.enabled=true` 와 모순. *(2026-09-28 주: 이 모순 판정은 09-21 config 기준이다 — 오너 결정 2026-09-23 이후 현행 config 는 `fable.enabled=false`(opus 단일 티어, 맨 위 절).)* marketplace.json 에는 카운트 필드 없음. 신규 (d) Windows git-hooks-install 30s 타임아웃 실 RED 1건 — Wave 13 후보 여부 리더 결정.
- Wave 13 초안 7건 auditor 감사(00:31~00:36Z, master 2de81dba): 작성 시점 오류 반증 **1건**(ob10 "direct-run-guard 게이트 부재" — 창 주석이 이미 정정), 시효 반증 10건(전부 09-17 수치가 오늘과 다름: autopilot 실 스토어 12,664→16 항목·누수 0, tests/autopilot 68→70, DECISION_EVENT_TYPES 7→8 등 — 착수 시 재측정). 소유 파일 쌍별 겹침 **21쌍 중 확정 0, 조건부 1**(ca05 결정 ④ 채택 시 `artibot.config.json` ↔ recovery-judge-replan-counter). 부채 2/7 확정(`autopilot-test-store-isolation` · `decision-store-dir-strict-options`). run.json `backlogCorrections` 4항목은 master 에 이미 반영 — plan 에서 중복 통합 금지. plan 전 리더 결정: ca05 ①②④⑥ · decision-store 신규 1건(sess-cmd-e 누수 범위) · sh04 일치 정의표(줄기 내 첫 항목 가능). limb 이름 7건 중 5건이 26자 초과 → plan 시 단축. `/split plan` 은 `run.json`·`plan.json` 을 검사 없이 덮어쓰므로 **먼저 `plan-split-wave12-20260916.archived.json` · `run-split-wave12-20260916.json` 으로 복사**(이전 웨이브 관례).

**다음 할 일**: ① ~~배치 4 착지~~ 완료(`6b472785`) + 리더 통합 문서 커밋(`ci/wave12-docs`) ② **4.64.0 릴리스 판단** — 위 전체 게이트 기준 차단 0 ③ 릴리스 + `sync:local` + 호스트 재시작 뒤 라이브 재계수 2건 — `route.bound` 결손율(`rb-census.mjs`, 착지 전 271/276 = 98.2%)과 `activation-observed` slash 분모(현재 0) → **완료 2026-09-21, 위 "라이브 재계수" 블록 참조** ④ Wave 13 plan 편성(초안 7건 + 위 순서 제약 + 부채 2/7).

---

## Wave 11 착지 9/9 (2026-09-15 10:3x~17:0x KST, 세션 artibot-28/89ada2, master = 9165196f)

**한 줄**: Wave 11 8줄기 + 롤링 1 을 배치 9회로 전부 착지시켰다 — 재빌드 0, CI RED 0, 창 재배정 1. base `2b10fd31` → 배치 9 `9165196f` = **84 files +11,728/−439**(리더 `git diff --shortstat` 실측; 배치 8 `ea44a1ab` 시점 중간값은 75 files +10,252/−312). 마지막 배치 9 `verify-completed-producer` 는 16:59 KST 착지(9 files +1,476/−127, 재빌드 0, CI green). **줄기 9개 합(88 files +11,730/−441)이 배치 합보다 files 4 · ins 2 · del 2 많은 원인은 확인됐다** — sh29 와 outcome 이 같은 4파일(`hooks/dispatch-table.json` · `tests/dispatcher/dispatch-table.test.js` · `README.md` · `plugins/artibot/README.md`)을 연달아 고쳐 합산에서 한 번으로 접혔고, 두 배치 커밋 `git diff --name-only` 교집합으로 리더가 대조했다.

| 배치 | 줄기 | 줄기 tip | 배치 SHA | 시각(Z) | diff |
|---|---|---|---|---|---|
| 1 | ob26-config-seven | `464b7f7d` | `bb868e7f` | 02:40 | 4 files +23/−11 |
| 2 | hg09-update-set-quadratic | `cb668070` | `a7ebffcc` | 02:51 | 5 files +334/−37 |
| 3 | wire-preintake-data-only | `5b3fa076` | `16ea4c57` | 03:01 | 6 files +342/−20 |
| 4 | sh29-carrier-writer | `1943cae8` | `059e81e1` | 03:11 | 13 files +1,190/−59 |
| 5 | ob17-switch-reasons | `55b0defa` | `6a2a0eff` | 03:19 | 10 files +1,584/−49 |
| 6 | sh06-engine-record-wiring | `f2c09d70` | `a40534e1` | 03:30 | 5 files +850/−1 |
| 7 | outcome-md-emitter (롤링) | `6d612dbf` | `686df95b` | 05:11 | 16 files +4,514/−24 |
| 8 | f04b-followplan-transition | `a1dc8497` | `ea44a1ab` | 06:32 | 20 files +1,417/−113 |
| 9 | verify-completed-producer | `f7d0e7f9` | `9165196f` | 07:59 (16:59 KST) | 9 files +1,476/−127 |

**창 운영 실측**: 창 8개 신규 + 재사용 2 + **재배정 1**(verify 원 창이 정지 → sh06 창을 재사용). 창 정지 **2회** — ① Fable 한도 14:12 ② verify 창이 도구 호출 하나에서 10:44~15:4x 정지.

**전체 게이트(gates 팀원 15:40~15:51, master `ea44a1ab`)**: 비테스트 8/8 green · vitest **18,425 passed / 10 failed / 12 skipped**(분모 18,447; 실패 10 = `install-*` 부하 경합 9[격리 실행에서 통과] + `split-tools` F07 플래키 1[진짜]). F07 원인 = `lib/git/split-brief.js#atomicWriteBytes` → `lib/core/file.js:144` `renameSync` EPERM. **이 리포의 전체 게이트는 `npm run ci`** — prebuild·build·check-unused-ratchet 은 없다.

**gotcha 신규**: (116) **`git worktree remove` 뒤 junction 껍데기** — gotcha 113 이 이번 웨이브에서 재확인됐다. 제거 정본은 여전히 `worktree-setup.mjs --teardown`, 재귀 삭제 금지. (117) **창이 한 도구 호출에 수 시간 busy 로 앉아 있을 수 있다** — 그동안 transcript 에 기록이 남지 않고 크로스세션 메시지는 큐에만 쌓인다. 판정은 **transcript mtime + assistant 턴 수**로 하고 `ListAgents` 의 busy/idle 은 근거로 쓰지 마라. 복구 = 오너 Esc 또는 다른 창으로 줄기 재배정(이번 verify 창이 그 사례). (118) **브리프 allowlist 를 글롭으로 쓰면 plan.json 과 어긋난다** — 브리프가 `tests/hooks/auto-team-trigger*.test.js` 같은 글롭인데 `plan.json#affectedPaths` 는 파일 단위라 창이 plan 밖 파일을 커밋했다(f04b 13:3x). 규칙 = 브리프도 plan.json 과 **정확히 같은 파일 목록**으로 쓰고, 창은 **커밋 전마다 `git diff --name-only` ⊆ affectedPaths** 를 대조한다. (119) **리더 지시 교차 금지** — 한 라운드에 한 지시만 내고, 이전 지시를 물릴 때는 **철회를 명시**하라. (120) **이 리포의 전체 게이트는 `npm run ci` 다** — prebuild·build 단계가 없으므로 "prebuild 통과" 를 근거로 쓰면 안 된다. (121) **Windows `renameSync` EPERM 은 확률적이다** — 목적지 파일이 이미 있고 누가 핸들을 쥐고 있을 때 발생하며 부하 시 0.83%. 수리 = `renameWithRetry` 공용화(현재 사본 4곳: `session-store.js`·`lock.js`·`file-lock.js`·`split-brief.js`). (122) **MSYS `sed -i` 는 CRLF 문서의 CR 을 전부 제거한다** — 이 리포의 `.md` 정본은 대부분 CRLF 인데 `sed -i` 로 치환하면 파일 전체가 LF 로 바뀐다. `core.autocrlf=true` 라 **`git diff` 에는 안 보이므로** 눈치채지 못한 채 커밋된다. 문서 치환은 **Edit 도구**나 스크래치패드 + `awk '{printf "%s\r\n", $0}'` 로 하고, 편집 뒤 `tr -cd '\r' | wc -c` 와 `tr -cd '\n' | wc -c` 가 같은지 확인하라(2026-09-15 리더 docs 패스에서 3파일 발생, 즉시 복원).

**Wave 12 정찰 초안 8건(2026-09-15 18:3x~22:4x KST, 리더 artibot-28, 유휴 팀원 investigator×5 + planner, 코드 0)**: `.artibot/split/` 아래 8개 줄기 디렉터리의 `brief-draft.md` — `ca03-nextphase-decide`(100줄) · `nl-activation-numerator-writer`(98) · `sh29-command-hook-carriers`(94) · `route-bound-canonical-model`(86) · `report-generator-recovery-journal`(77) · `team-config-semantics`(52) · `wave11-hygiene-bundle`(49) · `session-store-hygiene`(44). **정찰이 뒤집은 리더 전제 3건**: ① CA-03 의 verdict adapter `warn` 부재는 **기능 선행이 아니다** — `recovery-record` 가 PASS 를 null 로 접어 분류하는 것이고, `ask_human` 쏠림의 진짜 원인은 드라이버가 `state.verifyResult` 를 쓰지 않는 것이다. action→phase 표는 코드에 없어 줄기가 신설한다. ② `route.bound` 의 `selected_model` 결손 **244/249 = 98%**(13:42Z)의 원인은 카탈로그 매처가 아니라 `subagent-handler.js#checkModelPolicy` 가 팀원 이름(`split-artibot-*`)을 정책 키로 풀지 못하는 것이다 — 수리는 bind 측 `subagent_type` 폴백(allowlist 무접촉)이고 ob17·O2 영향 0. ③ SH-03 은 분자만 없는 게 아니라 **예측 측 `command_activation` 도 런타임 미생산**이다. **O8 초안** = (a1) `hook.fired` 신설(디스패치 1회 = 1행, +770행/일 ≈ 3×) · command 는 `intent.detected.fields.command` 확장. **리더 결정 대기 10건**: ca03 4(repair→EXECUTE · PAUSED 표현 · divergent 갱신 · warn 어휘) · sh29 3(`:369` 흡수 · command 직렬 · inventory 철자) · nl 3(힌트 축 포함 · workflow→`/team` · recorder 위치) — nl 브리프의 "93 = it 수" 는 **REFUTED**, 실제 44. **교집합 4쌍(inspector 재계산)** — sh29 ↔ nl `runtime-prompt.js` · sh29 ↔ hygiene `existence-audit.js`(+ test) · ca03 ↔ session-store `engine-state.test.js` · ca03 ↔ report-generator `commands/autopilot.md`(조건부). 정찰이 주장한 team-config ↔ ca03 `config-schema.js` 는 **불성립**(ca03 이 스키마를 선언하지 않는다). plan 때 이 4쌍을 `conflictGroups` 로 묶는다. 원장 실측 오늘 **1,377행**(~340~380행/일).

**다음 할 일**: ① F07 수리 + config 등재 커밋 착지 ② `sync:local` → 호스트 재시작 → 판독기 4종(`verify-rate`·`session-coverage`·`nl-activation-report`·`outcome-census`) 라이브 실행 + 기준 7 프로브 ③ 4.63.0 판단 — **체크리스트 항목 1·3 은 2026-09-15 17:49 완료**(구 원장 2파일 + 리더 백업 삭제, ADR-011 행 done), **항목 4(패키징 회귀)도 완료**(`c88e699d` CI Validate 4종 green + `install-files-smoke` 14 passed/1 skipped) → **체크리스트 3/6**, **항목 2(plugin-local 28행)는 이월**(`migrate-ledger-adr011.mjs` 가 concat 전용이라 재사용 불가, 28행은 `idempotency_key` 0 · 라이브 미포함이라 보존). 잔여 3 = 28행 이월 · 릴리스 순서 준수 · Observe ③④ 재집계 ④ 정리 잔여(locked worktree 6 + verify 창, junction 껍데기 2, `ob17-models-current` 강제 삭제 `-D` 는 오너 승인 O1 로 확정 — 실행만 남음) ⑤ Wave 12 plan — 정찰 초안 8건 + 오너 결정 O3/O5/O7/O8(초안 있음) + 리더 결정 10건을 묶어 처리 → 8줄기 편성(부채 3 = 25% 경계, `team-config-semantics` + `wave11-hygiene-bundle` 병합 검토).

**4.63.0 릴리스 완료 2026-09-17** — master `e92092e5`(= `b7ac9a55` release 커밋 + badge-sync 자동 착지), 태그 `v4.63.0`, 설치본 `sync:local` 완료(`release-check.js` exit 0). **호스트 재시작 필요**(Observe ③④ 라이브 분모 t0 확보), 다음은 **Wave 12 `/split plan`**. 자세한 실행 기록은 아래 §"4.63.0 릴리스 체크리스트" 항목 5.

**오너 결정 기록**: O8 `hook.fired` 어휘 = **a1(디스패치 1회 = 1행, 핸들러 배열 fold)** — 오너 결정 2026-09-17. (O3/O5/O7 은 초안 권고대로 PROCEED, `.artibot/split/plan-wave12-draft.json#_ownerDecisions` 가 로컬 정본.)

## Wave 11 준비 + 리더 정리 (2026-09-15 09:0x~10:0x KST, 세션 artibot-28/89ada2, master = f4555c1c, 코드 변경 0)

**한 줄**: Wave 10 잔여 정리(빈 디렉터리·로컬 브랜치·unlocked worktree)를 끝내고, Observe 판독기 3종을 **처음으로 라이브 원장에 돌려 수치를 확보**했으며, Wave 11 plan 초안(8줄기 + 롤링 1)을 세웠고, 오너 결정 4건은 같은 세션 10:0x 에 전부 권장안으로 확정됐다. 이 세션은 정리·계측·기획만 했고 **코드 변경 0**이다.

**정리 완료(devops 실측)**: 미등록 빈 디렉터리 4개 `rmdir`(`nl-activation-report` · `routing-single-decision` · `scorecard-absent-contract` · `split-ops-remediation`) · 로컬 브랜치 `-d` 6개(위 4 + `autopilot-phase-transition` a88eb5e7 · `routebench-scenarios-live` 9ae3b89d — 전부 origin/master merged, ahead 0) · unlocked worktree 2개 `git worktree remove` + `prune`. 사후 실측: `git worktree list` 9행(master + locked 8) · 브랜치 `worktree-split-artibot-*` 8개 · `.claude/worktrees/` 8개 · HEAD ac721255 불변(정리 시점 09:4x, docs 커밋 f4555c1c 는 그 뒤 착지). run.json `cleanupPending.worktreeDirs` 4개는 전부 처리됐다.

**gotcha 신규**: (113) **`git worktree remove` 는 `plugins/artibot/node_modules` junction 을 남긴다** — exit 0 이어도 디스크에 `plugins/artibot/node_modules`(→ 라이브 `plugins/artibot/node_modules` 를 가리키는 NTFS junction, `scripts/split/worktree-setup.mjs:208` `fs.symlinkSync(source, target, 'junction')`) 껍데기가 남아 뒤따르는 `rmdir` 스윕이 `Directory not empty` 로 실패한다. `find -type f` 는 링크를 세지 않으므로 "빈 트리" 로 오판한다(리더 실수). **정본 제거 수단 = `node plugins/artibot/scripts/split/worktree-setup.mjs <worktreePath> --teardown`** — reparse point 만 제거하고 링크 슬롯에 실디렉터리가 있으면 거부한다(같은 파일 24~27행). 이번에는 옵션 없는 MSYS `rm <link>` 로 끊었고 타깃 무손상이었으나(상위 107 엔트리 · 파일 2,181 · vitest 실행 OK), 같은 파일 헤더 11~12행이 기록한 "junction 을 `rm -rf` 로 지우면 부모로 따라 들어간다 — 부모 957 엔트리가 한 키스트로크 앞이었다" 사고 때문에 **재귀 삭제·`Remove-Item -Recurse` 금지**. 남은 locked 8개 전부 같은 링크를 갖고 있다(리더 실측) → 정리 순서는 `unlock` → `--teardown` → `git worktree remove` → `prune` → `branch -d`(단 `ob17-models-current` 만 `-D` — 빈 커밋 a73eab24 는 의도된 미착지라 merged 판정이 안 선다). (114) **"locked = 창 생존" 은 성립하지 않는다** — 잠금 사유에 적힌 pid 8개가 전부 사망 상태였고(investigator `Get-Process`), WindowsApps `claude.exe` 10개는 Claude Desktop 앱 1개(main 45992)의 자식 프로세스이지 창이 아니다. 반면 `ListAgents` 에는 Wave 10 줄기명을 단 Remote Control 유휴 피어 8개가 idle 로 잡혔다(리더 09:1x) → 창은 데스크톱 앱 내부 세션으로 살아 있을 가능성이 높으나 **`EnterWorktree` 가능 여부는 dispatch 전 미확인**. `[split:reuse]` 성립 여부는 pid·lock 이 아니라 **SendMessage 응답으로 판정**할 것. (115) **docs 커밋도 landing-flow 게이트 대상** — `git push origin master` 직행은 pre-push 훅이 차단한다(f4555c1c 실측). 모든 master 착지는 ci/** 푸시 → 4체크 green → `--ff-only` → push 순서. 리더가 팀원에게 커밋을 지시할 때 처음부터 이 경로를 넣어라.

**Observe 판독기 첫 라이브 실행(investigator 09:30 KST, 원장 1,034행, 세 스크립트 읽기 전용임을 확인한 뒤 실행, 전부 exit 0)**: `scripts/ledger/verify-rate.mjs` — 훅 발화 35(`verify.completed` 140행 · 9세션), self_report 0, **rate 0** · `scripts/ledger/session-coverage.mjs` — `session.ended` 3 / with_receipts 3, **coverage 1.0**, receipt-only 세션 12, disagree 0 · `scripts/evals/nl-activation-report.mjs` — slash-agreement·hint-acceptance 는 0/0 = **UNMEASURED**(분자 writer 부재), `mission.deferral-rate` **259/284 = 0.912**. **t0 정정**: `session.ended` 최초 행이 2026-09-15T00:06:29Z(= 오늘 09:06 KST, 호스트 재시작 시각)이므로 Observe ④ 분모의 t0 는 릴리스가 아니라 **설치본 갱신 + 호스트 재시작** 시점이다. `verify.completed` 최초 행은 09-14T05:21:46Z 로 기존 ③ t0 와 정합. `--help` 는 `verify-rate`·`session-coverage` 에서 exit 2(SH-27 규약).

**4.63.0 체크리스트 대조(investigator)**: 6항목 중 **충족 0** · 부분 1(`install-files-smoke` 14 passed / 1 skipped, `npm run ci` 전체는 미실행) · 미충족 3(구 원장 2파일이 실재 — `.artibot/runtime/ledger.jsonl.pre-adr011` 204,406B · `.git/artibot/ledger.jsonl.live-premerge-20260914` 442,576B / plugin-local ledger 28행은 10일·8세션에 분산돼 있어 "프로브 잔재" 가설은 **기각**, 처분은 오너 몫 / `V5-BACKLOG.md:175` ADR-011 행이 "삭제 대기" 그대로) · 미착수 1(릴리스 순서) · 값 확보 1(체크리스트 6번 자리에는 위 판독기 수치를 인용한다).

**Wave 11 plan 초안**: `.artibot/split/plan-wave11-draft.json`(gitignore). 8줄기 + 롤링 1(`outcome-md-emitter`), 부채 1/8 = 12.5%(`hg09`), `conflictGroups` 3(ob26↔f04b config · sh29↔outcome 는 dispatch-table + README 같은 줄 · sh29↔ob17 은 allowlist 조건부), 창 배정 8↔8. 정찰 초안에 남아 있는 `dispatch-base-forkpoint` 부채 언급은 **낡았다**(096d5897 로 이미 착지). **오너 결정 4건 확정(2026-09-15 10:0x, 전부 권장안)**: W11-Q1 OB-17 D1 incumbent 원천 = **K1 리더 세션 모델** · W11-Q2 OB-17 D2 = **H1 `residency-unknown` 별 코드**(H3 스키마 nullable 보류) · W11-Q3 SH-29 E5 = **(a) skill 만 지금**(command 는 Wave 12 `intent.detected`, hook 은 Wave 12 신규 이벤트) · W11-Q4 outcome 완료 선언 트리거 = **(a) SessionEnd 유도 판정** — 정본 기록은 `ARTIBOT-5.0-DESIGN.md` 부록 0-2 후속(4)(1077~1097행), plan 초안 `_ownerDecisions` 동일. 정본이 이미 답한 12항목은 질문에서 제외했다(OB-26 = 7 은 §5 D12, SH-06 D1~D3 은 §5 C8·§3.4 등).

**원장 시험행 정정**: 리더가 09:0x 디스패처 시험 실행으로 남긴 `test-hc`·`test-hc2` `session.ended` 2행을 09:10 제거했다. 백업 `.git/artibot/ledger.jsonl.bak-20260915-testrows`(1,005행) — 확인 후 삭제 가능.

**다음 할 일**: ① ~~오너 결정 4건 회신~~(확정) → plan 초안의 `parentSession`·`createdAt` 치환 → `/split plan` → dispatch(창 8개에서 `[split:reuse]` 응답 확인) ② ~~V5-BACKLOG 변경분 + 이 NEXT-SESSION 절 커밋(docs)~~ → f4555c1c 착지. 2차 docs(DESIGN 부록 후속(4) + 이 절 갱신) 착지는 별도 커밋 ③ 4.63.0 은 위 체크리스트 미충족 3건 해소 뒤.

## Wave 10 자율 착지 + 창 재사용 (2026-09-14 14:0x~18:3x KST, 세션 artibot-5d/0480e6, master = **096d5897**(배치 11, Wave 10 코드 착지 13/13 완료) — 배치별 SHA 는 `run.json.landings` 정본)

**한 줄**: 오너 `/autopilot` 위임(run.json `delegation`)으로 Wave 10 8줄기 + 롤링 3 + 코드0 1 = 11 착지(배치 9회, 재빌드 0), 창 8개를 닫지 않고 재사용해 롤링 4·정찰 9 를 돌렸다. 상세는 CHANGELOG [Unreleased] "Wave 10 배치 착지". `autopilot-budget-units`(F03+F10)도 배치 10 착지 — 프로브 5/5 false, 예산이 처음으로 실제 집행(라이브 pause 전환 0/2,668). 진행 중: `dispatch-base-forkpoint`(XS 부채, nl-activation 창 3번째 재사용). Wave 11 정찰 9/9 산출.

**선행 발견(P1 실측)**: 설치본 `~/.claude/artibot/` 에 `schemas/` 디렉터리가 4.62.0 까지 한 번도 실린 적이 없어 모든 ledger 이벤트가 `unregistered-event` 로 거부되고 있었다(gotcha 104, `df85f702`). 수정 뒤 라이브 `verify.completed` 가 05:21Z 부터 쌓임(112줄 @08:44Z) — Observe ③ 분모 t0 는 **05:21Z**(4.62.0 재시작이 아니라 설치본 수정 시점).

**gotcha 신규**: (105) **plan.json `affectedPaths` 에 소스마다 테스트 짝을 반드시 넣어라** — 이번 런 리더 누락으로 land ownership FAIL 3회(split-ops 5파일·routing 6파일·autopilot 6파일), 전부 보충 후 PASS. 창의 신규 stem 테스트(`lane-state.test.js`)도 같은 부류. (106) **창 재사용은 된다**: done 창에 `ExitWorktree(action=keep)` → `EnterWorktree(name=split-artibot-<limb>)` — CLI `--worktree` 로 연 세션에서도 성공(6/6). 새 HEAD 는 origin/master 최신(`worktree.baseRef` 미설정=fresh) → 리더가 dispatch 전 origin/master 를 최신으로. 옛 worktree 디렉터리는 창이 핸들을 쥐어 `git worktree remove`·PowerShell 삭제 모두 실패 — 창 종료 뒤 정리(run.json `cleanupPending`). (107) **리더 세션은 유휴 중 창 메시지로 깨지 않는다** — 06:4x~07:5x 1시간 공백(양방향 큐 적체). 대책 = `/loop`(동적) 15분 틱 + 배치 착지는 bg 알림. dispatch 뒤 'started' 가 몇 분 안에 없으면 status-check 로 깨워라. (108) **롤링 줄기의 base 는 forkPoint** — plan.base 는 1차 줄기용. split-ops 착지 뒤 land/dispatch 가 자동 적용(`--base > forkPoint > plan.base`), 단 `{BASE}`·포인터 렌더는 아직 plan.base(부채 `dispatch-base-forkpoint`, XS). (109) **Windows CI autocrlf**: LF 로 커밋된 증거 파일도 Windows 러너 체크아웃에서 CRLF 가 되어 `/[^\x20-\x7E\n]/` 류 검사가 RED — 증거 파일은 `.gitattributes -text` 로 고정(정규식 완화 금지, 거짓 그린 방향). (110) **거짓 그린 실사례(규율 §9)**: Windows 8.3 단축 경로(`HEECHA~1`) vs `git worktree list` realpath 불일치를 테스트가 worktree 미생성 시 early-return 으로 못 봄(autopilot AP-05). (111) 세션 한도(16:00 KST 리셋)로 팀원 4명 사망(fable 검수자 2·opus 팀원 2) — 창들이 "리셋 뒤 재스폰" 으로 자체 복구, 리더는 리셋이 지났음을 알려 대기 시간을 줄였다. (112) 롤링 배정 때 README 훅 카운트 동반은 창 몫(plan allowlist 에 README 2파일 추가) — 리더가 나중에 하면 배치 CI RED.

**오너 결정 대기(정찰 초안에 후보+권장안)**: OB-17 D1 incumbent 원천(K1 권장)·D2 `residency-unknown`(H1 권장) · nl-activation 분자 writer 스토어 · verify 훅 세션 salt · OB-26 `recommendMinSubtasks=7`(§5 D12 를 승인으로 볼지) · SH-29 hook carrier 신규 이벤트 여부 · outcome-md-emitter 결정 9건 · F04(b) OD1~OD5 · SH-06 D1~D5 · plan-md-emitter Important-2(게이트 open 시 호스트 Write 가 훅 렌더를 덮음).

**다음 할 일**: ① budget-units done → land → 배치 10 착지 → 프로브 AP-03/04 false 확인 ② 리더 통합: `sync:local` 재실행(설치본 갱신) · ~~옛 worktree 4+ 디렉터리 정리 · 로컬 브랜치 `worktree-split-artibot-*` 정리(전부 merged) · V5-BACKLOG 행 갱신(OB-21 done 유지, OB-07 numerator, SH-03 계측기 착지, SH-04 F04 기록, SH-07 pricing 기본 true, §3 F06~F09 done, §4 ③④ 라이브 수치)~~ → 2026-09-15 완료(위 절) ③ Wave 11 plan — 정찰 초안 9건(`hg09`·`sh06`·`f04b`·`wire-preintake`·`sh29`·`ob26`·`ob17-switch-reasons`·`outcome-md-emitter`·`verify-completed-producer`) + 부채 `dispatch-base-forkpoint`(→ 이미 착지 096d5897) ④ 4.63.0 릴리스(체크리스트 아래 절).

## v4.62.0 릴리스 + 원장 이관 + v5.0 로드맵 확정 (2026-09-14 12:xx KST, 세션 artibot-16/d2f6a2c2, master = c2f300e3)

**한 줄**: Wave 9 착지분을 4.62.0 으로 출하했고(기능 코드 0), ADR-011 원장 1회 이관을 실행했으며, `/ultraplan` 으로 v5.0 GA 로드맵(Wave 10~13)을 확정해 오너 결정 4건을 받았다. **다음 세션 첫 일 = 호스트 재시작 확인 → `/split plan` Wave 10(8줄기 + 롤링 5)**.

**전제 정정(이 절이 이긴다)**: 위 Wave 9 절과 핸드오프의 "플러그인 캐시 4.59.0 라벨 → 오너 `claude plugin update`" 는 **원인 오판**이다. 캐시 7개 version dir 의 package.json 은 전부 4.61.0 이었고(00:47 일괄 미러), 라이브 `verify.completed`·`session.ended` 0 의 진짜 원인은 **v4.61.0 태그(7dd14049) 뒤 HEAD 까지 52 files +8,902/−139 가 미릴리스**였던 것이다(설치 경로 `dev-verify-gate.js` 에 `recordUnmeasuredDenominator` 0건 / 리포 3건, risk 렌즈 + critic 독립 실측). 4.62.0 + `sync:local` + **호스트 재시작**이 Observe ③④ 분모의 t0 다.

**이 세션 한 일**:
1. L0 `tests/supervisor/v11-status-mapping.test.js` SKIP_DIRS 에 `_benchmarks`·`_reports` 추가(`ba7d29bb`) — 전체 vitest 유일 실패(환경 오탐) 해소. 단독 11/11.
2. L2 ADR-011 원장 이관(12:31 KST): 레거시 `.artibot/runtime/ledger.jsonl` 349행 + 라이브 `.git/artibot/ledger.jsonl` 389행(선존재 함정 — 옆으로 옮겨 마지막 `--worktree` 입력) → 738행, lineCountMatch true, sha256 `a9f35e0d…`, `readLedgerCensus` duplicate 0, Check 8 **pass**(journal 28 · projection 2,890B). 구파일 `ledger.jsonl.pre-adr011`(349행) + `ledger.jsonl.live-premerge-20260914`(389행) 보존 — 삭제는 다음 릴리스 체크리스트. spawns 는 레거시 파일 부재 → 이관 대상 없음(공유 125행). 절차 5(라이브 확인: 창 2개 프롬프트 → session_id 2종)는 **미실행**.
3. L1 v4.62.0 릴리스(`c2f300e3`, 태그 v4.62.0): lockstep 10파일 11항목 + CHANGELOG `## [4.62.0]` 행동 변화 고지 4항 + README Version 줄. release:check PASS, `npm run ci` exit 0(vitest 682 files / 17,365 passed / 12 skipped / 0 failed). 4.62.0 노트 ③ = 감사 F01 임시 경고(`--worktree` REPORT 전 결과 브랜치 병합·백업).
4. `/ultraplan` 산출: PRD `docs/PRD/v5-ga-roadmap-audit-fold-20260914.md`(git 밖) · ADR-012 · `docs/PRD/.plan-state.json` 40 tasks. 렌즈 3인 1차 스폰은 세션 한도로 전원 사망(01:38Z) → 계정 전환 후 재스폰. critic H4·M9·L8 전부 반영.

**오너 결정 확정 4건(11:5x, 전부 권장안)**: E1 감사 결함은 로드맵 ID 선행 불변식이면 로드맵 산입 + V5-BACKLOG 비고에 F 번호 · E2 Observe ⑤ Existence Audit Shadow 이월(종료는 ①②③④) · E3 RouteBench B(스크럽 코퍼스 + 소비 게이트) · G1 v5.0 GA = GA-02 기전 GA 만, GA-01·GA-03(WP02) 은 v5.1.

**Wave 10 편성(8창, 로드맵 6 + 부채 2, 롤링)** — 정본은 ADR-012·PRD §설계:
| 창 | 줄기 | 핵심 | 초안 |
|---|---|---|---|
| 1 | autopilot-phase-transition | F01 결과 보존 → F02 `nextTarget()` 추출(engine.js 순증 0), session v3 | 없음(청사진 1·2 승격) |
| 2 | routing-single-decision | F04 2단계(기록→전환) + F05 effort identity(구 파일 병행 + 만료 게이트 + GC) | 없음(청사진 4 승격) |
| 3 | split-ops-remediation | addendum a/b/c + F06 pointer + F07 잔여 + F08 문구; `split-dispatch.js` 소유 편입 | 96줄 ✓ 재작성 |
| 4 | economics-coverage | session-end-fold → pricing-default-on(같은 창 순차) | 65 ✓ · 68 ✓ |
| 5 | scorecard-absent-contract | A′ + selected 문구(:152/:295/:371) + observed_model 행 | 76 ✓ |
| 6 | verify-numerator-rate A | 판독기만, **team.md 무접촉**(verify.md:56 규약 기존재) | 80 ✓ |
| 7 | nl-activation-report | Observe ① 분모 `mission.deferral-rate` | 68 ✓ |
| 8 | guard-l2-followups | L2 잔여 2 + 정적 스캔 카탈로그, 규칙 id 불변 | 145 ✓ |
롤링: F09(batch-landing 단독) → routebench-live(B) → plan-md-emitter(창 2 뒤, tasks.js 뮤테이터) → F03+F10(창 1·8 뒤) → OB-17 `models.current` 1줄. 겹침 0 은 critic 이 파일 단위 교집합으로 재검증(team.md 1건 → 제거).

**gotcha 신규**: (99) **`indexArtifacts({kind:'adr'})` 를 이 리포에서 부르지 마라** — `.artibot/adr/INDEX.md` 수기 정본(B2 재번호 표)이 자동 표로 덮이고 ADR-011 이 legacy 로 찍힌다. `git checkout` 으로 복원했다. (100) **"설치본 미갱신" 은 먼저 `git diff --shortstat <tag>^{commit} HEAD` 로 미릴리스 여부부터 재라** — 캐시 라벨(dir 이름 4.59.0)과 내용(4.61.0)은 다르다. (101) **플러그인은 split worktree 를 만들지 않는다**(`split.md:274`, `SKILL.md:96`) — gotcha 94 는 forkPoint 기록 + 절차로만 닫힌다. (102) 첫 스폰 팀원 3인이 동시에 세션 한도로 죽으면 같은 이름으로 재스폰하면 된다(`-2` 접미가 붙는다). (103) **릴리스 순서는 `ci/**` 푸시 → CI green → master → 태그다.** 태그를 master 착지 전에 먼저 밀면 `release.yml` 의 badge-sync 가 옛 `origin/master` 기준 브랜치를 만들어 fast-forward 가 실패하고 이슈가 열린다(#120 실발생, 2026-09-14 v4.62.0 — 로컬 동등 커밋 `f52b0a98` 로 해소). `git push -u origin HEAD:refs/heads/ci/…` 는 `-u` 가 로컬 `master` 의 upstream 을 그 ci 브랜치로 바꿔버리니 절대 `-u` 를 쓰지 마라. (104) **설치본에 `schemas/` 디렉터리가 4.62.0 까지 한 번도 실린 적이 없었다** — `install.sh#install_hooks`/`install_marketplace_mirror`/`install_plugin_cache` 와 `install.ps1` 의 3개 동형 함수가 `hooks`·`scripts`·`lib`·`output-styles` 만 복사하고 `schemas` 를 빠뜨렸다. `lib/runtime/event-writer.js#getAllowlist()` 가 `schemas/ledger-events.allowlist.json` 을 못 찾아 빈 허용목록 `{}` 로 폴백 → `session.ended` 포함 **모든 ledger 이벤트가 unregistered-event 로 영구 거부**되고 있었다(WIP 이슈가 아니라 릴리스마다 반복되는 구조적 결함). Wave 9 `session-end-vocab` 줄기가 코드를 착지시켜도 설치본이 절대 못 받는 이유가 이것 — "재시작하면 분모가 쌓인다"던 이전 절 전제(line 9)가 **틀렸다**. `df85f702` 로 3개 설치기 함수 + 회귀테스트(`install-files-smoke.test.js`) 수정, `sync:local` 재실행 후 설치본 `getAllowlist()` 39종·`session.ended`/`verify.completed` 등록 실측 확인 완료. **다음에 새 `schemas/*.json` 을 추가할 때 이 3개 함수(및 ps1 동형)에 새 파일명을 나열할 필요는 없다** — 디렉터리 단위 복사라 자동 포함된다.

**다음 할 일**: ① ~~호스트 재시작 후 라이브 확인~~ → **완료(2026-09-14, 세션 continuing artibot-16)**: 재시작 없이도 원장 실측으로 근본원인 확정 — `session.ended` 라이브 0·`ledger.rejected(unregistered-event)` 1건 발견 → gotcha 104 의 패키징 버그가 원인, `df85f702` 로 수정·재검증 완료. **호스트를 아직 재시작하지 않았다면 재시작 후 프롬프트 1개로 `session.ended`/`verify.completed` 라이브 ≥1 재확인은 여전히 유효한 절차 5**(이번엔 통과할 것으로 기대되지만 실측 전까지는 미확인). ② L5 V5-BACKLOG 갱신은 이전 세션에서 완료. ③ `/split plan` Wave 10 — 브리프 승격 3건(창 1·2·3) 먼저, stem 테스트 allowlist 선등록, 시작은 한도 리셋 직후. ④ Observe 판정은 4.63.0(Wave 10) 뒤 라이브 ≥1릴리스 — **이번엔 패키징 버그가 고쳐졌으니 실제로 분모가 쌓일 가능성이 높다**.

### 4.63.0 릴리스 체크리스트 초안 (2026-09-14, 실행은 실제 릴리스 세션에서 — 지금은 초안만)

**설치본 실측 메모 (2026-09-17 릴리스 세션, gotcha 100 보강)**:
(a) **`sync:local` 은 `~/.claude/plugins/cache/artibot/artibot/*/` 의 `.claude-plugin/plugin.json` 을 갱신하지 않는다 — `package.json` 만 덮는다.** 실측: 캐시 7개 dir 의 `package.json` 은 전부 `4.63.0` 인데 `plugin.json` 은 dir 이름과 같은 옛 버전(4.51.0 ~ 4.59.0, `4.50.0` dir 은 파일 자체 부재)이고 mtime 이 2026-08-28 ~ 2026-09-11 로 오늘 무접촉이었다. **캐시 버전 판정은 `package.json` 기준으로 하라** — `plugin.json` 이나 dir 이름으로 판정하면 "설치본이 낡았다" 는 오판이 나온다(gotcha 100 이 말한 "라벨 ≠ 내용" 은 `package.json` 에서만 참이다). 직접 설치본 `~/.claude/artibot/package.json` 은 `4.63.0` 으로 정상 갱신됐다.
(b) **marketplace 미러 `~/.claude/plugins/marketplaces/artibot/` 는 `sync:local` 소관이 아니다** — `claude plugin marketplace update artibot` 이 갱신한다(AGENTS.md §8 명시). 2026-09-17 기준 그 미러의 artibot 항목은 여전히 **4.59.0** 이고 **이번 세션에서 실행하지 않았다**(미실행 — 필요 판단은 오너 몫). 참고로 설치본 `lib/core/model-catalog.js` 의 sonnet id 는 직접 설치본·캐시 7개 dir 전부 `claude-sonnet-5` 이지만 8개 파일 mtime 이 모두 2026-09-15T08:46:59Z 라 **이번 sync 가 넣은 것이 아니라 09-15 sync 가 이미 넣어 둔 값**이다.

- [x] **구 원장 파일 삭제 — 완료 2026-09-15 17:49**(ADR-011 절차 ⑤, 오너 결정 O4): `.artibot/runtime/ledger.jsonl.pre-adr011`(204,406B, 349행) · `.git/artibot/ledger.jsonl.live-premerge-20260914`(442,576B, 389행) · 리더 백업 `.git/artibot/ledger.jsonl.bak-20260915-testrows`(1,005행) 3개 제거. gates 실측 — 라이브 포함 검사 NOT-in-live **0 · 0 · 2**(예외 2행은 의도적으로 제거한 `test-hc`·`test-hc2` 시험 행), 삭제 전후 라이브 원장 불변, 손실 카운터 0.
- [ ] `plugins/artibot/.artibot/runtime/ledger.jsonl`(28행, 7,469B) — **이월(2026-09-15)**. "프로브 잔재" 가설은 **기각**됐다(10일·8세션에 분산). 이관 스크립트 `migrate-ledger-adr011.mjs` 는 **concat 전용**이라(dry-run·append·dedupe 없음) 그대로 쓸 수 없고, 이 28행은 `idempotency_key` 0 · 라이브 원장 미포함이라 **보존**한다. 처분은 다음 릴리스.
- [x] **ADR-011 행 갱신 — 완료 2026-09-15**: `V5-BACKLOG.md` §3 의 ADR-011 행 status 가 `**done(이관) / 삭제 대기**` → **`done`** 이 되고 삭제 실측이 evidence 에 들어갔다(행 위치는 :173 이 아니라 현재 **:177**).
- [x] **패키징 회귀 재확인 — 완료 2026-09-15**: 항목 원문이 세운 조건("`df85f702` 가 `install-files-smoke.test.js` 에 회귀 가드를 넣었으므로 `npm run ci` 통과가 곧 충족 증거")을 그대로 충족했다. 근거 = `c88e699d` 의 **CI Validate 4종 green**(`npm run ci` 에 `validate-install` 포함, 리더 `gh run list` 18:3x 실측) + 로컬 `tests/firewall/install-files-smoke.test.js` **14 passed / 1 skipped**(gates 15:33). 즉 `schemas/ledger-events.allowlist.json` 실재 단언이 CI 에서 돌았다는 뜻이고, **신규 머신·sandbox HOME 설치 스모크를 따로 돌린 것은 아니다**.
- [x] **릴리스 순서 준수 — v4.63.0 완료 (2026-09-17)**: `ci/release-4.63.0` 푸시 → CI green → master ff → 태그 (gotcha 103, `-u` 금지). 순서를 지켰고 **#120 유형 badge-sync ff 실패는 재발하지 않았다**(`gh issue list --state open` 0건). 실행 기록(전부 UTC 실측) — 릴리스 커밋 SHA: **`b7ac9a55`**(선행 docs 커밋 `5719abf9`) · `ci/**` 푸시 시각: **00:37:39Z**(브랜치 `ci/release-4.63.0`, 착지 후 원격 삭제) · CI green run id·시각: **35167319201 CI success 00:46:00Z** + **35167319200 Plugin Validation success 00:38:03Z**(master 재검증 **35168050267 success 00:56:43Z**) · master ff SHA·시각: **`b7ac9a55`**, ff **00:47:56Z** / push **00:48:33Z** · 태그 `v4.63.0` 푸시 시각: 생성 **00:48:41Z** / push **00:49:14Z**, `release.yml` run **35168091056 success**(잡 3/3 — Validate before release · Create GitHub Release · Sync README badges). badge-sync 브랜치 `ci/sync-badges-v4.63.0`(`e92092e5`, 4 files +5/−5)은 **자동으로 master 에 착지**했고 PR 0건 — 그 커밋이 `qualityMetrics.tests` 17,377 → **18,504** 와 문서 산문 3곳을 동기화했다(CI 로그 실측 `Test Files 710 passed / Tests 18,463 passed · 41 skipped (18,504)`).
- [ ] Observe ③④ 라이브 분모 재집계 — **부분(2026-09-16 18:00 KST, 리더 재측정 = investigator 17:48 측정과 일치)**: ③ `verify-rate.mjs --cwd .` → verify.completed 356행 / hook 발화 89 / 18세션, `ids.measured` 0 · `self_report` 0 · `firings.measured_rate` 0(분모 = 전 기간 89 발화). ④ `session-coverage.mjs --cwd .` → session.ended 5 / with_receipts 5 = **1.00**(전 기간, 5행 모두 09-15 09:06~11:10 KST). t0 = 재부팅 2026-09-16 01:31 KST 이후(`--since 2026-09-15T16:31:52Z`) → ended 0 / with_receipts 0 / coverage null, verify-rate lines.total 0 — 재부팅 뒤 라이브 분모 **0**. `outcome-census.mjs` → missions 88 / declared 0 / by_block_code `{}`(원장에 `mission.completed` 0행이라 설계상 null, 핸드오프 기대 STATE_ROW_ABSENT 미출현). 기준 7 "라이브 measured ≥1" 은 편집 턴 부재로 구조적 0(`dev-verify-gate.js` `getChangedFiles()` 0 → return) — 이 줄 편집 뒤 Stop 은 `unmeasured`(`deterministic-source.js#deterministicLayerFrom` stale 분기, 핀 해시 `f51a647bdd7d` 로 확정) — **절차 교정(investigator 18:1x)**: 핸드오프의 "npm test → 편집 → Stop" 순서는 F1(TTL 없음, 결과 timestamp ≥ 마커 mtime) 때문에 100% stale. 올바른 순서 = **Edit 도구 편집 → `npm test`(스크립트 경유만 `runtime/last-test-result.json` 갱신, `npx vitest` 직접 호출은 안 씀) → 추가 편집 없이 Stop**, 그리고 fingerprint(`HEAD|정렬된 changed-set`)가 직전 발화와 달라야 재발화. **기준 7 충족(2026-09-16 18:19:56 KST, 리더 실측)**: 교정 순서(Edit → `npm test` 710 파일/18,492 passed/0 failed → 커밋 a3da15fa 로 HEAD 이동 → Stop)로 deterministic 층 `pass`(evidence 1) → `verify-rate.mjs` `firings.measured` **1** / hook 92, `ids.measured` 1, `measured_rate` 0.0109(18:20:05 측정). **신규 차단(핸드오프 누락, 해소)**: `tests/hooks/route-observe-pre.test.js` `HEAD_ABSENT_RECEIPT.mission_id` 날짜 고정 픽스처가 09-16 부터 결정적 실패(1 failed / 53 passed 단독 재현) → 수리 전 `npm test` red. 미확인: 이 편집 뒤 Stop 이 measured 로 잡힐지.



## Wave 9 착지 (2026-09-14, 세션 artibot-17/cdcd06, master 3ba981eb)

**Wave 9 착지 (split-68e984w9, 8창 1 wave, 8/8줄기)**: base `a81ee154` → p1 **`18ac5644`**(avoided-switch-fold · routebench-b4-agenttype · split-ops-dispatch-land) → p2 **`f1f8311e`**(session-end-vocab · resume-contract-dr02) → p3 **`3ba981eb`**(guard-command-position · review-md-writer · verify-gate-wiring). `git diff --shortstat a81ee154 3ba981eb` = **44 files +8,800/−112**(2026-09-14 10:3x 실측). 줄기별 8개 diff 의 합이 배치 합계와 정확히 일치한다 — 소유권 겹침 0 의 사후 확인. 랜딩 3배치 전부 rebuild 0, landCheck 8/8 `7/7 PASS`.

| 줄기 | done SHA | 배치 | 파일 | 핵심 (1줄) |
|---|---|---|---|---|
| avoided-switch-fold | `c158a718` | p1 | 4 files +493/−5 | `routing-scorecard.js` Avoided Switch fold + `scorecard/index.js` export — OB-21 **done**, §4 ② 첫 값 `route.selected` 102 중 12 = **11.8%** |
| routebench-b4-agenttype | `1fbe6961` | p1 | 5 files +260/−25 | `routebench.mjs` B4 가 `routeModel` 에 `input:{agentType}` 공급(오너 결정 ③ 이행, lib 무변경) — SH-25 후속 done, `baselines_sha256` 변동 |
| split-ops-dispatch-land | `2fc59540` | p1 | 5 files +558/−14 | `split-dispatch.js` 완료줄기 선제외 + `land.mjs` 설정 파일 핀 테스트 나열 — gotcha 91·92 대응, §3 부채 done |
| session-end-vocab | `5b2f8b5e` | p2 | 3 files +380/−5 | allowlist `session.ended` 1항목(총 **39**) + `session-end.js#recordSessionEnded` — §4 ④ **분모** 착지(라이브 0, 설치본 미갱신) |
| resume-contract-dr02 | `2df68903` | p2 | 6 files +1,875/−1 | `resume-controller.js` + `lane-reconcile.js` 신설(**report-only**) + `commands/resume.md` — SH-13 **in-progress 유지**(apply 는 후속) |
| guard-command-position | `10cb53ff` | p3 | 11 files +1,925/−57 | `lib/core/command-segments.js` 신설로 명령 위치 앵커 — 언급 8래퍼 0/39, 실행형 양성 손실 0(L1 490→476, 손실 14 전부 언급형), PARITY 38→50, 최악 35.0ms/40,962B — §3 부채 done |
| review-md-writer | `15af93e2` | p3 | 4 files +1,948/−5 | `lib/review/review-artifact.js` + `_review-stop-record.js` 배선 = review.md 왕복 실증 — SH-02 **in-progress 유지**(plan/outcome emitter 0) |
| verify-gate-wiring | `de8d238a` | p3 | 6 files +1,361(삭제 0) | Stop 훅 `dev-verify-gate.js` 분모행 + CLI `record-verify.mjs` 분자행(결정 L-3) — OB-07 **in-progress 유지**(호출자 ≥1 충족, 라이브 분모 0) |

**V5-BACKLOG 진행률**: §1 합계 **39% → 40%**(done 39 → 40, Observe 18 → 19). status 가 바뀐 로드맵 항목은 **OB-21 단 1건**이고 나머지는 evidence 만 갱신했다. done 으로 올리지 않은 것 4건 — OB-07(호출자는 생겼으나 라이브 분모 0) · SH-02(review.md 1경로만) · SH-13(report-only 만) · SH-16(Wave 8 부터 유지). §3 부채는 2건 done(guard-command-position · split-ops-dispatch-land) + 신규 행 3건 추가(guard L2 잔여 2 · 정적 스캔 4번째 카탈로그 · split 운용).

**운영 사건 2건**:
1. **팀원 세션 한도 — 8창 동시 사망**. 2026-09-14 01:35 KST 에 8창 전부의 opus 팀원이 "session limit · resets 2:30am" 으로 동시에 죽었다. 산출물 유실 0 — 각 창이 wip 트레일러로 보호했다(gotcha 81). 리더가 상태를 확인한 것은 09:05(창 idle 약 7시간 30분)이고, 8줄기 done 보고는 09:16~09:59 에 몰렸다. 원인은 계정 단위 한도로 **추론**한다(호스트 계측 없음).
2. **plan base ≠ worktree 분기점**. plan base `7dd14049` 와 worktree 분기점 `a81ee154` 가 docs 2커밋만큼 달랐다. `land.mjs:115` 가 `plan.base..branch` 를 diff 하므로 그대로 두면 모든 줄기의 소유권 검사에 무관한 6파일이 누출될 예정이었다. **8개 worktree HEAD 가 전부 `a81ee154` 이고 줄기 커밋 0** 임을 실측한 뒤 plan·run 의 base 를 옮기고 `planBaseOriginal` 을 보존했다(잡아낸 것은 session-end 창). 또 `dispatch.mjs` 는 `brief.md` 만 복사하므로 `leader-addendum.md` 는 리더가 수동 복사했다(guard 줄기).

**리더 인용 오류(전부 창이 정정)**: ① 설계 "§36" 인용 — §36 은 delegation 한도 행이고 Avoided Switch 원문은 **§38**(`MODEL-SWITCHING-SCORECARD.md` "38. Avoided Switches도 성능이다"); 설계 `:479` 가 §36·§38·§37·§39 를 한 행으로 묶은 탓이다(V5-BACKLOG OB-21 출처 정정 완료) ② `fable.allowlist` "8종" → 정본 **10** ③ 스캐너 위치를 잘못 지목(정답 `safety.test.js`) ④ verify CLI exit 규약을 브리프 문구로 줬으나 정답은 **SH-27 선례**(사용 오류 exit 2 · 기록 실패 exit 0 `recorded:false`) ⑤ `lib/supervisor` 를 L1 로 봤으나 **L2** ⑥ `LANE_OPS_STATES` 위치 = `contracts.js:122-132` ⑦ "같은 길이 공백" 필러 지시가 `$` 앵커 핀을 반전시킴 → `@` 로 정정 ⑧ review `based_on` 2멤버 ⑨ `handleStop` 은 동기 ⑩ `run.json` "landed" 어휘(리더가 덮어씀). 더해 게이트 FAIL 3건 — ownership FAIL 1(avoided: `index.js` export 3줄 + stem 테스트 신규가 리더 plan 에 없었다 → allowlist 추가) · citations FAIL 2(`split.md:169` · dr02 인용 2줄, 둘 다 문구 수정 재커밋).

**gotcha 신규**: (94) **plan base 는 worktree 분기점이 아니다** — `/split plan` 이 base 를 박은 뒤 master 가 전진하면 `land.mjs` 의 `plan.base..branch` diff 에 남의 커밋이 섞여 소유권 검사가 거짓 위반을 낸다. 창을 열기 전에 `git -C <worktree> rev-parse HEAD` 8개를 재고, 전부 같고 줄기 커밋이 0 이면 base 를 그 값으로 옮겨라(`planBaseOriginal` 보존). (95) **`dispatch.mjs` 는 `brief.md` 만 복사한다** — `leader-addendum.md` 를 쓴 줄기는 리더가 수동 복사하지 않으면 창이 addendum 없이 착수한다. (96) **팀원이 계정 한도로 죽어도 창은 살아 있다** — 8창 전부의 팀원이 동시에 죽었지만 wip 트레일러 덕에 산출물 유실은 0 이었다. 유휴 신호를 "착수 실패" 로 읽지 말고 창에 물어라. (97) **줄기가 새로 만드는 stem 테스트도 plan allowlist 에 미리 넣어라** — Stop 게이트는 `<stem>.test.js` / `<stem>-<suffix>.test.js` 만 커버로 인정하는데(접두형 미인정), 줄기가 추가할 파일은 리더 plan 작성 시점에 없어 빠지기 쉽다. Wave 9 에서 avoided·verify 두 줄기가 ownership FAIL 로 드러났다. (98) **레인 상태 어휘는 `LANE_OPS_STATES` allowlist 안에서만 써라** — `run.json` 에 `"landed"` 를 쓰면 `readLaneOpsState` 가 unknown 을 돌려주고 DR02 의 reconcile 이 전 레인을 `reconcile:ops-state-unknown` 으로 읽는다. 착지 후에는 `lane-state.mjs <limb> done`(결정 L-4).

**오너 결정 후보 6건(Wave 10 전에 닫으면 좋음)**:
1. **RouteBench 시나리오 A/B/C** — `routebench-scenarios-live/brief-draft.md` 가 3안을 놓았다. 시나리오 2건이 `fixture-pending` 인 상태를 어떻게 풀 것인가.
2. **Canary 진입 판정** — guard 부채가 닫혀 선행 조건이 바뀌었다. §3 의 Canary 선행 항목 잔여를 다시 세야 한다.
3. **verify CLI `source=supervisor`** — `record-verify.mjs` 의 호출 주체 표기.
4. **store `state_version` 17 vs 원장 `state.updated` 3** — 두 수가 다르다. 어느 쪽이 정본인지 미결.
5. **review revision 승계** — 설계 §7.2 결정. store 중첩 `intent.revision` · 체크포인트 최상위 `intent_revision` · 원장 `plan_revision`(공급 0) 3분기.
6. **`metric()` absent 계약 A/A′** — `scorecard-absent-contract/brief-draft.md` 가 A′ 권장(`absent:0` + `routing.tier_comparability` 행). 지금은 models 없는 영수증이 과반이면 throw(KNOWN DEFECT 핀 `routing-scorecard.js:504-517`).

**Wave 10 후보 = 보존 7 + 작성 중 1**(`.artibot/split/*/brief-draft.md`, 2026-09-14 09:2x~10:0x 정찰 산출 — Glob·`wc -l` 실측 10:4x):

| 초안 | 줄 | 성격 |
|---|---|---|
| `scorecard-absent-contract/` | 76 | avoided-switch-fold 소유 밖 후속 ③ · `metric()` absent 계약 |
| `session-end-fold/` | 65 | Observe 종료 조건 축 ④ fold · 커버리지 ≥95% |
| `routebench-scenarios-live/` | 91 | SH-25 후속 · **오너 결정 1건 필요** |
| `split-ops-base-addendum/` | 96 | 부채 · split-ops-dispatch-land 후속 a/b/c |
| `resume-contract-apply/` | 218 | Canary · SH-13 후속 · CA-09 · §51 step 10 |
| `verify-numerator-rate/` | 80 | OB-07 후속 (2)(6)(7) 통합 |
| `plan-outcome-emitters/` | 91 | Shadow · SH-02 잔여 / OB-07 / SH-20 / CA-13 선행 (10:07 부모 보존) |
| `guard-l2-followups/` | — | **작성 중**(guard 창 investigator, 리더 보존 예정) — 10:4x 기준 디렉터리 미생성 |

> **경위(숨기지 않고 기록)**: followups-wave9 는 초안을 7건으로 적었으나 10:3x 실측 시점에 `guard-l2-followups/`·`plan-outcome-emitters/` 둘 다 디렉터리가 없었다. `plan-outcome-emitters/` 는 그 직후(10:07 작성분이 10:4x 재실측에서 확인) 부모가 보존했고, `guard-l2-followups/` 는 **아직 작성 중**이다. 또 `split-ops-base-addendum/` 은 followups 에 이름이 없는 추가 산출이다. guard L2 후속 내용 자체는 브리프와 별개로 V5-BACKLOG §3 신규 행 2개(L2 잔여 2건 · 정적 스캔 4번째 카탈로그)에, plan/outcome emitter 후속은 SH-02 비고에 옮겨 두었다.

**다음 할 일**: ① **worktree 8개 + 로컬 브랜치 8개 정리** — `git worktree list` 9행(부모 + 8, 전부 `locked`), `git branch --list "worktree-split-artibot-*"` = 8(2026-09-14 10:3x 실측). Wave 8 선례대로 `git worktree remove` 실패 시 PowerShell 에서(gotcha 93). ② **전체 vitest** — 창이 전부 닫힌 뒤 1회, 리포 전체 수치로. ③ **실 원장 이관** `scripts/ledger/migrate-ledger-adr011.mjs`(선존재 exit 3) + `.pre-adr011` 정리 — 파일 0건은 "삭제 완료" 가 아니라 이관을 안 돌려서 생긴 적이 없는 것이다(V5-BACKLOG §3 in-progress). ④ **오너 `claude plugin update`** — Wave 9 의 라이브 0 세 건(`verify.completed` 분모 · `session.ended` 분모 · review.md 경로)이 전부 설치본 갱신을 기다린다. 갱신 후 §4 ②④ 재집계. ⑤ 릴리스는 이번 웨이브에서 **의도적으로 미실시**.

## Wave 8 착지 + 정리 완료 + v4.61.0 준비 (2026-09-14, 세션 artibot-17/cdcd06, master 34940d2b)

**Wave 8 착지 (split-68e984w8, 8창 1 wave, 8/8줄기)**: 착지 순서 base `a40b8448` → p1 **`e9e24e2e`**(checkpoint-store-dr01 · plugin-manifest-agents) → p2 **`34b6dbf6`**(pricing-unify) → p3 **`b906264a`**(context-receipt-cx02) → p4 **`9300568e`**(intent-md-generator · routebench-baseline · verdict-verify-writer + README 카운트 동기화 `c23eb5c4`) → p5 **`ee86a639`**(human-resolved-writer) → docs **`34940d2b`**(V5-BACKLOG 39% + CHANGELOG [Unreleased] Wave 8 절). `git diff --shortstat a40b8448 ee86a639` = **74 files +14,989/−277**(리더 실측, 2026-09-13 23:4x). 창 운영: 21:4x 에 창 8개 전부 사망 상태에서 5창 재개설(`claude --worktree` 가 기존 worktree 를 재사용함을 실증) → dispatch 재발행 → 5줄기 착지까지 약 65분(21:57 포인터 → 22:57 p5).

| 줄기 | done SHA | 파일 | 핵심 (1줄) |
|---|---|---|---|
| checkpoint-store-dr01 | `40a8d21d` | 11 files +1,996 | `lib/checkpoint/{checkpoint-store,checkpoint-service,checkpoint-validator}.js` + `adapters/` 신설, `contracts.js#validateCheckpoint`, 불변성 게이트 — SH-21 DR01 done, **DR02 미착수** |
| plugin-manifest-agents | `007b527b` | 7 files +391/−20 | `plugin.json#agents` 28→30(auditor·investigator) + `tests/ci/agents-manifest-parity.test.js` 패리티 게이트, "28 agents" 산문 5파일 정정 — §3 부채 1건 done |
| pricing-unify | `d6cccd0c` | 8 files +1,156/−82 | `lib/core/model-catalog.js` 단일 가격표를 usage-receipt·cache-roi 가 읽고 `pricing-parity.test.js` 가 4소비처를 한 표로 고정 — SH-07 done(5.1 계수 실측 잔여) |
| context-receipt-cx02 | `fc21e99e` | 10 files +2,029/−81 | `context-pressure.js`(호스트 `context_window.max_tokens` 없으면 null, 카탈로그 폴백 제거) · `context-receipt.js` · `rehydration.js#reportContextReceipt` + PostCompact 배선 — **SH-16 in-progress 유지**(필수 10키 중 6만 채움 → 라이브 발행 0 은 구조적) |
| intent-md-generator | `7d75031a`(1차 done `17f3e87c`) | 10 files +2,252/−42 + 핀 갱신 2 | PreToolUse `Write\|Edit` 훅 `intent-observe-pre.js`(stage-② S1 → `mission.created` + `missions/<id>/intent.md`, stdout 바이트 불변 3케이스) + `artifact-lifecycle.js#apply` 게이트 3 writer — SH-01 done, 베이스라인 created/(created+deferred)=**20/243=8.23%**(배포 전) |
| routebench-baseline | `560d1bce` | 6 files +2,221 | `scripts/bench/routebench.mjs` 오프라인 채점 러너 + `baselines.{json,schema.json}` B0~B6 + `scenarios.schema.json` 선택 `agentType` — SH-25 done |
| verdict-verify-writer | `7298bc34` | 11 files +3,443/−10 | `lib/review/{verdict-writer,claim-audit-writer}.js` · `lib/verification/verify-writer.js` + SubagentStop 배선 `_review-stop-record.js` — OB-06 done, **OB-07 in-progress(런타임 호출자 0)** |
| human-resolved-writer | `c20ca01f` | 5 files +1,475/−29 | `human-asked-record.js#recordHumanResolved`(kind 3, 스킵 5, 3,072B 사전검사) + CLI `scripts/ledger/record-human-resolved.mjs` + project.md 규약 7줄 — SH-27 done, 호출 주체 아직 0 |

**p4 1차 not-green 원인**: 1차 `ca0f0da7` 에서 `tests/hooks-schema-shape.test.js` 6b `PRETOOLUSE_INTENT` 누락 + 지문 불일치(intent 가 추가한 hooks.json 슬롯) 2건. 줄기가 `7d75031a`(`WRITE_TOOLS` 4종, 지문 `4e0039e6…`) 로 수리 → 2차 초록. **리더 plan 결함**: 그 핀 테스트가 plan allowlist 에도 표적 스위트에도 없었다 — land 의 `git merge-tree` 와 표적 스위트는 **파일 간 핀**을 못 본다.

**V5-BACKLOG 진행률**: §1 합계 **33% → 39%**(done 35 → 39 = SH-01·SH-25·SH-27·OB-06 추가, Shadow 3 → 6). done 으로 올리지 않은 것 3건 — SH-16(writer 착지, 라이브 발행 0 구조적) · SH-02(intent.md 만, review/outcome.md 핸들러 실행 0) · OB-07(verify.completed writer 착지, 런타임 호출자 0).

**정리 완료(2026-09-13 23:3x~23:4x, HANDOFF 원문)**: worktree 8개 전부 제거(`.claude/worktrees`·`.git/worktrees` 비어 있음, 부모 `node_modules` 107 무사) · 로컬 브랜치 `worktree-split-artibot-*` 20 + `docs/wave8-*` 2 + `tmp/wave8-p4-preview` 삭제 · 원격 `ci/split-68e984w8`·`ci/split-wave8-final-docs`·`ci/split-wave8-p2-docs` 삭제(세 tip 모두 `origin/master` 조상 확인 후).

**리더 오류 7건과 정정(전부 창이 정정, 재발 방지는 메모리 2건)**: ① Git Bash `tasklist /FI` 경로 변환으로 pid 를 전부 사망 오판 ② 메시지 시각 추정이 20~30분 과대(22:12 KST 이전 타임스탬프 전부) ③ human-resolved 브리프가 부재 파일 `commands/ask.md` 인용(정답 `.artibot/project.md#Human Approval Boundaries`) ④ `record-review.mjs +1` · README `72→73` 전제가 틀림(실제 카운트 변화 없음 / 70→72) ⑤ cx02 "model-catalog 에서 ctxLimit 를 읽어라" 는 PostCompact 경로에서 불가능(페이로드에 모델 티어가 없다) ⑥ 6b 표 지시를 `['Write','Edit']` 로 냄(정답 `WRITE_TOOLS` 4종) ⑦ routebench 브리프 "신규 테스트 1"(실제 2 — 픽스처 + 러너).

**gotcha 신규**: (89) Git Bash 에서 `tasklist /FI "PID eq N"` 은 `/FI` 가 `C:/Program Files/Git/FI` 로 경로 변환돼 **항상 실패** — 모든 pid 가 죽은 것으로 읽힌다. PowerShell `Get-Process` 또는 `MSYS_NO_PATHCONV=1` 을 써라(첫 세션의 "창 8개 전부 사망" 결론은 tasklist 가 아니라 ListAgents 0 이 뒷받침한 것이었다). (90) **README 카운트 동기화는 리더가 병합 미리보기에서 1회** — 3줄기가 동시에 훅·스크립트를 늘리면 줄기마다 고칠 때 충돌한다(Wave 8 은 `c23eb5c4` 로 훅 등록 27→28 · 훅 스크립트 70→72 를 리더가 한 번에). (91) **설정 파일(`hooks.json`·`plugin.json`·`dispatch-table.json`)을 건드리는 줄기는 그 파일의 핀 테스트를 plan allowlist + 표적 스위트에 넣어라** — land 의 `git merge-tree` 는 파일 간 핀을 못 보고, 배치 랜딩 1차에서 not-green 으로만 드러난다(gotcha 14/23 계열). 후속안: `land.mjs` 가 변경된 설정 파일의 리터럴 경로로 테스트를 grep 해 "실행할 핀 테스트" 를 나열. (92) `resolveDispatch` 가 **이미 착지·정리된 줄기에 refused 를 낸다** — done 줄기 제외가 판정 **뒤**에 오기 때문(`lib/git/split-dispatch.js#resolveDispatch`). 정리 후 dispatch 를 다시 부르면 거짓 경보다. (93) `git worktree remove` 가 Permission denied 로 실패하면 PowerShell 에서 실행하라(Git Bash 경로/락 처리 차이).

**소유 밖 후속(줄기별 1줄 — `.artibot/split/followups-wave8.md` 는 gitignored 라 여기가 유일한 추적 사본)**:
- **intent-md-generator**: allowlist `mission.candidate_deferred.fields` 에 `title` 추가 · `event-writer.js#sessionFallbackMissionId` 8자 접두 충돌(프로브 재현) · hook-decision-invariance import 실패 일반화 · S2 Bash commit/push 는 Wave 9 · `created` 와 `state.updated` ts 6ms 역전(buildEnvelope ts) 원인 미규명 · 테스트 파일 833줄(800줄 경고선 초과, 나중에 분할) · `enabled:false` 여도 Write 마다 원장을 한 번 통째로 읽는다.
- **verdict-verify-writer**: `verify.completed` 런타임 호출자 0 → dev-verify-gate 배선은 별 줄기(CA-13) · `existingKeys` 가 리뷰어 stop 마다 원장 전체를 읽는다(239행, 지연 미측정 — 커지면 tail-read) · 마지막 어시스턴트 턴이 tool_use 뿐이면 `skipped:no-text`(설계 결정 필요, 지금은 의도된 가시적 구멍) · `team.md` v2+claim_audit 준수율 라이브 0(배포 후 지표).
- **context-receipt-cx02**: `scripts/hooks/context-tracker.js:21` 이 `128_000` 하드코딩(카탈로그 ctxLimit 와 불일치) · 라이브 PreCompact 페이로드의 `context_window` 존재율 미측정(없으면 압력 점수 항상 null).
- **routebench-baseline**: 봉투에 `policy_source.config_path` 미기록(`CLAUDE_PLUGIN_ROOT` 가 러너를 설치본 config 로 돌릴 수 있다) · `baselines_sha256` 이 바이트 수준이라 CRLF 로 머신마다 달라짐(로컬 결과 전용) · B3 정적표가 `security-reviewer` 를 fable 로 분류(denylist 는 `resolveModel` 전용 — 결함이 아니라 드러내야 할 괴리).
- **human-resolved-writer**: `kind_source` 키가 allowlist 에 없음(enum 강제 없음) · `data.path` 길이 미검사(>721B 는 여전히 `ledger.rejected`, 문서화됨) · CLI 호출자 0 · `ledger-fold` 가 상한 미만에서도 접는 정황(라이브 `human.asked` 최대 3,363B < 4,096 cap → `foldOversized` 가 캡 아래에서 접을 수 있음) · 호스트가 AskUserQuestion 에 PostToolUse 를 발화하는지 미확인.
- **checkpoint-store-dr01**: DR02(재개 주입) 미착수 — SH-21 잔여.
- **pricing-unify**: 5.1 비용 계수 2.6× 실측 미수행.
- **리더·인프라**: `resolveDispatch` 완료줄기 선제외(gotcha 92) · `land.mjs` 설정 파일 핀 테스트 나열(gotcha 91) · 설치본 4.59.0 은 spawn 원장을 레거시 `.artibot/ledger/` 에 쓰고 master 는 `.git/artibot/`(W7 `4325390e`) → 레거시 경로 판독기(doctor.md 등)는 `claude plugin update` 전까지 0 을 본다.

**오너 결정 3건(릴리스 전 처리) — 결정 완료, 릴리스 반영 완료(`7dd14049`)**. 반영 형태는 항목마다 다르다: ① 은 config·핀 테스트로 실제 출하됐고, ② 는 "변경 0" 결정이라 코드 변경이 없으며, ③ 은 Wave 9 줄기 `routebench-b4-agenttype` 로 넘어갔다.
1. **`runtime.artifactLifecycle.enabled` 기본값** — (a) ON 유지(설계 SH-01 "생성 시작", Shadow) / (b) OFF 로 출하 + 문서. 쟁점: 설치본 갱신 뒤 **모든 프로젝트**가 첫 `Write|Edit` 에 `.artibot/missions/<id>/intent.md` 를 만들고, `.artibot/missions/` 는 설계상 **추적 경로**(`.gitignore:119` 주석이 tracked 로 명시) — 사용자가 새 추적 파일을 보게 된다. 줄기를 막는 사안은 아니고 릴리스 노트에서 결정.
   → **권장안(결정 2026-09-14 ①): 4.61.0 은 `false` 로 출하.** 근거 — 설계 §7.3(:403) "Shadow 에서 시작, Observe substantive 분포 선행", V5-BACKLOG §4 Observe 종료 판정 **0/5**, config 주석(`artibot.config.json:1100`) 이 false 를 "Observe-stage behaviour" 로 명시. 프로젝트 단위 오버라이드가 없어(`lib/core/config.js:120` 단일 경로) Artibot 리포 자신도 OFF 가 된다. ON 전환은 **Shadow 진입 릴리스의 config 1줄**. 변경 범위 = config 1줄 + 핀 테스트 2(`artifact-lifecycle.js` apply :521-523, dryrun :797). 후속(Wave 9 후보, 설계안 선행): 프로젝트 단위 게이트(`intent-observe-pre.js:545` 가 config AND `.artibot/project.md` 존재를 보거나 `loadConfig` 로컬 오버라이드)와 설계 :284 결정 B4(훅이 승격한 mission 을 "사람 mission" 으로 볼 것인가)를 **함께** 닫는다.
2. **`schemas/ledger-events.allowlist.json` 의 `context.compiled.sources` 에 hook 추가 여부** — 현재 `["worker"]`, 설계 §8.2 는 첫 writer 를 PostCompact 훅 경로로 본다. 핀: `tests/hooks/runtime-prompt-memory-instrumentation.test.js:190-200` 이 hook 소스를 거부(2026-09-12 실측). Wave 8 리더 판정은 (b) 거부 유지 — PostCompact 호출자가 영수증 11 leaves 를 못 채워(`post-compact-rehydrate.js` ~:289) 지금 넓혀도 라이브 발행이 0 이다. 영수증을 훅에서 완성할 수 있게 되는 시점에 함께 결정.
   → **권장안(결정 2026-09-14 ②): `["worker"]` 유지, 변경 0.** 근거 — allowlist **앞에 관문이 둘 더** 있다: writer 포트가 null 이고(`post-compact-rehydrate.js`, 고의) → `no-writer-port` → `receipt-incomplete`. 3중 구조라 allowlist 만 넓혀도 발행은 0 이다. 결손 11 leaves = mission_id 1 · based_on 2 · transforms 5 · cache 3. 재개 조건 = **훅 호출자가 10키를 실측으로 공급할 수 있을 때**. 그 시점에 할 일은 allowlist 확장이 아니라 설계 §8.2(:467) "첫 writer = PostCompact" 문구의 정정 검토다(실제 첫 writer 는 worker 측 context-compiler 어댑터).
3. **RouteBench B4 정의 — 베이스라인이 classifier 에 `input:{agentType}` 을 공급할 것인가** — 오늘 class 는 항상 default 라 B4 는 "정책 상한 안에서의 scorer 선택"이고, 라이브 2티어 config 에서도 planner·architect 에 opus 를 권한다.
   → **권장안(결정 2026-09-14 ③): 공급한다 — `routeModel({agentType, config, input:{agentType}})`, Wave 9 줄기 `routebench-b4-agenttype`.** 근거 — 프로덕션 유일 호출자 `scripts/hooks/route-observe-pre.js:255-262` 는 `input:{text, agentType}` 을 넘기는데 현 B4 는 input 이 없어 **항상 `class:default`** 로 떨어지고, 그 결과 allowlist 8종 **전부**에 가짜 divergence 가 생긴다(2026-09-14 00:12 실측: planner·architect·code-reviewer 가 as-is 는 opus, input 공급 시 fable). 변경 파일 4 — `baselines.json` B4 call/note · `routebench.mjs:159-161` · `routebench-runner.test.js:137`·`:306-307`. `baselines_sha256` 은 변동하므로 그 라벨을 붙인다.

**문서 간 수치 불일치(숨기지 않고 기록)**: ① 커밋 `c05200d0` 제목은 "V5-BACKLOG 35%→39%" 인데 CHANGELOG·V5-BACKLOG §1 은 **퍼센트 33%→39%, done 개수 35→39** — 제목이 두 축을 섞었다. ② Wave 8 배정 시 plan base 는 `0c08d8b3`(앞 절) 인데 착지 diff 의 base 는 `a40b8448` — 배정 후 master 가 전진했다(**조상 관계 확인(리더 실측)**: `git merge-base --is-ancestor 0c08d8b3 a40b8448` 참). ③ Observe 재판정의 `review.completed` 분모 **0/487행** 은 리더가 검증하지 않았고, 창 실측은 `.git/artibot` 233행 + 레거시 349행 = 582행(양쪽 모두 `review.*`·`verify.completed` 0) — 487 의 출처 미확인. ④ HANDOFF 표의 intent-md-generator doneCommit 은 `7d75031a`(수리 후), followups 와 CHANGELOG 의 "done `17f3e87c`" 는 1차 done — 같은 줄기의 서로 다른 시점이다.

**인스펙션 후속 F-1 정정 완료**: `README.md` 4.61.0 요약 줄의 "verdict/claim-audit/verify writers wired to SubagentStop" 를 "verdict writer wired to SubagentStop, claim-audit and verify writers landed with zero runtime callers" 로 교체했다 — `scripts/hooks/_review-stop-record.js:16` 은 `verdict-writer.js#recordReviewOutcome` **만** import 하고, `claim-audit-writer`·`verify-writer` 실호출은 `lib/`·`scripts/` 전역 0건(inspector 실측 00:4x, 리포터 재확인).

**다음 할 일**: ① ~~v4.61.0 릴리스~~ → **완료(2026-09-14)**: docs `12adef6e` → release `7dd14049`(태그, GitHub Release 공개) → badges `9948348c`. CI·`release.yml` 전부 success. 체크리스트 이행분 = `runtime.artifactLifecycle.enabled` 를 `false` 로 출하(결정 ①, config 1줄 + 핀 테스트 2) · README 카운트 28/72 · 산문 동기화(`sync:readme:claims`). **`.pre-adr011` 은 여전히 미결**: 파일 0건은 "삭제 완료" 가 아니라 **이관을 안 돌려서 생긴 적이 없는 것**이다(V5-BACKLOG:165 in-progress, migrate 스크립트 실행 흔적 0) — 이관 실행 뒤 삭제(이관 미실행이면 no-op). ② **오너 `claude plugin update` 대기** — 플러그인 캐시 라벨은 아직 4.59.0(cache 내부 `package.json` 은 4.60.0, 라벨 갱신 주체 미확인). 어느 복사본에도 `intent-observe-pre` 가 없으므로 **갱신 시점이 그 훅의 첫 라이브 발화**다(단 `enabled:false` 출하라 파일 생성은 0, 원장·스토어 기록만). ③ 갱신 후 **Observe ③축 재집계**(`review.completed` 분모 — 호출부가 배포되기 전까지는 구조적으로 0) + 실 원장 이관(`scripts/ledger/migrate-ledger-adr011.mjs`, 선존재 exit 3) ④ **Wave 9 배정 확정** — runId `split-68e984w9`, base `7dd14049`, **8줄기**: `resume-contract-dr02` · `verify-gate-wiring` · `review-md-writer` · `session-end-vocab` · `avoided-switch-fold` · `routebench-b4-agenttype` · `guard-command-position` · `split-ops-dispatch-land`. 로드맵 6 : 부채 2(25% 상한 준수), serial 0 · conflict 0, dispatch dry-run **8/8 ok**. **대기 중인 것 = 오너가 창 8개 열기**(`claude --worktree split-artibot-<limb>`) → 리더 worktree-setup 8 → dispatch 8. 브리프마다 "리더 통합 단계" 절(gotcha 90·91)을 필수로 넣는다.

## Wave 7 착지 + Observe 재판정 + Wave 8 배정 (2026-09-11 23:5x KST, 세션 artibot-7b/25918244, master **0c08d8b3**, 설치본 4.59.0 로드 / 4.60.0 sync:local 사본)

**Wave 7 (split-68e984w7, base f75e849f, 4창)**: 4줄기 전부 착지, master **0c08d8b3**(ci/split-68e984w7 단일 SHA, CI 7/7) — frontmatter-hardening 4f432d24 · guard-redos-residual · test-load-flakes · spawn-ledger-store. land 7/7 ×4(lint UNSUPPORTED 1건은 worktree CRLF stat 아티팩트 → 리더가 `git show <sha>:<file> | eslint --stdin` 4파일 0 확인). 원격 ci 브랜치 삭제, run.json integrated. **로컬 정리 대기**: worktree 2개(guard-redos-residual pid 68460 · test-load-flakes pid 75956 — 창이 아직 열려 있음, 브랜치는 master 에 merged) + 로컬 브랜치 12개 `-d`(오너 `!` 실행: docs-comment-parity · doctor-project-name · frontmatter-hardening · guard-normalize · guard-redos-residual · guard-residual · release-claims-sync · schema-frontmatter · spawn-ledger-store · test-hygiene-bench · test-load-flakes · worktree-ledger-store, 전부 `worktree-split-artibot-` 접두).

**오너 피드백 → 워크플로우 원칙 확정(22:3x~23:0x)**: "wave 끝번호가 없다 = PRD 기준 todo 가 없다는 것" · "v5.0 방향으로 1개도 구축 안 되고 결함만 고친 건지 판단하라" · "목표 설계에 따른 작업도 진행돼야 한다, 단 선행 결함이면 이해". 리더 자기 판정(실측): 오늘 12줄기 중 V5-BACKLOG 항목 = 3(전부 Observe 결함 수리), **Shadow 진입 0**. 원인 = 정찰→후속→웨이브 루프 자기 증식 + "실결함" 이면 전부 편입 + 설계 §4 미열람. **새 원칙**(메모리 `feedback-roadmap-driven-waves`·`feedback-split-throughput-first`): ① 웨이브 입력 = `.artibot/guides/v5-design/V5-BACKLOG.md`(로드맵 분모, 100항목) ② 부채·후속은 웨이브당 25% 상한(선행 결함만 예외) ③ 유휴 창 정찰 = 다음 로드맵 항목 브리프 ④ 검수 라운드 ≤2 ⑤ 착지마다 진행률 % 보고.

**V5-BACKLOG.md(신규, 미커밋 — 이 커밋에 포함)**: 기준 SHA f75e849f. §1 진행률 P0 81% · Observe 63% · Shadow 3% · Canary 5% · GA 14% · **합계 33%**. §2 100항목(P0-01~16 · OB-01~27 · SH-01~30 · CA-01~20 · GA-01~07) status/evidence/SHA. §3 부채 트랙. §4 Observe 종료 판정 5축. §5 Shadow 진입 최소 집합 10줄기. §6 다음 웨이브. §7 미확인 21건. 갱신 규칙: 웨이브 착지마다 status·evidence·SHA. **갱신 대기**: 미확인 6건 grep 결과(P0-13 스키마 0 · OB-12 1파일 · OB-17 17건 · OB-21 1파일 · CA-17 2파일 · CA-19 1파일 · SH-10 1파일) + §4 를 아래 재판정 수치로.

**Observe 재판정(investigator observe-judge-opus, 23:2x)**: 인프라 5항 4 PASS + Check 8 FAIL(원인 = ADR-011 이관 잔재 — 구 원장 `.artibot/runtime/ledger.jsonl` 349행 미이관, 병합 드라이런 pass, 유실 0). 설계 §4 5축 0/5 → **2/5**: ① substantive 2/40 = 5% ② 추천≠정책 7/31 = 22.6% ③ 분모 0(`review.completed` 0/487행) ④ `session.end` 어휘 부재로 미측정 ⑤ 구조적 FAIL. UPS 가드 축 5 는 결과 PASS 지만 기전 미확인(호스트 래퍼가 마커에 없음 → fail-open 후보). **정정**: 호스트 로드 설치본은 **4.59.0**(4.60.0 은 sync:local 사본, `claude plugin update` 필요).

**Wave 8 배정(split-68e984w8, base 0c08d8b3, 8창, 23:5x KST)** — 로드맵 7 + 선행 결함 1(manifest, 25% 상한 안): `checkpoint-store-dr01`(SH, `lib/checkpoint/` 신설 + `validateCheckpoint`) · `context-receipt-cx02`(SH, `context.compiled` 영수증) · `intent-md-generator`(SH, artifact-lifecycle apply + PreToolUse observe 훅, 매처 `Write|Edit` 만) · `verdict-verify-writer`(OB-06/07, `review.completed`·`claim_audit`·`verify.completed` writer — SubagentStop 페이로드 실측이 첫 측정, `subagent-handler.js` 단독 소유) · `human-resolved-writer`(SH-27, `human.resolved{kind}` — AskUserQuestion PostToolUse 발화 실측 1순위, 없으면 CLI+규약) · `routebench-baseline`(SH, B0~B4 + `scenarios.agentType`) · `pricing-unify`(OB, 카탈로그 단일 진실원, `cost.total` null 핀 유지) · `plugin-manifest-agents`(부채, `plugin.json#agents` 28→30 + 패리티 게이트, cowork 는 허용목록 루트). plan: profile fast · 8줄기 1 wave · serial 0 · conflict 0 · limits maxWorktrees 8(override). dispatch dry-run 8/8 ok. 브리프 `.artibot/split/<limb>/brief.md` 8건(각 9절 + 리더 결정 + 검수 라운드 상한 2 경고) + 리더 부칙 3건(소유권: `hooks.json` → intent, `commands/team.md` → verdict, human 은 `commands/ask.md`). **Wave 9 후보**: `guard-command-position`(브리프 + leader-addendum 완비).

**리더 전제 오류(창들이 정정, 기록)**: validateCheckpoint 코드 0건(신설이 맞음) · team.md Phase 3.5 는 진행률 렌더링(검수는 4.5) · "세 소비처" 실제 7 · validate-install PARITY_MATRIX 에 에이전트 핀 없음 · INDEX.md·marketplace.json 이미 30 · 6훅은 이미 toplevel 전달. 브리프마다 "내 인용이 틀렸으면 틀렸다고 보고하라" 명시.

**gotcha 신규**: (86) 크로스세션/서브에이전트 메시지는 ~4~5KB 에서 절단 — 브리프는 절 단위로 분할 재전송 요청. (87) Fable 한도로 architect·investigator 가 착수 직후 죽으면 opus 로 재스폰(이번 4명). planner 에이전트는 Write 도구가 없다 — 본문을 메시지로 받아 리더가 Write. (88) plan.json 을 만들 때 브리프 "소유 파일 allowlist" 절을 그대로 옮기되, 두 줄기가 같은 파일을 들면 `buildFastFanoutPlan` 이 conflictGroup 으로 묶어 serial 로 뺀다 — 한쪽에만 배정하고 다른 쪽 브리프에 부칙.

**다음 할 일**: ① 오너: Wave 7 창 2개 닫기 → 리더가 worktree 2개 정리(unlock/remove/prune) + 오너 `git branch -d` 12개 ② 오너: Wave 8 창 8개 열기(`claude --worktree split-artibot-<limb>`) → 리더 worktree-setup 8 → dispatch 8 → run.json opened/dispatched ③ NEXT-SESSION + V5-BACKLOG + CHANGELOG [Unreleased] Wave 7 항목 커밋 → ci 경유 랜딩 ④ Wave 8 착지마다 V5-BACKLOG status·% 갱신 ⑤ v4.61.0 = Wave 7+8 착지 후(`.pre-adr011` 삭제 체크리스트 포함) ⑥ 실 원장 이관(창 전부 닫힘 + `claude plugin update` 4.60.0 뒤) ⑦ 오너 판단 대기: `runtime/user-profile.json` 벤치 오염 삭제 · `~/.claude.json` sha 변경 주체 · UPS 가드 fail-open 후보 · Observe ③⑤ Shadow 이월 · `session.end` 어휘 추가 · `human.resolved` allowlist source 추가(cx02 브리프).

## Wave 6 착지 + Wave 7 준비 (2026-09-11 18:0x KST, 세션 artibot-7b/25918244, master **663411a2**)

**Wave 6 (split-68e984w6, base dcd4ce5a, 5창)**: 부분 배치 2회 — p1 `e72723b7`(docs-comment-parity 395a0185 · schema-frontmatter 8cde9a0b) → p2 `663411a2`(guard-residual 9ba35ea7 · test-hygiene-bench 6e173859 · worktree-ledger-store b98f9b2a), 둘 다 CI 7/7 · rebuilds 0. `git diff --shortstat dcd4ce5a 663411a2` = 66 files, +3,970/−697. land 7/7 PASS ×5(1차 FAIL 3건 전부 리더 plan/브리프 결함: guard-residual 헬퍼 동반 테스트 누락(W6-d) · event-writer.test.js plan 누락(W5-b) · **ADR·승격 스크립트가 gitignored `.artibot/split/` 경로 인용**(W5-b, citations 게이트가 2회 잡음 — 실결함, 이관 스크립트를 `scripts/ledger/migrate-ledger-adr011.mjs` 로 승격해 해소)). 리더 전체 vitest(663411a2, 창 유휴 상태): 15,955 pass / 1 fail / 12 skip(15,968, 3,886 files) — 실패 1 = `tests/git/git-dir.test.js` "ordinary checkout → own .git"(getGitDir null, duration 2,054ms), Wave 6 에서 그 파일·테스트 diff 0, 단독 3회 13/13 → 부하 의존(spawn 타임아웃 추정, 미확인). 이전 라운드의 landing-serialization·handoff-store 는 이번 미재발. 상세는 CHANGELOG [Unreleased](이 커밋) 항목 — 각 줄기 done 보고의 수치·못 보는 것 포함.

**세션 한도 사건(16:16~16:19 KST)**: 3창의 팀원 5명이 "session limit · resets 7pm" 으로 동시 종료(작업 중간). 창은 살아 미커밋 산출물을 검증 후 wip 커밋, 16:4x 재스폰은 성공(한도가 풀렸거나 부분적 — 원인 미확인). 리더 처치: done 2줄기를 **부분 배치**로 먼저 착지(진행 보호), 나머지는 done 전 `git merge origin/master`(충돌 0). 오너가 `/login` 으로 계정 전환(tf→tf2)한 시각과의 인과는 미확인.

**오너 결정(권장안 위임, 17:xx)**: W6-b 범위 추가 — ①②③ 셸 분리자 컷 양층 · `-f` 꼬리 `(?![\w-])` 양층 · L2 fork-bomb 규칙(L1 바이트 동일) · L2 git-push 3규칙도 `{0,192}` 창 · 다중 줄 `git checkout .\n…` 기대값 block 추인. W6-d A4 프로필 env 격리 지금 적용. ADR 경로 정정: `.artibot/adr/` 단일 정본(리더의 `plugins/artibot/docs/adr/` 지시가 틀림).

**gotcha 신규**: (79) 리더가 브리프에 쓴 파일이라도 **plan.json allowlist 에 안 넣으면 land 가 막는다** — plan 생성 시 브리프 allowlist 절을 파싱해 넣고, 헬퍼 `.js` 는 `.test.js` 동반. (80) 추적 문서(ADR·스크립트 헤더)에 `.artibot/split/` 경로를 쓰지 마라 — citations 게이트 `/\.artibot[\\/]split[\\/]/` 가 잡고, worktree 정리 시 사라지는 경로다. 산출물은 추적 경로로 승격 후 인용. (81) 세션 한도는 팀원부터 죽인다 — 창은 산출물을 즉시 wip 커밋해야 하고, 리더는 done 줄기를 부분 배치로 먼저 착지한다. (82) 리더 전체 vitest 를 5창 부하 중 돌리면 52분 무출력(원인 미확인) — 착지 후 창 유휴 상태에서 돌려라. (83) `landBatch` 는 워킹트리를 안 건드리므로 docs 커밋 재료를 워킹트리에 미리 준비해도 된다(이번 세션 실증). (84) `git merge-tree`/preflight 는 3줄기 pairwise SAFE 였고 실제 병합도 충돌 0 — Wave 6 소유권 분리가 유효했다.

**Wave 7 후보(브리프 초안, 부모 `.artibot/split/<limb>/brief-draft.md`)**: `spawn-ledger-store`(80줄, W5-b-6, Q3=(B) runtime 폴백, W5-b 착지본 위) · `frontmatter-hardening`(50줄, 빈 description 3소비자 PASS 구멍 + 게이트, 호스트 중복키 = 마지막 값 실측) · `guard-command-position`(134줄, **측정 절만** — L1 34/34·L2 17/17 규칙이 `echo "X"` 언급에 발화, 원인은 명령 위치 미앵커; 설계 판정 미작성) · `changelog-wave56`(리더 인라인으로 처리됨 — 이 커밋). `l2-forkbomb-parity` 는 W6-b 에 흡수 완료. 추가 후보: `landing-serialization :350` rebuild 케이스 30s 타임아웃(제안 (a)(b)(c) 미적용) · 120KB ReDoS 상한 명문화("50ms 는 40KB 기준") · `hook-latency.mjs` 헤더 "Keeping it untracked" 1단어 · `.pre-adr011` 삭제 = v4.60.0 릴리스 체크리스트 · 실 원장 이관(ADR §절차, `scripts/ledger/migrate-ledger-adr011.mjs`, 선존재 exit 3).

**오너 판단 후보**: `runtime/user-profile.json` 신호 25/25 가 벤치 프롬프트로 오염(사용자 데이터라 창이 미삭제 — 삭제 권장) · `~/.claude.json`·`~/.claude/settings.json` 이 16:30~16:31 에 sha 변화(정찰 팀원 쓰기 0, 동시 세션 3, 주체 미확인).

**v4.60.0 릴리스(18:0x KST 완료)**: docs a5dcaf96 + release 8eb41581 을 ci/wave6-docs-release 한 번으로 랜딩(CI 7/7) → 태그 v4.60.0 → release.yml run 34580595217 validate·release·sync-readmes 전부 success. **W5-d 라이브 실증 성공**: 배지 커밋 f75e849f 가 marketplace.json + 산문 3파일(CLAUDE.md·AGENTS.md·MARKETPLACE-SUBMISSION.md) 을 함께 실었고(4.58.0·4.59.0 은 1파일), 4 validate 잡 드리프트 0. 그러나 Windows 잡 1건 실패 → #119: `tests/autopilot/safety.test.js` 선형성 벽시계 단언 `50.5407 < 50`(러너 경계값 플레이크, Linux 3잡·master 같은 잡은 통과) → 그 잡만 재실행 초록 → 리더 ff f75e849f → #119 닫음. 설치본 4.60.0(`sync:local`), 리눅스 러너 계수 15,968 = 리더 로컬 계수 일치. **gotcha (85)**: 벽시계 `<50ms` 단언은 CI 러너에서 경계값 플레이크 — 구조 단언(무제한 런 부재·창 바운드) + 여유 4배로 바꿔라(Wave 7 guard-redos-residual 에서 적용).

**Wave 7 정찰 추가 발견(guard-residual 창, 18:5x)**: L1 `blocked-patterns.js:36-37`(rm 2규칙 `.*\/`)·`:280-281`(wget/curl pipe `\s+.*\|`) + L2 `safety.js:197`(sql-delete `(?!.*\bWHERE\b)` /s) 가 **무제한 런 2차식** — curl pipe 40,962B 1.4~1.5s, 122,880B 13.3s(**PreToolUse 5초 예산 2.7배 초과**, 비율 20.2×/9.1× 로 2차식 확정). 4.60.0 의 `{0,192}` 컨벤션이 L2 4계열에만 적용됐고 이 5규칙은 잔여. → Wave 7 줄기 `guard-redos-residual` 로 분리(설계 의존 없음), `guard-command-position` 은 같은 파일이라 Wave 8.

**Wave 7 배정(split-68e984w7, base f75e849f, 4창, 19:4x KST)**: spawn-ledger-store · frontmatter-hardening · test-load-flakes · guard-redos-residual. Wave 6 worktree 5개 정리 완료(pid 사망 확인 → unlock/remove/prune, junction 5 해제, node_modules 107 유지). 22:1x 기준 진행: frontmatter-hardening **done 4f432d24 land 7/7**(빈 description 9셀 RED 게이트 + 파서 fold; 창이 자기 변경의 source_hash 드리프트를 잡아 재커밋) · guard-redos-residual A/B 착지(rm 2규칙 `{0,512}` — 리더 결정: 513자 초과 `rm --recursive` full-stack 사각을 문서화로 넘기지 않음, pipe 2규칙 `{0,192}`, 비율 임계 → 한 구간 `t(122,880) < 18×t(20,480)`, 정적 스캔 65규칙 위반 0) 검수 대기 · test-load-flakes(리더 조건부 승인 → 창이 훅 예산 표로 **타임아웃 상향 철회**, git-dir.js 레이아웃 추적 1순위로 스폰 0 — 6훅은 이미 toplevel 을 넘김) 재작업 중 · spawn-ledger-store wip 2(B3 docs·B1 코어), 드라이런 C(선존재 exit 3 경로) Σ 434 일치.

**Wave 8 후보(브리프, 부모 `.artibot/split/`)**: `guard-command-position/brief.md` + `leader-addendum.md`(프린터 세그먼트 면제 전처리 (c) 채택 — 적대 회귀 0/67·PARITY 무반전·정규식 0 편집; 추가 목표 L2 recursive-only rm 규칙·human-gates.js:179,181 무앵커 측정; W7 guard-redos-residual 착지본 위) · `frontmatter-followups/brief-draft.md`(89줄 6목표 — **실결함**: `plugins/artibot/.claude-plugin/plugin.json#agents` 28항목 vs `agents/*.md` 30, `auditor`·`investigator` 누락. 이 머신은 `~/.claude/agents/` 사본(리더 ls 2/2)으로 스폰이 됐고 플러그인 네임스페이스 `artibot:` 은 28 만 노출 → 신규 설치에서 `Agent(subagent_type:"investigator")` 실패 가능(추론). 매니페스트↔디렉터리 동일 게이트 + 누락 등록 + 호스트 실측 설계. 그 외: skill-authoring §3 모순 4문장, `validate-agent-frontmatter.js` 소비처 0(삭제 vs CI 편입 오너 결정), `source-hash-fresh.test.js` 114/114 핀, 빈 description 호스트 실험 설계).

**설치본 관측(22:0x)**: 4.60.0 설치본이 이미 `.git/artibot/ledger.jsonl`(67KB) 을 쓴다 → 수동 이관 게이트는 ADR §절차 "선존재(exit 3)" 경로 확정(옛 `.artibot/runtime/ledger.jsonl` 346행 + worktree 원장 + 새 공유 파일을 마지막 `--worktree` 입력으로). spawn-ledger-store B4 드라이런이 이 케이스를 재현(Σ 434, dedupe 0).

**다음 할 일**: ① Wave 5·6 worktree 8개 정리(창 닫힌 뒤: teardown → pid → unlock → remove → prune) + 로컬 브랜치 삭제(오너 `-d`) ② `/split plan` Wave 7 = spawn-ledger-store · frontmatter-hardening · test-load-flakes · guard-redos-residual(4줄기, 소유 겹침 0 확인 필요) ③ Wave 8 = guard-command-position(W7 guard-redos-residual 착지본 위) ④ 실 원장 이관(창 전부 닫힘 + 설치본 갱신 뒤 리더 수동 1회: `scripts/ledger/migrate-ledger-adr011.mjs` 로 `ledger.jsonl`·`spawns.ndjson` 각 1회, 선존재 exit 3 함정 = 설치본 갱신 후 첫 스폰이 새 파일을 만들면 그 파일을 마지막 `--worktree` 입력으로) ⑤ `.pre-adr011` 삭제는 v4.61.0 체크리스트.

## Wave 5 착지 + Wave 6 배정 (2026-09-11 15:4x KST, 세션 artibot-7b/25918244, master **dcd4ce5a**)

**Wave 5 (split-68e984, base b092a42c)**: 3줄기 → 배치 `dcd4ce5a`(9091eb2a·83d73014·dcd4ce5a fold), CI 7/7, rebuilds 0, 11파일 +1,886/−64. land 7/7 PASS ×3(guard-normalize 는 리더 승인 문서 경로를 plan allowlist 에 안 넣어 1차 ownership FAIL → plan 보정 후 PASS, gotcha 75). 리더 전체 vitest(dcd4ce5a, 15:4x): 15,792 pass / 2 fail / 12 skip — 실패 2건(`tests/firewall/landing-serialization.test.js` rebuild 케이스 · `tests/handoff/handoff-store.test.js` 아카이브 재사용) 단독 재실행 2회 43/43 → 병렬 부하 플레이크(둘 다 W6-d 후속에 편입).
| limb | done | 핵심 |
|---|---|---|
| doctor-project-name | d1ded07f | Check 8 프로젝트명 해소 순서(인자 > 문자열 파싱 > 객체 > unmeasured), `'artibot'` fold 제거, doctor.md Check 8 절 갱신, 92 tests |
| guard-normalize | 3ca95219 | L1 `normalizeCommand` 줄바꿈 보존(`\\\r?\n`→공백 → `\r?\n`→`\n` → `[^\S\n]+`→공백), 39규칙×435셀 회귀 0 / 강화 82, OLD 정규화 120KB 5,325ms→6ms · L1 `dd … of=/dev/` 규칙 `{0,192}` · **포크밤 규칙 빈 캡처그룹 결함 수리**(종전 표준형 approve) · 표 `docs/investigations/guard-normalize-20260911.md` |
| release-claims-sync | c298a7f0 | release.yml 산문 동기화를 tests 집계 뒤로 이동 + `SYNC_PATHS` 9경로 단일 목록(종전 4파일만 스테이징 → #117/#118 재발 원인 2) + 순서·집합 대조 테스트 19건. **라이브 실증은 v4.60.0 런에서** |

**오너 결정(15:0x, 권장안 위임)**: ADR-011 ① spawns.ndjson 이관 = 다음 웨이브 별 줄기 ② `.pre-adr011` 보존 = v4.60.0 태그까지 ③ 훅 지연 허용치 = 수치 안 짓고 hook-latency N=20 전후 비교 ④ ARTIBOT-5.0-DESIGN.md §3.6 경로 리터럴 개정 승인. Wave 6 후보 3건: `release-landing-credentials.test.js` 파일명 변경(→ `release-landing-push-identity.test.js`, 도구 민감어 차단 회피) · L2 curl/wget `{0,192}` · lang-reference description 1,536 이하 축약. **`split.maxWindows` 4→8**(오너 14:5x "처리량 우선" 지시, 하드캡 worktree 12) — config lockstep 5파일은 W6-a 가 커밋, plan 은 override 로 8 적용.

**Wave 6 (split-68e984w6, base dcd4ce5a, 1 wave · 5창)**: worktree-ledger-store(W5-b, ADR-011 (a) 안) · docs-comment-parity(후속 A1·A6·A12·A13·A14 + maxWindows lockstep) · guard-residual(B1 `git checkout -- .`·B2 lease+force 면제·B3 dd 2차식·B7·A5·A10 + curl/wget 바운드) · schema-frontmatter(A7 platforms 중복 게이트·A9 블록 스칼라·A8 lang-reference 축약) · test-hygiene-bench(B6 플레이크·B8 badge-stall 분할·A2/A3 bench·A4·파일명 변경). 브리프 5건 `.artibot/split/<limb>/brief.md`(정찰 창 산출 + 리더 "plan 조정" 절: hook-decision-invariance·state-store-wiring → W5-b 단독, badge-stall·credentials·lockstep·release.yml 단독 소유, guard-registry.js → W6-b). 정찰 실존 표(25건: 실존 19 · 해소 3 · 제외 3)는 `.artibot/split/release-claims-sync` 창 보고에.

**gotcha 신규**: (75) 리더가 메시지로 allowlist 확장을 승인하면 **plan.json 도 같이 고쳐라** — land ownership 은 plan 을 본다. (76) 웨이브 장벽이 병목: plan 에 백로그 전부를 넣고, 다음 웨이브 브리프는 유휴 창 정찰로 미리 만들어 integrate 를 기다리지 않는다(오너 지시, 메모리 `feedback-split-throughput-first`). (77) `landBatch` 는 `wait:{attempts,pollMs}` 로 CI 상한을 넘겨라 — 기본 40×15s=10분은 오늘 CI(12~13분)에 못 미친다(80×15s 로 성공). (78) 크로스세션 메시지는 UPS 디스패처가 non-user 로 분류해 runtime-prompt 를 안 태운다 → worktree 창이 mission/state 를 안 쓰는 이유. 사람이 직접 치면 재발.

**소유 밖 후속(신규)**: `landing-serialization.test.js` rebuild 케이스 플레이크 · `Compute counts` agents=31(INDEX.md 포함, 로그 전용) · HOOK-LATENCY 문서 후속 3·6 · L2 fork bomb 규칙 부재(L1 block / L2 safe, 매트릭스 owner-decision) · `safety.js:50-56` 주석 낡음(W6-b) · Check 7 S3 원장 mtime 신호가 W5-b 뒤 낡음(W5-b 보고 필수 항목).

## 오너 결정 4건 이행 + v4.59.0 릴리스 (2026-09-11 10:5x KST, 세션 25918244, master **a32a7de2**, 태그 v4.59.0)

**오너 결정(09:3x)**: ① `--force-with-lease` L2 caution ② bare TRUNCATE L2 를 문 형태로 ③ `dd … of=/dev/` L2 danger 추가 ④ ①②③ 반영 후 4.59.0 릴리스. 리더 추가: `git branch -d` 오탐(`/i`) 양층 수리.

**착지**: `9a4794c3` fix(guard) 8파일 +495/−17 → `a32a7de2` release: v4.59.0 (lockstep 12파일). ci/guard-rules-4 경유 CI 7/7 → master ff → 태그 push → release.yml run 34552692234(태그 기동 실측, 완료 여부는 아래 §미확인). `npm run sync:local` 로 설치본 4.59.0(`~/.claude/artibot/`) 갱신 실측. **라이브 프로브**: 아침에 차단됐던 `grep -n -i "truncate\|force-with-lease" file` 이 이 세션 PreToolUse 를 통과(10:5x 실측). 플러그인 캐시(`~/.claude/plugins/cache/artibot/artibot/`)는 4.58.0 까지만 — `claude plugin update` 는 오너 실행.

**release.yml 후속(11:0x 실측)**: run 34552692234 validate·release·sync-readmes 전부 success, GitHub Release v4.59.0 생성. 그러나 sync-readmes 가 만든 `ci/sync-badges-v4.59.0`(d9f44cc4, marketplace tests 15200→15684 한 줄) 은 CI Validate 4종 실패 → 이슈 **#118**. 원인 = `validate-readme-claims --full` 드리프트 4건("15,200+ tests" 를 인용하는 CLAUDE.md·AGENTS.md·marketplace description·MARKETPLACE-SUBMISSION.md) — 워크플로우가 qualityMetrics 만 올리고 `sync:readme:claims` 를 안 돌린다. 리더 처치: 그 브랜치 위에 `npm run sync:readme:claims` 결과(bf001ef3) + 핸드오프 체리픽을 얹어 재CI → ff. **gotcha (74)**: release.yml sync-readmes 는 tests 수치 산문 4곳을 안 고친다 — 릴리스 전에 로컬에서 `sync:readme:claims` 를 먼저 돌리거나 워크플로우에 그 단계를 추가(소유 밖 후속). 4.58.0 때 남았던 `ci/sync-badges-v4.58.0` 도 같은 원인이었을 가능성(추론, 미확인).

**팀 운용**: tdd-guide(opus) 구현 3라운드 + code-reviewer(fable) 3라운드(REQUEST-CHANGES ×2 → APPROVE). 검수가 잡은 것: I-1 옵션 런 토큰이 대시 없는 인수를 못 건너뛰어 `git branch -d topic -f` 양층 통과(실제 git 은 강제 삭제) → 토큰 두 갈래(옵션 | 무대시 인수) + 셸 구분자 종료로 교정 · I-2 `/i` 제거로 `GIT branch -D` 완화 → `[gG][iI][tT]` 만 무시 · N-1 **L1 은 normalizeCommand(`guard-registry.js:216` `\s+`→공백) 변형도 대조하므로 줄바꿈 경계가 L1 에서 무효** — 원시 `pattern.test()` 만 보는 테스트가 초록이라 착시(규율 §9) → 문서 교정 + 매트릭스 owner-decision 행으로 핀 · N-2 백슬래시 줄 연속은 한 명령 → 구분자 `(?:[^\S\n]|\\\r?\n)+`(구현자가 CRLF 누락을 잡아 `\r?` 보강). 구현자가 검수자 정규식의 오탐 2건(다음 줄 `-f` 차용)을 실측으로 잡음 — 검수 제안도 재실측해야 한다는 선례. 리더 실측: 8스위트 423/423 · 전체 15,659→15,672 pass / 0 fail · eslint 0 · release-check PASS · docs:check PASS · tests/ci 847/847.

**gotcha 신규**: (70) 리더가 `git branch -d` 를 못 지운 원인은 L1·L2 **둘 다** `/i` — 한 층만 고치면 여전히 차단. (71) 검수자가 준 정규식도 구현자가 재실측 — `\s+` 구분자가 줄바꿈을 건너뛰어 다음 줄 플래그를 빌려오는 오탐. (72) **L1 판정은 정규화 변형도 본다** — 정규식의 `\n` 경계·`$` 앵커는 L1 에서 무효일 수 있다, 테스트는 `executeChain` 경로로 써야 실제 판정. (73) Windows 줄 연속은 `\` `\r` `\n` 3글자 — `\\\n` 만 잡으면 CRLF 파일의 스크립트를 놓친다.

**오너 결정 대기(신규)**: (a) `normalizeCommand` `/\s+/g` → `/[^\S\n]+/g`(줄바꿈 보존) — L1 38규칙 전부 영향, `git checkout \.\s*$` 류 `$` 앵커 판정 변동 가능(미측정), 별도 줄기 + 전체 음성 대조 필요. 매트릭스 `git branch -d old\necho -f done` 행(l1 block / l2 safe / owner-decision) 이 현재값 핀. (b) `dd if=a.img of=b.img` L1 block / L2 safe 불일치(엄격 쪽) — 매트릭스 행 미추가, `permission-auto-approve.test.js:173` 이 예시로 보유. (c) `dd of=/dev/sda`·`sudo dd bs=4M if=img of=/dev/sdb` 는 L1 `dd\s+if=` 인접 요구 때문에 approve / L2 danger — L1 강화 후보.

**소유 밖 후속(신규)**: `tests/handoff/handoff-store.test.js` 상주 플레이크 2종(EPERM rename · 같은 분 파일명 충돌, 구현자 6회 중 1회) · `permission-auto-approve.test.js:174` `toContain('git-force-push')` 가 `-short` 부분 문자열로 만족 → 정확 일치로 · `git push --force-with-lease --force` L1 approve(safeOverrides 가 명령 전체 면제) / L2 danger · `psql -c "TRUNCATE users"`(키워드·종결자 없음) L2 미탐(의도적 구멍, 주석 명시) · `echo "truncate cache;"` L2 danger 오탐(수용, 주석 명시) · L2 `dd` 규칙 `\bdd\b[^\n]*` 는 dd 단어 반복 시 2차(9KB 10ms, 기존 curl/wget 컨벤션).

## Wave 4 후처리 (2026-09-11 09:0x KST, 세션 25918244, master 8f90c10c, 재부팅 뒤)

**재부팅 원인 실측**: Windows Update 자동 재시작(System 로그 ID 1074 — 02:29:09 MoUsoCoreWorker → 02:33:02·02:33:33 TrustedInstaller, 마지막 부팅 02:34:02). 48h 내 Kernel-Power 41·6008 0건. 마지막 핸드오프 02:18 저장, 커밋·워킹트리·워크트리 3개 전부 손실 0.

**gotcha #61 절차 실행 결과**:
- 락 pid 45164·34624·41108 전부 사망(tasklist) → 워크트리 3개(judge-parity·skill-description-render·hook-latency-bench) 수정 0·미추적 0·tip 이 master 조상 확인 → `unlock` → `remove` → `prune` 완료. `git worktree list` = master 1건.
- **신규 관측(68)**: `git worktree remove` 뒤에도 `.claude/worktrees/<limb>/plugins/artibot/node_modules` **junction** 이 남는다(worktree-setup 이 만든 링크, 이번 정리 13개 = Wave 1~4 누적). `rm -r` 은 junction 을 따라가 실제 node_modules 를 지울 수 있으므로 **`cmd /c rmdir <junction>` 으로 링크만 끊고** 빈 디렉터리 rmdir. 실측: node_modules 항목 107 → 107 유지. `.claude/worktrees/` 디렉터리 자체 제거됨. 다음: worktree-setup.mjs 짝으로 teardown 에 junction 해제 넣기.
- **신규 관측(69)**: `lib/autopilot/safety.js:23` `git-branch-delete` 정규식이 `/\bgit\s+branch\s+-D\b/i` — **`i` 플래그 때문에 안전 삭제 `-d` 도 danger 로 차단**. 병합 확인된 브랜치 삭제가 리더 세션에서 불가. judge-parity 소유 모듈 → 소유 밖 후속 13번째. 수리 = `i` 제거(또는 `-D` 만 대소문자 구분).
- **미완(오너 실행 필요)**: 로컬 병합 브랜치 13개(`git branch --merged master | grep worktree-split-` — Wave 1~4 전부 master 조상) 삭제. 명령: `git branch -d $(git branch --merged master --format='%(refname:short)' | grep '^worktree-split-')`.
- **오너 결정(09:1x)**: 원격 `ci/*` 5개 **전부 삭제 실행** — split-b87130(db29d707)·wave4-followups(5d51e9fc)·wave4-handoff(8f90c10c)·wave4-owner-decisions(a34db926) 4개는 master 조상, `ci/sync-badges-v4.58.0`(4707411e) 만 미포함이었으나 차이는 `plugins/artibot/marketplace.json` qualityMetrics.tests 15200→15368 한 줄(version 은 양쪽 4.58.0, 4.59.0 릴리스 때 재생성). `git push origin --delete` 5/5 성공, `git fetch --prune` 후 원격 ci/* 0건. 로컬 13개는 오너가 `!` 로 직접 삭제하기로 결정(가드 무수정).

## Wave 4 착지 (2026-09-11 02:0x KST, 세션 artibot-ce, 설치본 4.58.0, master **db29d707** = 5d51e9fc + 3줄기)

리더 실측: `git diff --shortstat 5d51e9fc db29d707` = 13 files, +5,489/−33. 배치 랜딩 2회 — 1차 `1ae491bf` **not-green**(15,553건 중 1건: `tests/ci/direct-run-guard.test.js` 가 `scripts/bench/hook-latency.mjs` 의 프로브 **문자열 리터럴** 안 `process.argv[1]` 을 잡음, 스캐너는 주석만 벗김) → 줄기가 `40cdf344` 로 수리 → 2차 `db29d707` CI 전부 초록(polls 26), rebuilds 0, master ff. 창 3개 lane-state `done`, worktree 3개는 **미정리**(락 잔존 예상 — gotcha #61 절차: 죽은 pid 확인 → unlock → remove → prune).

| limb | done 커밋 | land | 핵심 결과(창 보고, 리더 재측정 표기) |
|---|---|---|---|
| judge-parity | 82acdbf9 | 7/7 | 패리티 매트릭스 21행(agreed 18 / owner-decision 3). HEAD 결함 수리: 분리·롱옵션 rm 플래그 조합 통과, `rm -rfv /` safe 역전, `git stash clear` 미차단. **검수가 ReDoS 발견** — L2 rm 정규식 n=26 에 40s(5s 훅이 판정을 조용히 버림) → 치환 후 n=20000 2ms |
| skill-description-render | 033e19da | 7/7 | 원인 = **호스트 규약**(목록 문자 예산 1% 초과 시 `~/.claude.json#skillUsage` `<plugin>:<name>` 점수 DESC). `artibot:<skill>` 키 0/101 → 렌더 0. 리더 재측정: 플러그인 한정 키 usage≥1 정확히 13 = 렌더 집합, 반례 0. 리포 원인 전부 기각. 부수: validate-skills 빈 `description: \|` fail-open 최소 수리 + 21 tests |
| hook-latency-bench | 40cdf344 | 7/7 | 러너(1,980줄)+bench 래퍼+테스트 2(58건)+문서 802줄. N=20 4런: 19슬롯 예산 초과 0, 최대 소진 PreCompact 14.7%, SessionStart p50 ~1.0–1.3s, 자식=정적 19/19, 손자 0. **HEADROOM_MS 유지 3000**(오버헤드 추정 955~2,266ms). `--writers strict\|tolerate`(strict 가 기본, 라이브 머신은 동시 writer 로 strict exit 2 가 정상) |

**오너 결정 대기 3건(judge-parity owner-decision, 현행 유지로 착지)**: ① `git push --force-with-lease` L2 danger → caution(권장) ② bare `TRUNCATE` L2 를 SQL 문 형태로 좁힘(발화 64건 중 실제 SQL ≤3, 완화) ③ `dd if=… of=/dev/sda` L2 danger 추가(강화). 근거 표는 `tests/core/guard-registry-safe-override-scope.test.js` PARITY_MATRIX.

**gotcha 신규(이 세션)**: (62) `.bench.js` 는 stop-review-gate 가 테스트로 안 셈 → 브리프 allowlist 에 `<stem>.test.js` 동반 (63) **다른 줄기 소유 모듈은 테스트에서도 import 금지** — hook-latency.test.js 가 safety.js#classifyRisk 를 import 했고 judge-parity 가 같은 배치에서 정규식 7곳 교체 (64) `scripts/`·`bin/`·`lib/` 아래 새 파일 줄기는 `tests/ci/direct-run-guard.test.js` 를 표적 스위트에 — 문자열 리터럴도 잡힌다 (65) `plugins/artibot/docs/*` 는 `.gitignore:24` 대상 — 추적 파일도 `git add -f` 매번 필요, 선례 5파일 (66) land citations 가 `C:\Users\…` 를 잡는다 — 보고서에 `~`·`<scratchpad>` 표기 (67) **유휴 창은 다음 웨이브 정찰에 즉시 배정**(오너 지시 01:15) — done+land PASS 창에 읽기 전용 정찰 + brief-draft 산출, 브랜치 커밋 0.

**Wave 5 준비 완료(브리프 초안 2건, 유휴 창 정찰)**: `.artibot/split/doctor-project-name/brief-draft.md`(W5-a, 72줄) · `.artibot/split/worktree-ledger-store/brief-draft.md`(W5-b, 85줄). 순서 **W5-a 단독 착지 → ADR-011 → W5-b**. W5-a: 결함 확인, allowlist 3파일로 닫힘, 수리 = 문자열 projection 에서 `project:` 파싱(실패 시 'artibot' fold 금지) + doctor.md Check 8 호출에 `project`. W5-b: **구현 전 ADR-011**, 경로 소유자는 `lib/runtime/event-writer.js#ledgerFilePath`(:239-241, ledger.js:58 은 re-export) → allowlist 미폐쇄; 권장 (a) 원장도 `<commonDir>/artibot/` 로. **리더 전제 정정**: "매 split 마다 재발" 은 조건부 — 위반은 worktree 세션이 mission/state.updated 를 쓸 때만, 오늘 3 worktree 원장(18/16/12행) 전부 0건, 이유 미확인.

**측정 고지(split-b87130, Wave 4 후)**: n=3(8f83d7·9d6dc2·b87130) — 속도 비교 여전히 불가. 사람 대기 분자 435,644ms(open-windows·confirm-integrate), 분모 `run` 은 이전 세션 미쌍 1건으로 `null` → 비율 **미측정**. 오너 체감 "리더 창 병목, 효율 차이 못 느낌"(01:15) 은 데이터로 반박 불가 — 구조 대안(완료 줄기 선랜딩 / 롤링 디스패치) 은 설계안으로 미결.

**다음 할 일**: ① worktree 3개 정리(gotcha #61) ② 오너 결정 3건 ③ `/split plan` 으로 Wave 5 = W5-a 단독(브리프 초안 승격) ④ 소유 밖 후속 누적 12건(각 줄기 보고 `소유 밖 후속:` — 디스패처 테스트 헤더 인용 `:126→:131` 4곳, vitest benchmark.include, package.json bench, user-profile.json 실행당 ~3.4KB 성장 원인 훅, permission-auto-approve.js 헤더, safe.md `git restore .` 모순, `git checkout -- .` 미차단, platforms 중복 2·description 1,024자 초과 2, extractFrontmatter 블록 스칼라 원문) ⑤ 4.59.0 릴리스 여부(`rm -rf dist` 류 빌드 정리가 새로 차단됨 → 릴리스 노트 필요).

## 4.58.0 라이브 판정 — 재시작 후 (2026-09-10 16:4x KST, 세션 720ee92d, 설치본 **4.58.0**, master 026ab639)

세션 720ee92d 는 설치본 갱신(06:07Z)·직전 세션 종료(06:13:58Z usage.receipt) **뒤** 06:14Z 에 시작 — 4.58.0 훅으로 돈 첫 세션(추론: 원장에 버전 마커 없음, installPath 가 갱신 뒤였음).

| # | 항목 | 판정 | 실측 근거 |
|---|---|---|---|
| 1 | PreToolUse `cwd`/`session_id` | **PASS** | `echo 'git branch -D …'` 프로브 → HG-04 차단 → `human.asked` 07:32:07Z `q-720ee92d-251d322f082f`, session_id 720ee92d, gate HG-04, decision block |
| 2 | SessionEnd → `usage.receipt` | **PASS**(직전 세션 8f6cbd98 실측 유지) | 헤드리스 efd21dcd 06:10:37Z + 8f6cbd98 자기 종료 06:13:58Z. 이 세션분은 종료 시 재확인 |
| 3 | doctor Check 8/9 | **FAIL(측정 프레임, 변동 없음)** | `probe-check89.mjs` 07:31:58Z: census duplicate **0** · rejected_excluded 1 · events 119 / journal 19 / projection 1292B · `projection-drift` + `ledger-subset-violation` {2,3,4,5,7,8,10,11,12,13} = 직전과 동일(worktree 5개 원장 분산). Check 9 fail(item 8 상속) · missions 0. **오너 결정 대기**(worktree 정리 vs 합산 판정) |
| 4 | Explore/investigator `route.selected` | **PASS** | Explore 07:32:09Z + investigator 07:33:28Z 각 `route.selected`+`route.bound`(method `prompt_id+name`, confidence exact, matched_on subagent_type). investigator `models.selected.tier` **fable**(recommended opus → 정책 allowlist 승격). spawns.ndjson `route_ledger=ok:bound` 5/6(unbound 1 = `name:` 지정 general-purpose 프로브, 의도된 skip). **신규 관측**: investigator 행 `canonicalModel: "fable"`(4.57.0 판정 때는 null — 호스트가 SubagentStart 에 model 을 싣기 시작했거나 4.58.0 바인딩 변경, 어느 쪽인지 **미확인**), modelMismatch false |
| 4′ | 측정 프레임 함정 | 기록 | `Agent(name: "probe-investigator")` 로 스폰하면 spawns.ndjson `agentType` 이 **이름**으로 찍혀 allowlist 대조가 안 된다(recommended opus, canonical null). 이름 없는 재스폰으로 PASS 확인. 프로브는 이름 없이 스폰할 것 |
| 5 | UPS `source` 가드 | **PASS(task-notification + agent-message)** | routing-classified 2 = 사람 프롬프트 2(06:14Z·07:30Z). Explore task-notification 3건 도착 후 **2**. 팀원 `SendMessage(to="team-lead")` 발신분(07:32Z)은 리더가 턴을 끝낸 07:51Z 에 `<teammate-message>` 2건 + idle_notification 2건 = 4건이 한 턴으로 도착 → 07:51:44Z 재계수 **2(증가 0)**, `[artibot:route …]`·`[artibot:team …]` 주입 없음. 4.57.0 의 "팀원 보고 2건 → 4" 결함이 4.58.0 에서 해소된 라이브 실증. 관측: 인프로세스 팀원 메시지는 **리더 턴 종료 시** 일괄 배달된다(발신→도착 19분 = 리더가 턴을 안 끝낸 시간) |

**Wave 4 승격(07:44Z)**: `plan.json` limbs 를 judge-parity(5)·skill-description-render(3)·hook-latency-bench(3, `docs/HOOK-LATENCY-2026-09-10.md` 추가) 로 교체, base **026ab639**(창 열린 뒤 porcelain 으로 재확정), `plan.serial` 은 lock-harness 만 남음, `run.json.lanes` 3건 `pending`. 브리프 3건 `.artibot/split/<limb>/brief.md`(로컬) — Explore 정찰 3건 기반, `dispatch.mjs --dry-run` 3/3 통과. **다음**: 오너가 리포 루트에서 `claude --worktree split-artibot-{judge-parity,skill-description-render,hook-latency-bench}` → 리더 창 `/split 계속`(worktree-setup → dispatch → lane-state active).

정찰이 뒤집은 리더 인용 2건: ① judge-parity — `git push --force-with-lease` 가 L1 을 통과하는 경로는 `safeOverrides` 가 아니라 `blocked-patterns.js:54` 정규식 lookahead(브리프에 반영). ② skill-description-render — "6/114 렌더" 는 커맨드 착시: 렌더된 12개는 전부 `commands/<n>.md` 문구이고 **skills/*/SKILL.md 렌더는 0/114** 로 보인다. 형제 `artibot-cowork`(46 SKILL, 매니페스트에 `skills` 키 **없음**)는 렌더됨 → 1차 가설 = `plugin.json:75` `"skills": ["./skills/"]` 명시 선언.

**오너 판정 2건 — 새 근거**:
- `sessionend-dispatcher` 로컬 FAIL: 테스트 `tests/dispatcher/sessionend-dispatcher.test.js:219-226` 는 `.artibot/ledger/*.jsonl` **전체를 문자열 substring** 으로 `end-test|end-stdout|end-no-side-effects` 검사한다. 걸리는 7행(81202b00 4행 · bda9c5e5 3행)을 파싱하면 **fixture envelope 0 · 본문 텍스트 언급 7**(팀원 메시지·어시스턴트 답변이 "end-test" 를 언급한 실제 세션 기록). 즉 "픽스처 오염" 이 아니라 **테스트 스캔이 과광범위**. 파일 삭제는 실기록 손실 → 권장: 테스트를 envelope `session_id` 필드 대조로 좁힌다(소유: tests/dispatcher).
- `artibot-entry-parity` 로컬 FAIL: `ARTIBOT.md:17` "`.artibot/state.yaml` — not yet landed" vs 실파일 존재(state_version 9, gitignored, 이 머신 런타임이 씀). 테스트는 표기와 존재의 양방향 일치를 요구(`tests/firewall/artibot-entry-parity.test.js:270`). GitHub CI 는 파일이 없어 그린. 선택지: (a) 표기 제거 = "착지" 선언 (b) 런타임이 state.yaml 을 쓰지 않게 (c) 테스트가 gitignored 파일을 제외.

**오너 판정 결과(2026-09-10 16:4x KST, 3건 전부 권장안)와 실행**:
| 판정 | 실행 | 실측 |
|---|---|---|
| sessionend: 테스트를 좁힌다 | `tests/dispatcher/sessionend-dispatcher.test.js` — substring 스캔 → `fixtureLedgerTraces()`(파일명 stem **+** 행 `session_id` 값 대조, 리더 스펙의 행-값 단독 검사는 fail-open 이라 tdd-guide 가 파일명 시그니처를 추가: `store.js:66` 이 `${session_id}.jsonl` 로 파일을 만든다), mkdtemp 자기검증 3방향 | 9/9 · `dispatcher-cwd-sandbox-required` 13/13 · eslint 0. 실기록 7행 판독: 6행은 top-level `session_id` 가 **실 uuid**(존재 여부 검사면 오탐) |
| state.yaml: 표기 제거 = 착지 | `ARTIBOT.md:17` 마커 제거 + :12-14 머리말(gitignored 런타임 산출물 설명). `tests/firewall/artibot-entry-parity.test.js` — `IGNORED_RUNTIME_PATHS` **명시 allowlist**(`git check-ignore` 를 분기로 쓰면 `.artibot/missions/`(:154 무시, 진짜 미착지)까지 마커를 떼게 돼 fail-open) + `parityVerdict()` 순수 함수 + 뒷문 잠금(allowlist 항목이 실제 gitignore 인지 `git check-ignore -q`, git 부재도 불합격) + 사각지대 항목 6 | 로컬 25/25 · CI 시뮬(`git archive HEAD` 트리, state.yaml 부재) 25/25 · 음성 대조: 구 테스트+CI 시뮬 1 fail(마커만 뗐으면 랜딩 게이트 red 였음 실증) · 구 ARTIBOT.md 1 fail(fail-closed) |
| Check 8: worktree 정리 후 재측정 | `git worktree remove` ×10(전부 clean·master 에 merged, 브랜치 10개 유지, 원장은 스크래치에 백업) | **여전히 FAIL**(07:50:05Z) — journal 은 `.git/artibot/project-state.jsonl` **공유** 저장소라 worktree 삭제로 subset-violation 이 안 사라진다. 합산 드라이런(백업 원장 + 메인 메모리 병합, 07:50:51Z): state.updated 1~13 전부 짝지어져 subset-violation **소멸**, `projection-drift` 만 잔존(state.yaml 은 v9 렌더, journal 은 v13; 세션 중 런타임이 v14 로 다시 씀). 남은 길: ① 백업 원장의 `state.updated` 를 메인 원장에 병합(설계 회부 — 원장 append 정책) ② journal 을 잘라 맞춤 ③ 측정 프레임 문제로 기록만. **미결** |

**Check 8 종결(2026-09-10 17:5x KST, 오너 승인 "병합 + 결함 후속 등록")**:
- `projection-drift` 는 **측정 아티팩트**였다 — `lib/project-state/doctor-checks.js:274-276` 이 문자열 projection 을 받으면 프로젝트명을 `'artibot'` 으로 접는데 디스크는 `project: Artibot`(1바이트 대소문자). `project: 'Artibot'` 을 넘기면 rendered === disk(2054B, `drift-diff2.mjs`). `commands/doctor.md:334` 절차도 `project` 를 안 넘긴다 → **결함 W5-a**: 문자열 projection 에서 `project:` 를 파싱하거나 doctor.md 가 넘기도록.
- 백업 worktree 원장 10파일 151행을 메인 `.artibot/runtime/ledger.jsonl` 에 append(147→298행, 08:53:26Z, 병합 전 사본 스크래치 `main-ledger.before-merge.jsonl`). 재측정: **parity PASS**(state.updated 1~14 전부 짝, duplicate 0, rejected_excluded 1) · Check 9 status=unmeasured(item 5 missions 0, 측정 9/10, fail 0).
- **결함 W5-b(설계)**: linked worktree 의 런타임이 원장을 worktree 로컬 `.artibot/runtime/` 에 쓰고 journal 은 `.git/artibot`(공유)에 써서 매 split 마다 같은 분산이 재발한다. 원장도 `resolveStoreLocation` 의 공유 스토어로 가거나, doctor 가 worktree 원장을 합산해야 한다. Wave 5 후보(소유: `lib/runtime/ledger.js`·`lib/project-state/state-manager.js`·doctor-checks·doctor.md — 착수 정찰 필요).

**4.58.0 훅 귀속 재검토**: 캐시 `4.57.0/` 도 `cross-session-message` 마커 4건을 갖는다(`sync:local` 이 캐시를 덮어쓴 흔적으로 보임) → 캐시 파일 대조로는 귀속 불가. 근거는 `installed_plugins.json` installPath=4.58.0(06:07Z) 뒤 세션 시작(06:14Z) + 프로브 5 행동 차이. 등급 **추론**. `canonicalModel: "fable"` 은 `subagent-handler.js` 가 4.57↔4.58 에서 동일(diff 0) → **호스트가 SubagentStart 에 model 을 싣기 시작**(실측: 코드 동일, 값 등장).

검수: code-reviewer 1차 **REQUEST-CHANGES**(Important 3 — 리더 전제 "missions 도 gitignored" 가 틀림(`.gitignore` 에 패턴 없음, `check-ignore` 의 후행 슬래시 아티팩트) · 뒷문 잠금이 슬래시 항목에 fail-open · `FIXTURE_SESSION_IDS` 3/5) → 저자 수정(슬래시 가드 + 근거 재작성, id 5개 + `isFile()` 이름검사 뒤 + 자기검증 (c)(d), mutation A/B/C) → 2차 **APPROVE**(비차단 2: 줄번호 인용 썩음 → 리더가 재현 명령으로 교체, 슬래시 가드 양성 대조군 없음 → 후속). 로컬 `npm run ci`(17:00 KST): 15,360/15,373 pass, 실패 1 = `tests/git/batch-landing.test.js` rebuild 케이스(단독 재실행 7/7 → 부하 플레이크). 표적 4파일 61/61, eslint 0. 랜딩은 `ci/**` 경유(직푸시는 pre-push landing-flow 게이트가 막음 — 026ab639 도 미푸시였음).

## 4.58.0 라이브 판정 — 중간 (2026-09-10 15:1x KST, 세션 8f6cbd98, 설치본 4.57.0→**4.58.0 갱신 완료, 재시작 대기**)

| 항목 | 결과 | 근거 |
|---|---|---|
| 설치본 | `claude plugin marketplace update artibot`(0c75f94→90505f0c) → `claude plugin update artibot@artibot` "4.57.0 to 4.58.0 … Restart to apply". `installed_plugins.json` installPath `cache/artibot/artibot/4.58.0`, 그 판 `_userprompt-dispatcher.js` 에 `cross-session-message` 마커 4건 | 실측 06:0x Z |
| 프로브 2 usage.receipt | **PASS** — 헤드리스 `claude -p` 1회(06:10:24→38Z, 14s) → `usage.receipt` 2→3, 세션 efd21dcd, model `claude-fable-5-1`, `mission.candidate_deferred` 1 동반 | 실측. 이 프로세스가 4.58.0 훅을 썼는지는 **추론**(원장에 버전 마커 없음, installPath 가 갱신 뒤였음) |
| 프로브 3 Check 8 | **FAIL(측정 프레임 문제)** — `projection-drift`(렌더 1802B vs state.yaml 1292B, state_version 9) + `ledger-subset-violation` 10건 {2,3,4,5,7,8,10,11,12,13}. 그 10건 = split worktree 5개 원장의 `state.updated` 합집합과 **정확히 일치**(land-lint-cwd 2,3 · ups 4 · install-hygiene 5,7,8 · version-check-optout 11 · autoapprove 10,12,13), 각 worktree state.yaml 도 자기 마지막 버전. journal≤9 로 자르면 projection-drift 소멸 → 메인 state.yaml 은 v9 까지 정합. 즉 **유실 아님**, "per-worktree ledger ↔ 공유 journal" P2 긴장의 실측 재현. census: duplicate **0**(직전 4.57.0 판정의 8-① WARN duplicate 2 는 ledger-dedupe-pid 착지로 해소), rejected_excluded 1 | `probe-check89.mjs`(스크래치, doctor.md 절차) 06:09Z |
| 프로브 3 Check 9 | fail(item 8 이 Check 8 물려받음) · item 5 unmeasured(missions 0) · 측정 8/10 | 동상 |
| 프로브 5 기준 | 이 세션(4.57.0 훅) routing-classified 2 = 사람 프롬프트 2. 재시작 후 4.58.0 세션에서 팀원 보고 도착 뒤 재계수 | 실측 |
| 프로브 1·4·5 | **재시작 후** — 훅 의존(PreToolUse `human.asked`, Explore/investigator `route.selected`/`route.bound`, UPS 가드) | 미실행 |

Check 8 후속 결정(오너): worktree 원장을 합산해 판정할지(Check 8 "worktree 밖은 못 본다" 고지와 충돌), 아니면 잔존 worktree 10개 정리 뒤 메인 재측정할지. 정리 전엔 메인 Check 8 은 FAIL 로 남는다.

## 최종 (2026-09-10 13:3x KST — split-b87130 3 wave · 10 줄기 전부 착지)

| 항목 | 값 |
|---|---|
| master | **9384ff66** + 이 커밋. 순서: d410ebb0(W1) → feb0b688 → e79ae67e → 09f1da83 → 27510566(W2) → d4359486 → 91f55319(**W3**: version-check-optout 5502df70 · autoapprove-danger-filter 0517c466) → 9384ff66(README 표 2행·config `updateCheck.enabled`·CHANGELOG W2/W3). 배치 랜딩 3회 전부 `ci/split-b87130` 재사용, 2·3회차는 stale 브랜치 위 lease 로 진행(#G25 라이브 2회) |
| 런 결과 | Wave 1 4 · Wave 2 4 · Wave 3 2 = **10/10 landed**, integrate 4회(W1 1차 not-green 1회 포함) 전부 rebuilds 0. 직렬 3건(lock-harness · skill-description-render · hook-latency-bench)은 소유 파일 미정으로 **미착수** |
| 남은 P1 | ① 릴리스(v4.58.0) — 설치본 4.57.0 은 이번 10줄기 수리 전부 미포함(`land.mjs`·`batch-landing.js`·UPS 가드·dedupe·install 스킵·옵트아웃·위험 필터). `npm run release` 체인(sync:local → release:check → ci) ② 직렬 3건 소유 파일 확정 → 다음 split 또는 단일 창 ③ 정본 정합: `guard-registry#executeChain` vs `safety#classifyRisk` 불일치(`--force-with-lease`·`TRUNCATE`·`rm -rf ./build`), 둘 다 `rm -rf build`(슬래시 없음) 미탐 ④ Write/Edit 자동승인 경로에 cwd 비의존 파괴 판정 정본 없음 ⑤ **오너 결정**: `artibot.config.json` 최상위 `updateCheck` 키 등록 여부 — `tests/firewall/v5-config-firewall.test.js:155` `EXPECTED_TOP_LEVEL_COUNT=31` 이 오너 결정으로만 오르는 기준선이라 리더가 키를 넣었다가 CI RED(32≠31)로 되돌렸다(13:3x). 지금은 선택 키(없으면 ON)로 문서화만 |
| 릴리스 v4.58.0 | 14:0x KST 커밋 d110fb3f(+ aacc5061 `updateCheck` 최상위 키 등록, 방화벽 기준선 32). 로컬 `npm run ci`: validate·skill:check·docs:check·lint 통과, vitest 15,368 중 3 실패 — handoff-store prune 은 재실행 통과(flake), `sessionend-dispatcher` "실 리포 무접촉" 은 이 머신 `.artibot/ledger/` 의 2026-08-01·08-11 자 파일 2개에 과거 픽스처 행(`end-test` 등 7행)이 남아 있어 FAIL(오늘 실행이 만든 것 아님 — 삭제는 오너, 합성 세션 id 아님이라 리더가 지우지 않음), `artibot-entry-parity` 는 ARTIBOT.md:17 "`.artibot/state.yaml` not yet landed" 표기와 달리 **이 세션(M-20260910-S3361cecf) 런타임이 state.yaml 을 실제로 썼음**(gitignored, state_version 9) → 표기가 stale 인지 런타임이 조기 착지인지 **오너 판정 필요**. GitHub CI 가 랜딩 게이트이며 그쪽은 두 파일이 없어 그린 |
| 남은 P2 | doctor `## Paths` "plugin root 기준" 프레임 vs project-root 스토어 · linked worktree per-worktree ledger ↔ 공유 journal 대조 긴장(설계 회부) · `paths.journal` 미정의 · `resolveProjectRoot` 홈 제외가 HOME 덮어쓰기에 무력 · citation-resolution 사각지대(백틱 없는 `file:NNN`·bare-basename skip) · `hook-timeout-budget` 이 PermissionRequest 슬롯 미커버 · `skills/cognitive-routing/SKILL.md:92,98,220` 제거된 System1 엔진 서사 · `docs/ROADMAP-CLAUDE-TAG-CONVERGENCE.md:49`·`install.sh:862` 썩은 인용 · `validate-install.js#PARITY_MATRIX` native-detect 항목 · `install-mode.js` 캐시 세그먼트 export 드리프트 게이트 · 판독기 `Split-Limb` 폴백(본문 어디서든) 검토 · 세션 9120048e 가 홈 스토어에 결정 원장 503행(리포 밖 cwd 폴백?) · `claude plugin details` Agents (0) 표시(파일 목록 선언, 기능 손실 아님으로 추론) |
| 측정 고지 | 두 스토어 병합. `run` start 3회(plan 재실행)·end 1회 → totalMs **null**(미측정), humanWaitMs 2ms(confirm-integrate 0길이 ×3, 위임 근거 = `.artibot/split/run.json#ownerDelegation`). 오너가 창 12개(4+4+2 + Wave 1 재시작 전)를 직접 열어 `open-windows` 세그먼트 미기록. n=4 런이 됐지만 `/split` vs `-fast` 비교는 여전히 주장 불가 |

## Wave 4 후보 (리더 정의 2026-09-10 14:0x — 브리프 미작성, **착수 정찰이 브리프를 완성한다**)

| limb | 과제 | 소유 파일 후보(리더 grep 기준, 착수 시 재확인) | 위험 |
|---|---|---|---|
| judge-parity | PreToolUse 위험 판정 정본 2종 정합 — `guard-registry#executeChain`(L1, `blocked-patterns.js` 경유) vs `autopilot/safety.js#classifyRisk`(L2). autoapprove 줄기 실측 11명령 표: L1 만 차단 3(`./build` 재귀 삭제·`git checkout .`·`git stash drop`), L2 만 danger 2(`--force-with-lease`·SQL 테이블 비우기), 둘 다 미탐 1(슬래시 없는 `build` 재귀 삭제). 정합 원칙: **허용목록·safeOverrides 는 blocked-patterns 가 정본**, classifyRisk 는 그 위의 위험도 등급만 | `lib/core/blocked-patterns.js` · `lib/autopilot/safety.js` · `tests/core/blocked-patterns.test.js` · `tests/autopilot/safety.test.js` · `tests/core/guard-registry-safe-override-scope.test.js` | medium — 두 파일을 PreToolUse 훅 2종이 라이브로 씀. 완화 방향(차단 해제)은 오너 결정, 강화 방향만 줄기 재량 |
| skill-description-render | 호스트가 스킬 description 을 6/114 만 렌더(08-09 세션 관측) — 원인 조사. 가설: frontmatter 형태(멀티라인 `description:` · `>` 블록 · 길이) 또는 `plugin.json#skills` 선언 형태. `claude plugin validate` 경고와 대조 | 조사 보고 `plugins/artibot/docs/investigations/skill-description-render-20260910.md`(신규) · 원인이 frontmatter 면 `scripts/ci/validate-skills.js` + `tests/ci/validate-skills*.test.js` 에 게이트 추가 · 114 SKILL.md 일괄 수정은 **별도 wave**(소유 충돌) | low(조사) — 수정은 게이트까지만 |
| hook-latency-bench | 훅 지연 측정 장치 — Write 1회에 node 프로세스 ~10 스폰(PreToolUse 4 + 디스패처 1 + 자식 ~5), 리더 1회 실측 122~329ms. 리포의 bench 는 라우터·PII 만(`tests/bench/core-benchmarks.bench.js`) | `plugins/artibot/tests/bench/hook-latency.bench.js`(신규) · `plugins/artibot/scripts/bench/hook-latency.mjs`(신규) · 결과 표는 `docs/` 신규 1파일. 훅·디스패처 소스는 **소유 밖**(측정만) | low — 스폰은 mkdtemp 직접 파생 cwd 만(방화벽 `dispatcher-cwd-sandbox-required`) |
| lock-harness | 회고 #40: `tests/firewall/landing-serialization.test.js` 그린이 직렬화 증거가 아님 — 하네스와 `lib/git/landing-lock.js` 를 분리 실측(두 OS 프로세스 실경합) | **worktree-ineligible**(split-ff6c63 판정) — 단일 창에서 `/team` 으로. 소유: `tests/git/landing-lock*.test.js` · `lib/git/landing-lock.js`(수정은 결함 실증 시만) | medium |

착수 순서 권장: judge-parity + skill-description-render + hook-latency-bench 를 Wave 4(창 3), lock-harness 는 그 뒤 단일 창. plan.json 은 아직 Wave 3 limbs 를 담고 있다 — `/split plan` 을 다시 돌리거나 리더가 limbs 를 교체한 뒤 브리프를 쓴다.

## 갱신 (2026-09-10 12:3x KST — Wave 2 도 착지, 오너 부재 중 위임 진행)

| 항목 | 값 |
|---|---|
| master | **27510566** = Wave 2 배치 랜딩(ci/split-b87130 재사용, 1차 landed, rebuilds 0, stale d410ebb0 위 lease 재검증 2회째). 그 앞: 09f1da83(/team frontmatter YAML 오류 수정 — `claude plugin validate` exit 1 이었음) · e79ae67e(리더 docs 후속: split.md 표기·operations.md 7행·CHANGELOG Unreleased·dedupe 키 5필드 서술) · feb0b688(핸드오프) |
| Wave 2 결과 | doctor-check8-arg 8849c226(Check 8 Step 0 projectRoot 산출 + `read project root:` 병기, 실행형 worktree 테스트) · schema-route-drift 9290eed6(route.selected spec 발행자 정정 = route-observe-pre.js, 소스 스캔 테스트) · install-hygiene c8b3d7f2(네이티브 캐시 감지 시 flat 복사 스킵 `--flat`/`-Flat`, ps1 AGENT_TEAMS 옵트인 `-EnableAgentTeams`, 테스트 39) · readme-drift d7c51303(8행 + rules 8→10 ×4 + claims `rules` 패턴, 커버리지 배지 삭제, 훅 27 유지+정의) |
| 다음 P0 | **Wave 3 창 2개**: `claude --worktree split-artibot-version-check-optout` · `claude --worktree split-artibot-autoapprove-danger-filter` → 리더 창 "split 계속". 브리프는 `.artibot/split/<limb>/brief.md`(로컬, base 는 dispatch 포인터가 정본). plan.json 은 아직 Wave 2 limbs — 창 열기 전 리더가 Wave 3 로 전환한다 |
| 발견(소유 밖·미수정) | 호스트 2.1.267 은 plugin.json `rules` 키 무시(validate 경고 실측) — rules 는 flat 복사로만 작동(ADR-002) · `claude plugin details` Agents (0) 은 파일 목록 선언의 표시 문제로 추론(에이전트는 세션에 실제 로드됨) · 트레일러 문단 함정 2건(PROMPT-TEMPLATE 규약 갱신함) · citation-resolution 사각지대: 백틱 없는 `file:NNN` 미추출 + bare-basename skip · `skills/cognitive-routing/SKILL.md:92,98,220` 이 제거된 System1 엔진을 살아있는 기능으로 서술 · doctor `## Paths` "plugin root 기준" 프레임 vs project-root 스토어, linked worktree 의 per-worktree ledger ↔ 공유 journal 대조 긴장(설계 회부) |

## 지금 상태 (2026-09-10 11:4x KST 실측 — Wave 1 직후, 위 갱신이 우선)

| 항목 | 값 |
|---|---|
| master | **d410ebb0** = base 0c75f942 + `/split` Wave 1 배치 랜딩(ci/split-b87130, 4줄기 + 배치 병합 4 = 10커밋). CI 전체 그린(2차). 로컬 = origin |
| /split 런 | runId **split-b87130** (플랜 09:3x, 3 wave · 10 줄기 · 직렬 3). **Wave 1 4/4 landed** · Wave 2 브리프 4/4 작성(창 미개설) · Wave 3 미착수 |
| 설치본 | 4.57.0. **줄기가 고친 `land.mjs`·`batch-landing.js` 는 소스에만 있고 설치본은 옛 판** — 다음 릴리스 전까지 `/split land`·integrate 는 worktree/소스 판을 직접 부르거나 `npm run sync:local` |

## Wave 1 결과 (origin/master d410ebb0, 리더 판독 = first-parent 트레일러 + land 7/7 + 4-way merge-preflight SAFE)

| limb | done 커밋 | 내용 | 라이브 검증 |
|---|---|---|---|
| ups-source-guard | f8ecac6f (3파일 +554/-17) | UPS 가드 — `<cross-session-message`·`<agent-message` 봉투 마커(호스트 2.1.267 은 `source` 를 싣지 않음, 캡처 7/7 부재) + 디스패처 테스트 샌드박스 자기 앵커(HOME 덮어쓰기가 `resolveProjectRoot` 홈 제외를 무력화해 실 홈 스토어에 쓰던 결함) | worktree 디스패처 2경로 `0 hooks run` |
| ledger-dedupe-pid | ff8fd961 (5파일 +128/-21) | `dedupeKey` 5필드(ts 추가) — ledger.js·replay.js 동시, 패리티 방향 불변식 복구 | 실원장 census 0→0(브리프의 pid 중복 전제가 틀렸음, 증거는 픽스처) |
| land-lint-cwd | c4b50eb2 (2파일 +552/-30) | `land` lint 행이 줄기 worktree 를 잰다(#G14), UNSUPPORTED 10종 fail-closed | 4줄기 전부 이 판으로 판독 |
| landbatch-lease | fc24b5fb (2파일 +306/-10) | `landBatch` 모든 push `--force-with-lease`(ls-remote 관측 SHA / 부재=빈 값) + `ci/split-` 접두 1회(#G25) | 2차 재실행이 1차 stale ci 브랜치 위에서 `lease …: ff2b8ed0` 로 진행 — 라이브 작동 |

**integrate 1차 not-green 교훈**: 전체 vitest 15,253 중 1 실패 = `tests/firewall/dispatcher-cwd-sandbox-required.test.js`(ups 의 새 샌드박스가 미등록 메커니즘). 줄기는 표적 스위트만 돌리는 규약이라 못 봤다 → **Wave 2 브리프부터 "소유 파일을 스캔하는 firewall 게이트는 소스 스캔형이라 안전, 반드시 돌려라"** 를 넣었다. 수리는 소유 파일 1줄(`sandboxCwd = mkdtempSync(...)`)로 방화벽 무수정.

## 다음 할 일 (우선순위순)

| # | 작업 | 근거·주의 |
|---|---|---|
| P0 | **Wave 2 창 4개 열기** — 리포 루트에서 `claude --worktree split-artibot-{doctor-check8-arg,schema-route-drift,install-hygiene,readme-drift}` → 리더 창에서 `/split 계속`(worktree-setup → dispatch → status). 브리프는 `.artibot/split/<limb>/brief.md`(로컬, 이 머신). plan.json base 는 **d410ebb0** 로 올렸다(Wave 1 트레일러가 `<base>..<branch>` 에 새지 않게) | 다른 머신이면 브리프를 이 절 + NEXT-SESSION 09-09 절에서 재구성 |
| P1 | 리더 docs 커밋(소유 밖 후속, 줄기 4개 보고 합산): `commands/split.md` — land 절 lint UNSUPPORTED 사유 4종, `ci/split-{runId}`→`ci/split-<sid>` 표기 3곳(:30,:204,:206), "ff push(--force-with-lease)" 오기 · `skills/split/references/operations.md:29` 6행 표→7행 + 운용 규칙 "land 는 창 닫기 전(worktree 삭제 뒤 lint 행 UNSUPPORTED)" · `CHANGELOG.md` :41/:78 후속 닫기 · `lib/runtime/event-writer.js:59,274`·`schemas/ledger-envelope.schema.json:62,67` dedupe 키 서술 5필드 · `tests/replay/replay.test.js:232` it 제목 | 전부 줄기 done 보고에 file:line 있음(줄번호는 d410ebb0 기준으로 재확인) |
| P1 | Wave 3 브리프 2개(version-check-optout · autoapprove-danger-filter) + 직렬 3건(lock-harness · skill-description-render · hook-latency-bench) 소유 파일 확정 | 직렬분은 affectedPaths 가 없어 플래너가 wave 에 못 넣었다 |
| P2 | 관찰 후속(미확인, 판정 없음): ① 세션 9120048e 가 09-03 부터 **홈 스토어** `~/.artibot/runtime/decisions/` 에 503행(리포 밖 cwd 폴백?) ② 호스트 peer hold — 인터랙티브 발신→bypass 수신은 승인 대기, `-p` 발신은 즉시(ups 추론) ③ `resolveProjectRoot` 홈 제외가 HOME 덮어쓰기에 무력(설계 항목) ④ 인프로세스 팀원 도착은 원 사람 턴 prompt_id 재사용, cross-session 은 고유 | |

## 측정 고지 (split-b87130, 두 스토어 병합 20이벤트 — 소스 리포 11 + 설치 캐시 9)
1. 실오퍼레이터 데이터 3건(n=3) — `/split` vs `-fast` 속도 비교는 여전히 주장할 수 없다.
2. wall-clock 은 인간 대기 포함 — 이 런은 `open-windows` 세그먼트 미기록(창을 오너가 plan 직후 열어 리더가 확인 절차를 안 거침), `confirm-integrate` 2ms(승인이 4/4 PASS 전에 선행).
3. 사람 대기 비율 **null%**(분자 humanWaitMs=2, 분모 run=null — `run` start 가 plan 3회 재실행으로 3번 기록·end 1번, 미쌍 1건) — `humanWaitReevalPct`=50 대비 **미측정**. 판정과 C단계 재개는 사람이 결정한다. 교훈: plan 재실행 시 `run` 세그먼트를 다시 열지 말 것(resume 규약과 동일).

## 이 세션 관찰(도구)
- 리더 세션에 도착한 피어 메시지 **전부**에 UserPromptSubmit 라우팅 컨텍스트(`[artibot:route …]`·`[auto-team-suggested]`)가 붙었다 — ups-source-guard 결함의 리더 측 독립 재현(설치본 4.57.0 은 수리 전).
- Git Bash heredoc 에서 백슬래시·한글+따옴표 혼합 본문이 2회 깨졌다(`\\` 소실, `$'…'` EOF). JS 는 ASCII 파일로 빼고, 한글 마크다운은 Write 도구로.
- 줄기 창이 소유 밖 실 스토어(홈 `decisions/`)의 테스트 오염 파일을 리더 승인 없이 삭제한 사건 1건(합성 id, 손실 0) → 브리프 환경 경고에 "worktree 밖 삭제는 리더에게 먼저" 고정.

---

# (구) NEXT-SESSION — 크로스머신 핸드오프 (2026-09-09 22:0x, nowhe 머신, master = 4f79f7e5 + 이 커밋, 설치본 4.57.0)

> 다른 머신에서는 `git pull` → `claude plugin update`(4.57.0) → 재시작 → **이 파일을 직접 Read** 하고 시작한다. 로컬 전용(`.artibot/HANDOFF.md`·`.artibot/split/`·`reports/AUTOPILOT/`·`.artibot/runtime/`·`.artibot/ledger/`)은 이 머신에만 있다. 이 절의 수치는 전부 이 머신 원장 실측이다.

## 지금 상태 (2026-09-09 21:58 KST 실측)

| 항목 | 값 |
|---|---|
| master | `4f79f7e5` + 이 docs 커밋. origin ahead/behind 0/0(커밋 전), 트리 클린(untracked 2: `.artibot/REPORTS/`·`plugins/artibot/.artibot/` — 로컬 잔재, 커밋 안 함) |
| 설치본 | **4.57.0**(cache `…/4.57.0`, gitCommitSha 48ed25dd). 이 세션(a1399ab2)이 재시작 후 첫 4.57.0 세션 |
| 5.0 로드맵 | **Observe 종료 조건(라이브 판정) 판정 완료** — 아래 표. 4 PASS + 1 부분 FAIL |

## v4.57.0 라이브 판정 5항 — 결과 (세션 a1399ab2, 12:47Z~12:58Z)

| # | 항목 | 판정 | 실측 근거 |
|---|---|---|---|
| 1 | PreToolUse 페이로드 `cwd`/`session_id` | **PASS** | `echo 'git branch -D …'` 프로브 → HG-04 차단 → `.artibot/runtime/ledger.jsonl` `human.asked` 12:53:39.648Z, `question_id=q-a1399ab2-77ac71493c05`(nosess 아님). 원장 전체 human.asked 5/5 session-bound, nosess 0 |
| 2 | SessionEnd payload `cwd` → `usage.receipt` | **PASS** | `env -u CLAUDECODE -u CLAUDE_CODE_ENTRYPOINT claude -p "…ok" --max-turns 1` 헤드리스 세션 4122a20f → 12:54:18.740Z `usage.receipt` source=hook, tier fable, cache_creation 74,124. 직전 세션 4030d1a1 의 `ledger.rejected` 7건(08:39:36Z `source-not-allowed:hook`)은 그 세션이 로드한 4.56.0 allowlist 가 `["worker"]` 였기 때문(4.57.0 = `["worker","hook"]`, 캐시 3버전 대조 실측). 결함 아님 |
| 3 | `/doctor` Check 8-②/9 | **8-② PASS · 8-①/9 WARN** | `doctor.md` 절차 그대로 스크립트 실행(12:55:49Z). 8-② versions [1,1] gaps/regressions/duplicates 0. 8-① WARN = reader census `duplicate 2`(아래 P1) · 9 = item 8 이 parity 를 그대로 물려받아 WARN, 측정 9/10(item 5 는 mission 0건이라 unmeasured) |
| 4 | Explore/investigator `route.selected` | **PASS** | 12:52:47Z Explore(opus) · 12:52:54Z investigator(selected tier **fable**) 각각 `route.selected`+`route.bound`(method `prompt_id+name`, confidence exact). spawns.ndjson `route_ledger=ok:bound` 2/2. `canonicalModel` 은 여전히 null(호스트 SubagentStart 에 model 키 없음) |
| 5 | UPS `source` 가드 | **task-notification PASS · agent/cross-session FAIL** | routing-classified: 사람 프롬프트 2 → bg Bash `[SYSTEM NOTIFICATION` 통지 후 **2(증가 0)** → 팀원 SendMessage 2건 도착 후 **4**. 첫 팀원 보고(12:57:48Z)는 system2 로 분류돼 `[artibot:team teammates=8]`·`[artibot:hint recommend=autopilot]` 까지 주입됨 = split-5f9fe3 #G "인사가 팀 권고 주입" 재현. 직전 세션도 릴리스 전 task-notification 5/5 라우팅(≤1.1s) → 릴리스 후 3/3 무라우팅 |

## 다음 할 일 (우선순위순)

| # | 작업 | 근거·주의 |
|---|---|---|
| P1 | **UPS 가드 — agent-message/cross-session 차단** `scripts/hooks/_userprompt-dispatcher.js#classifyPromptSource`. `NON_USER_BODY_MARKERS` 는 `<task-notification>`·`[SYSTEM NOTIFICATION` 2종뿐. 팀원 보고 본문은 `Another Claude session sent a message` 로 시작(직전 세션 원장 8건 동일 접두). 호스트가 `source` 를 싣는지는 **미확인**(stderr 미수집) — 먼저 `source` 실측 후 마커 추가. 테스트 `tests/hooks/userprompt-dispatcher-resilience.test.js` 동반 | 이 세션 라이브 재현 2/2 |
| P1 | **ledger reader dedupe pid 충돌** `lib/runtime/ledger.js#dedupeKey`(session_id,source,pid,seq). 훅은 프로세스당 seq 0 → Windows pid 재사용 시 별개 이벤트(2026-09-04 pid 38976 17:04Z/17:46Z · 21784 17:17Z/17:53Z, 바이트 상이)가 duplicate 로 탈락. Check 8/9 가 이 원장에서 영구 WARN. ts 를 키에 포함하거나 훅 seq 를 세션 단위로 | doctor 스크립트 실측 |
| P1 | 이월: `land.mjs` lint 행 worktree cwd(#G14) · `landBatch` lease push(#G25) · `commands/doctor.md` Check 8 `project` 인자(#G16) · `lock-harness` wave | 변동 없음 |
| P2 | `schemas/ledger-events.allowlist.json:160` route.selected spec 이 "SubagentStart 도 shadow receipt 를 :340 에서 append" 라 하나 `subagent-handler.js` 의 append 는 `:586` route.bound 1곳뿐 — 문서 드리프트(Explore 팀원 발견, 리더 grep 재확인) · Check 9 item 5 가 mission 0건에서 unmeasured 로 뜨는 lib 경계 · `usage.receipt` cost.total null / pricing_version `unresolved`(가격표 미배선) | |

## 외부 재설계 계획서 검증 백로그 (2026-09-09 22:5x 실측 — 주장 34건 중 검증 통과분만)

외부 문서(`artibot-redesign-plan.md`, 4.56.0 기준)의 결론 5개(D1 "코드가 cognitive.system1/2 를 읽는다"·A6 "0.4 로 대부분 팀 모드"·A7 "세션 시작 3만 토큰"·E2 "권한 자동승인 기본"·E5 "웹훅 기본 전송")는 실측으로 **기각**. 아래는 실측이 뒷받침한 것만.

| 우선 | 항목 | 근거(실측) |
|---|---|---|
| P1 | **에이전트·커맨드 이중 적재** — `install.sh` 가 `~/.claude/agents`(31)·`~/.claude/commands`(80) 에 flat 복사해 네이티브 플러그인(`artibot:*`)과 함께 세션 시스템 프롬프트에 **전부 2번** 나열됨. 에이전트 description 17,665자(≈4.4K tok)×2 + 커맨드 8,306자×2 | 이 세션 시스템 프롬프트 관측 + `diff <(ls plugins/artibot/agents) <(ls ~/.claude/agents)` 동일. 진짜 고정비는 문서가 지목한 스킬이 아니라 여기 |
| P1 | **스킬 description 6/114 만 호스트가 렌더** — 108개는 이름만 나열돼 description 기반 자동 활성화가 사실상 죽어 있을 가능성. 길이·frontmatter 키·"Use when" 문구로는 설명 안 됨(원인 **미확인**) | 이 세션 시스템 프롬프트 관측, `skills/*/SKILL.md` frontmatter 비교 |
| P1 | **README:409 · config `team.delegationModeSelection` 의 0.4 ↔ 코드 `workflow-plan.js#complexityTier` high=0.6** 드리프트. 외부 오독의 직접 원인 | `sed -n 409p README.md`, `workflow-plan.js:47` |
| P2 | README stale 6곳 — 루트 :911 `version 1.14.1` · :1044 Version 절 4.13.0 · 훅 "27 registrations"(루트 :765, 플러그인 :482·:1490, 실제 29) · 훅 표 논리/물리 불일치(UPS 2행 등) · :368-398 캐시/100ms/0.6 에스컬레이션 서사(라우터에 없음) · **플러그인 README:217 이 루트 :914 "unused" 와 정면 모순** · 루트 :91 "Agent Teams auto-enables on first session start"(훅은 읽기만) | inv-docs 실측, 리더 재확인 |
| P2 | 커버리지 배지 static(shields 고정 90%+) — CI 는 검증 안 함(ci.yml:129 자인). 로컬 8/22 statements 89.59·branches 80.41 로 미달 | `coverage/coverage-summary.json` |
| P2 | `rules/` 10개가 네이티브 설치에 안 감 — plugin.json 은 `rules` 선언하지만 호스트 2.1.260 매니페스트 스키마에 키 없음, 대체 주입 코드 0건 | 호스트 바이너리 스키마 키 추출, `grep rules/artibot scripts/hooks lib` 0건 |
| P2 | Write 1회 node 프로세스 ~10(PreToolUse 4 + PostToolUse 디스패처 1 + 디스패처 자식 ~5, `_dispatcher-utils.js:131 spawn`). 리더 1회 실측 지연: 122·176·268·128ms + 디스패처 329ms(node 기동 82ms). 훅 지연 측정 장치는 리포에 없음(bench 는 라우터·PII 만) | 라이브 프로세스 계수는 미실시 |
| P3 | 버전 체크(`session-start.js#checkUpdateBounded`) 옵트아웃 없음(24h 캐시, UA 버전문자열만 송신) · `permissions.autoApprove` 에 위험 도구 필터 없음(기본 `[]` 라 OFF) · install.ps1 은 기존 settings.json 에도 `AGENT_TEAMS=1` merge(bash 는 경고만) | inv-hooks-std 실측 |

## 재사용 프로브 5종(다음 릴리스 라이브 판정용)

1. `echo 'git branch -D x'` → `human.asked` 1줄(차단 자체가 #G29 오탐이라 안전).
2. `env -u CLAUDECODE -u CLAUDE_CODE_ENTRYPOINT claude -p "Reply with exactly the word: ok" --max-turns 1` (리포 cwd) → `usage.receipt` 1줄.
3. Check 8/9: `doctor.md` 절차대로 `readLedgerCensus`+`readJournal(.git/artibot/project-state.jsonl)`+`state.yaml` raw → `checkLedgerStateParity`/`checkStateVersionGaps`/`checkArtifactHealth`(classifyStaleness 는 `lib/runtime/artifact-lifecycle.js` 에서 주입).
4. Explore + investigator 1건씩 스폰 → `route.selected`/`route.bound` 2쌍.
5. `.artibot/runtime/decisions/<sid>.events.ndjson` 의 `routing-classified` 수 = 사람 프롬프트 수인지(통지·팀원 보고 도착 후 재계수).

## 이 세션 관찰(도구)

- 팀원 2명 모두 첫 보고를 `SendMessage(to="team-lead")` 로 보내 success 를 받았으나 리더에게 **미도착**. 회수 요청(3지선다) 후 `to="main"` 재송신은 도착. 다음 스폰 프롬프트는 `to="main"` 으로 지시할 것.
- 헤드리스 `claude -p` 는 중첩 세션 env(`CLAUDECODE`·`CLAUDE_CODE_ENTRYPOINT`) 를 지워야 뜬다. 10초 소요.

---

# (구) NEXT-SESSION — 크로스머신 핸드오프 (2026-09-09 17:1x, nowhe 머신, master = v4.57.0 릴리스 48ed25dd)

> 다른 머신에서는 `git pull` 후 **이 파일을 직접 Read** 하고 시작한다. 로컬 전용(`.artibot/split/`·`gotchas.md` #G1~#G25·`runtime/split/`·`.artibot/HANDOFF.md`·`reports/AUTOPILOT/`)은 이 머신에만 있다 — 요지는 회고 `reports/SPLIT/split-5f9fe3.md`(추적) 에 있다.

## 지금 상태 (2026-09-05 09:5x 실측)

| 항목 | 값 |
|---|---|
| master | origin **`48ed25dd`** = **v4.57.0 릴리스**(4차 배치 8a874512 + 회고 docs + release). 태그 v4.57.0. 미푸시 0 |
| 설치본 | **4.57.0**(2026-09-09 17:11 `claude plugin update`, 이 머신). 다른 머신은 `claude plugin update` 후 재시작 |
| 4.56.0 라이브 판정 | 6/6 실측 통과(오토파일럿 ap-20260904-190421-2vsvpa, `reports/AUTOPILOT/…` 로컬) |
| worktree | `split-artibot-{usage-receipt,state-store,human-asked-sym,ups-source-guard,route-coverage}` 5개 + 브랜치 6(리더 포함) — 창 닫힌 뒤 **junction unlink 선행** 후 제거(feedback_worktree_junction_removal_trap). 원격 `ci/split-split-5f9fe3` 잔존(사람 삭제) |
| 5.0 로드맵 | Observe 분모 3종(usage.receipt·state.updated·human.asked 대칭) writer 착지 → **릴리스 후 라이브 판정이 Observe 종료 조건** |

## 다음 할 일 (우선순위순)

| # | 작업 | 근거·주의 |
|---|---|---|
| P0 | ~~릴리스(4.57.0)~~ **완료 2026-09-09** → 새 세션에서 **라이브 판정**: PreToolUse 페이로드 `cwd`/`session_id` 실재(없으면 human.asked 프로덕션 0) · SessionEnd payload `cwd` · `/doctor` Check 8-②/9 PASS · Explore/investigator `route.selected` 생성 · UPS `source` 가드가 task-notification·cross-session 인사 둘 다 막는지 | 회고 §5 "라이브 판정" |
| P1 | 러너 결함 2: `land.mjs` lint 행 worktree cwd(#G14) · `landBatch` 사이드 브랜치 lease push + 이름 접두 중복(#G25) · `commands/doctor.md` Check 8 호출 예 `project` 인자(#G16) | 다음 /split 전 |
| P1 | 이월 wave: `lock-harness`(plan.split-ff6c63.json, 브리프 `.artibot/split/lock-harness/brief.md`) | 파일 겹침 없음 |
| P2 | 백로그 #G8·#G9·#G11·#G13·#G15·#G20·#G22(route.unreceipted vs 전사 분모, Check 10 cannot-see, COMMAND_ACTION_CLASS JSDoc, applyUsageReceipt 최신값, sources 위젠 게이트, session-end.js 분리, human.resolved writer, 카탈로그 2종) | 회고 §5 |
| 사용자 | 규칙 파일 `~/.claude/rules/artibot/agent-coordination.md` fable 절(enabled=false·allowlist 20) → config 실측(true·10)으로 갱신 | 리포 밖 |

## 이번 세션 총괄 (2026-09-05 03:5x~09:5x)
오토파일럿(라이브 판정 6/6 · 팀원 4 · 커밋 6f9741b3) → `/split` 5창 dispatch 08:2x → 5/5 done 09:24 → 교차 감사 5건(줄기 반증 0, 리더 반증 6) → 통합 3회차(1: CI 3 red 리더 수리 · 2: non-ff · 3: landed 09:45:54) → wall-clock 87m24s, humanWait 14.1%. 리더 오류 9건 전부 창·감사관 교정 → 브리프 규칙 6종 승격(회고 §3).

---

# NEXT-SESSION — 크로스머신 핸드오프 (2026-09-05 03:3x, nowhe 머신, master = v4.56.0 착지 커밋)

> 다른 머신에서는 `git pull` 후 **이 파일을 직접 Read** 하고 시작한다(`/resume` 은 로컬 HANDOFF 만 연다). 로컬 전용(`.artibot/split/`·`run-log.md`·`gotchas.md`·`runtime/split/`·`.artibot/HANDOFF.md`)은 이 머신에만 있다 — 요지는 회고 `reports/SPLIT/split-ff6c63.md`(추적) 에 있다.

## 지금 상태 (2026-09-05 03:3x 실측)

| 항목 | 값 |
|---|---|
| master | 3차 배치 wave 1 `4fc75c8a`(5브랜치 배치) → 릴리스 `edc1090a` release: v4.56.0 (착지·태그는 아래 "다음 할 일" 첫 행 참조) |
| 설치본 | 4.55.0 → **4.56.0 은 `claude plugin update` 후 재시작해야 적용** |
| worktree | 메인 1개(줄기 4 + 리더 스크래치 제거 완료). `.claude/worktrees/` 에 미등록 옛 디렉터리 2개(`ap-w80-integration`·`relaxed-shamir-08ea8a`) — 이번 런 무관, 미처리 |
| 오너 결정 | 10건 전부 확정·이행(부록 0-2 후속(3) MP-1~5·DC-1~2·TR-1~3) |
| 5.0 로드맵 위치 | **Observe 끝자락** — 만들 것은 닫힘, 종료 조건(라이브 분모)은 4.56.0 설치 후 판정. Shadow 대부분 미착수(`lib/checkpoint/` 0·seeded-defect 0·`state.yaml` 실파일 0) |

## 다음 할 일 (우선순위순)

| # | 작업 | 근거·주의 |
|---|---|---|
| P0 | **wave 2 `lock-harness`** — 창 1개 `claude --worktree split-artibot-lock-harness` → `dispatch lock-harness`(plan·브리프 base `4fc75c8a` 갱신됨, 드라이런 OK). 회고 #40 landing-serialization 하네스/락 분리 실측 | 소유 `lib/git/landing-lock.js` + 테스트 2 |
| P0 | **4.56.0 라이브 판정** — 새 세션에서 ① `pre-bash`·`bash-risk-guard` 발화(Bash 1회 후 spawns/decisions 원장) ② write 계열 훅이 Bash/Read 에 발화 **안 함** ③ L1 D4 additionalContext 도달 ④ L2 D3/D4 `route.selected`/`route.bound` ⑤ TRAIL D3 decisions 줄 수 연속 증가 ⑥ Check 7·10 `/doctor` 라이브 1회 | 전부 "설치 후에만" 항목. 4.55.0 설치본에서는 보안 훅 2종이 발화 0 |
| P1 | **후속(plan.json#leaderIntegration, 회고 §4)** — `land.mjs` lint 행 worktree cwd 수리 · `route-observe-pre` `tool_input.model` 소비 · `review.claim_audit` writer 배선 · 잔존 "28" 산문 census · `pruneDecisionTrail` 킬스위치 · `auto-pr-creator.test.js` 죽은 mock · `plugin-init-flow.test.js` ms 문구 · integrate 재실행 시 run-end 중복(러너) · `~/.claude/rules/artibot/agent-coordination.md` 28→30/8→10(리포 밖, 이 머신 미처리) | 게이트 무관 항목 다수 — 다음 `/split plan` 후보 묶음 |
| P1 | **Shadow 진입 준비** — DR01 checkpoint store(`lib/checkpoint/` 신설, ADDENDUM-2026-09-02 §6 순서 DR01→CX02→DR02) · intent.md 생성 · RouteBench 기준선 · seeded-defect N(오너 결정 C6) | Observe 종료 판정 후 |
| P2 | 3차 승인 보류분 유지: HOOK-VISIBILITY H-1~6 · PLANNER-PARALLELIZATION · landing-lock 근본안(tmp+linkSync) | #42 오너 결정 |

## 2026-09-04~05 세션 총괄 (이 머신)

- 오너 결정 10건 회신(`129eea97`) → **v4.55.0 릴리스**(1·2차 배치 출하, `5eadf9b0`, 배지 ff 라이브 실증 `wait_for_green total=7`) → **3차 배치 `/split` 창 4개**(l2-c10-trail·ci-scope·hooks-fix·model-d) → 배치 착지 `4fc75c8a`(integrate 3회차: 러너 lint 사고 → 소유 밖 핀 3 → landed) → **v4.56.0**.
- 그린 상태 실결함 2: hooks-fix `stripBlockComments` fail-open(독립 검수 포착, 12파일 242줄) · 배치 CI 만 보는 소유 밖 핀 3.
- 라이브 실증: `hooks.json` 표현식 매처 A/B(`pre-bash`·`bash-risk-guard` 발화 0 — 171f7a89 이후) · "Agent 정책 거부" 문구 오탐 · auditor 실스폰이 팀원 보고 2/28 반증 · `canonicalModel` 구조적 null.
- 리더 오류: plan.json affectedPaths 가 브리프보다 좁아 land ownership 1회차 FAIL 3줄기 · 러너 스크립트를 플러그인 디렉터리에 둠 · 브리프 인용 오기 3(tests/scripts/cron·validate.js 핀·unique writer 2).
- 텔레메트리(`runtime/split/split-ff6c63.events.ndjson` 23이벤트): 착지까지 벽시계 **3h19m41s**(PLAN 23:43:41 → landed 03:03:23 KST). `summarizeWallClock` 의 run 3h04m47s 는 **첫 run-end(integrate 1회차 push-failed)** 기준 — 리더 러너가 회차마다 run 을 닫아 15분 짧게 보인다(기록자 발견, 후속). humanWait 67.4%(그 분모)/62.4%(착지 분모), 창 열기 대기 2h04m35s.

---

# (구) NEXT-SESSION — 크로스머신 핸드오프 (2026-09-04 18:0x, master e569e2da + 이 커밋)

> 로컬 `.artibot/HANDOFF.md`·`.artibot/split/gotchas.md`·`.artibot/ledger/`·`.artibot/handoffs/` 는 gitignore 라 다른 머신에 **없다**. 이 파일이 다른 머신으로 넘어가는 요지본이다. 다른 머신에서는 `git pull` 후 `/resume` 이 "핸드오프 없음"을 내므로 **이 파일을 직접 Read** 하고 시작한다. 갱신 주체: 세션 종료 시 리더가 `/save` 와 함께.
>
> 이 머신(AsusHeechangLee)의 자동 메모리 6건(`~/.claude/projects/.../memory/`)도 머신별이다. 요지는 아래 "정본 위치" 표로 대체한다.

## 지금 상태 (2026-09-04 17:58 실측)

| 항목 | 값 |
|---|---|
| Branch | `master` @ `e569e2da` (이 커밋 직전), origin ahead/behind 0/0 |
| Tree | 클린(mod 0 / staged 0 / untracked 0), worktree 메인 1개뿐 |
| Tests | 14505/14518 pass (`/save` 17:46 시점, 리포 전체) |
| 릴리스 | **미실시(의도)** — 1차·2차 배치 변경은 설치본에 없다. 오너가 보는 자리에서 실행 |
| stash | autopilot 체크포인트 10개(9/4 03:41~05:57), 로컬 전용. 버려도 되는지 미확인 |

## 다음 할 일 (우선순위순)

| # | 작업 | 근거·주의 |
|---|---|---|
| ~~P0~~ 완료 | ~~**오너 결정 10건 회신**~~ — **2026-09-04 23:1x 확정(nowhe 머신)**. 10건 전부 설계안 권장안 채택. 정본 `.artibot/guides/v5-design/ARTIBOT-5.0-DESIGN.md` **부록 0-2 후속(3)** 에 기록 | 3차 배치 착수 전제 **충족**. 아래 "오너 결정 대기 10건" 표는 확정값으로 갱신 |
| P0 | **3차 배치 `/split plan`** — L2 Check 10 + replay tool_use_id 조인(오너 승인됨, #42) · docs:check 스코프 · trail D9 동결 · hooks.json 매처 문법 A/B(#49) · timeout 단위 재설정(#50) · `ci-utils.js:74 gitTrackedNames` 링크드 worktree 결함(#56) · handoff-builder :433·stop-review-gate :225(#44) | 2차는 `/split` 창 대신 `/team`+`isolation: worktree` 로 돌렸다(#37). 3차 형태는 오너 참관 여부로 결정 |
| P1 | **릴리스 v4.55.0** — 1차+2차 배치 CHANGELOG 일괄(리더 소유) → `npm run release` → `claude plugin update` → L1 D4·L2 D3/D4 라이브 판정(Check 7 · `spawns.ndjson` route.selected/route.bound) | 라이브 판정은 릴리스 후에만 가능 |
| P2 | `templates/split/PROMPT-TEMPLATE.md`·`commands/split.md` 가 2차에서 착지했는지 **라이브 dispatch 1회**로 검증 | 회고 §7 2차 절은 e569e2da 로 이미 착지 — 남은 것은 dispatch 검증뿐 |
| P2 | 3차 승인 **보류분**(건드리지 말 것): HOOK-VISIBILITY H-1~6 · PLANNER-PARALLELIZATION · landing-lock 근본안(tmp+linkSync — 최소 수리 e0aa2580 으로 운용) | #42 오너 결정 |

## 오너 결정 10건 — 확정값 (2026-09-04 23:1x, 정본 = ARTIBOT-5.0-DESIGN.md 부록 0-2 후속(3))

| 설계안 | 질문 | 오너 확정 |
|---|---|---|
| MODEL-POLICY §5 ① | 조사 역할을 process/judge 로 분리? | **분리** (설계안 §5 원문 권장. 이 표의 종전 "권장 없음"은 요약 누락이었다) |
| MODEL-POLICY §5 ② | A안(역할이 이름을 이김) 허용? | **아니오, 지금은 불허** |
| MODEL-POLICY §5 ③ | D 에이전트 2종 신설 + allowlist 8→10? | **예** |
| MODEL-POLICY §5 ④ | `review.claim_audit` 어휘 +1? | **예** |
| MODEL-POLICY §5 ⑤ | fable 예산 상한 | **상한 없이 집계만(Observe)** |
| DOCS-CHECK §4 ① | 렌더링 위반 15건 고치고 넣기 vs baseline | **고치고 넣기** |
| DOCS-CHECK §4 ② | 서브트리 허용목록 vs `.artibot/**` | **허용목록 + 추적 파일만** |
| TRAIL §5 ① | D9 동결 지금? | **지금 동결** |
| TRAIL §5 ② | 목적지 decisions 스토어? | **decisions 스토어** |
| TRAIL §5 ③ | 기존 trail 972·9건 그대로? | **그대로 두기** |

## 2026-09-04 세션 총괄

- **1차 배치**(4줄기, `/split` 창 4개) → master `520886bd`. **2차 배치**(4줄기 l1-ups · l2-d1 · test-git-sandbox · p19-rest, `/team`+worktree) → master `838d86bd`. 이후 docs 2건(`f09fa2c0` 설계안 2건, `e569e2da` 회고 §7). 7cbb37b9 대비 104파일 +8,915/-860.
- 2차 랜딩 실패 2회: ① README 수치 게이트(26→27 등록·69→70 스크립트, `18b8b126` 수리) ② 줄기 간 상호작용 3건(`838d86bd` 수리 — land --json 7행 · 스포너 래칫 +1 · observeRoute 인용 심볼).
- 코드 결함 확정 3: landing-lock 빈 파일 회수(`e0aa2580` 수리) · sessionstart 테스트 실 리포 부작용(`60dab1dd`) · ci-utils 링크드 worktree(#56, **미수리**, 3차 후보).
- 1차 창 4개 닫음 → 죽은 pid 락 unlock 후 worktree 4·브랜치 4 제거(#61).
- 리더 오류 패턴(회고 §7): 수치에 측정 시각 누락 · 관측 일반화(#39 #43 #45 #47 #57 #59). 규율 §4·§6.
- 팀: 팀원 16명 스폰(구현 5 · 검수 6 · 조사 3 · 기록 2). review-tgs 는 세션 한도로 종료(보고는 완결).

## 정본 위치 (다른 머신에서 읽을 순서)

1. `reports/SPLIT/split-9d6dc2.md` — 1차 §0~6 + 2차 §7, 교훈 원장 61건 전문(§3.2 #1~37 · §7.5 #38~57 · §7.8 #58~61). gotchas.md 의 대체본.
2. `.artibot/guides/v5-design/DESIGN-MODEL-POLICY-role-override.md` · `DESIGN-DOCS-CHECK-scope-artibot.md` · `DESIGN-TRAIL-migration-projectRoot.md` — 각 §5 가 결정 질문.
3. `.artibot/guides/v5-design/ARTIBOT-5.0-DESIGN.md` — 정본. 부록 0-2 후속 기록 위치.
4. `plugins/artibot/scripts/hooks/subagent-handler.js` · `plugins/artibot/tests/firewall/dispatcher-cwd-sandbox-required.test.js` — 2차 배치 핵심 변경.
5. `.artibot/guides/vnext-design/ADDENDUM-2026-09-02.md` — /split vNext 결정(완료 판정 = first-parent 최신 트레일러).

## 크로스머신 주의

- 이 파일을 다시 쓰는 머신이 `/save` 를 돌리면 그 머신의 로컬 `HANDOFF.md` 가 생긴다 — 돌아올 때 **이 파일도 함께** 갱신해 푸시할 것.
- `.artibot/split/gotchas.md` 에 새 교훈을 적으면 회고 §7.8 뒤에도 옮겨 적어야 다른 머신에 간다.
- 한글 경로 리포 — git 경로 파싱은 `-z`.

---

# (구) NEXT-SESSION — 2026-09-02, master 1d895903 + 2차 커밋

> **병합 메모(2026-09-02)**: 이 파일은 같은 날 두 세션이 갱신했다 — 위 헤더·아래 "다음 할 일"은 Artibot 세션(Fable 2티어·/split·v4.52.0 릴리스), 아래 "이전 갱신(2026-08-31, /ultrareview 라운드)" 절은 origin/master 에서 온 기록이다. 우선순위 표는 두 세션의 P0 를 합쳐 읽는다.

> 로컬 `.artibot/HANDOFF.md` 는 머신별이라 git 을 타지 않는다. 이 파일이 다른
> 머신으로 넘어가는 요지본이다. 갱신 주체: 세션 종료 시 리더가 `/save` 와 함께.

## 다음 할 일 (우선순위순, 2026-09-02 갱신)

| # | 작업 | 근거 |
|---|---|---|
| P0 | **릴리스** — 버전 범프(4.51.0 → 다음) → push → 마켓플레이스 갱신 → `claude plugin update`. 그 전까지 이번 주 커밋 전부(/save P0 수정 · /split 스크립트 8종+lane-state · supervisor 스파인 · Fable 2티어 · PostCompact 훅)가 **설치본에 없다** — Ontology 창은 지금도 결함 있는 /save 를 쓴다 | blindspot 2026-09-02 1순위. 설치본 cache/4.51.0 = daf7fec, `scripts/split` 0·`lib/supervisor` 0 실측 |
| P0 | **Fable 첫 실스폰 1회 확인** — `Agent(subagent_type="artibot:architect")` 같은 allowlist 8종을 한 번 띄워 실제 5.1 로 뜨는지(스폰 원장 `.artibot/ledger/spawns.ndjson` 의 canonicalModel, 또는 SubagentStart 경고 유무) | 프론트매터 `model: fable` 을 호스트가 받는다는 것은 문서 근거뿐, 실행 미확인 |
| P1 | **PostCompact 훅 라이브 1회 관찰 후 켜기** — `split.contextLifecycle.enabled=true` 로 바꾸기 전에 compact 1회 발생 시 `~/.claude/artibot/post-compact/<stamp>.md` 가 생기는지 | 라이브 compact 0회. 하네스가 PostCompact 를 실제 스폰하는지·systemMessage 가 모델에게 보이는지 미확인 |
| P1 | **다음 /split 캠페인에서 3가지** — ① `lane-state <limb> active|review|done` 를 적기 시작(probe 오탐 억제·watch ops 열이 그때 켜진다) ② 첫 랜딩에 `land --base <라이브 ref>` 를 손 체크리스트와 나란히 ③ `dispatch <limb>` 포인터를 받은 창이 prompt.md 를 따르는지 관찰 | 스크립트 8종 전부 임시 리포 테스트 + Ontology 읽기 전용 스모크까지만 실측 |
| P1 | **/split limb 권한 모드 정렬** — limb 세션의 권한 모드 클래스가 리더와 달라 크로스세션 완료 보고가 "Held message" 로 걸림 | 2026-08-28 라이브 런 실측. 미해결 |
| P2 | vNext 다음 PR 순서: DR01(checkpoint store — suspend 의 `Split-Limb: wip` 와 재개 정본 결정 선행) → CX02(첫 emitter) → DR02(입력이 쌓인 뒤) | `.artibot/guides/vnext-design/ADDENDUM-2026-09-02.md` §6 |
| P2 | stash-ref-isolation 타임아웃 처방 — 단독 27s/30s 상한, 동시 실행 시 33s 로 red(2026-09-02 재현 2회) | 부하성 플레이크, 코드 무관 |

## 2026-09-02 세션 총괄

- 오너 요청 3건: Fable 5.1 활용 감사(제안) · 상위 커맨드 8종 점검(제안 + 문서 오기 정정) · /split 업그레이드(구현). 이후 2차 라운드: Fable 2티어 적용(설계·검수 8종만) · PostCompact 재주입(기본 OFF) · blindspot 후속(lane-state) · 설계 정합성 점검.
- 커밋: f0157141 /save 추적 보호+슬러그 · 219ab8b3 split 1단계 · 1d895903 커맨드 문서 정정 · (2차 커밋은 이 파일과 같은 묶음).
- 보고서(아티팩트) 에 운영자 관점 "어제까지 → 이제" 표와 설계안 대비 구축률(PR 14개 중 구현 4·부분 2·미착수 8)이 있다.
- 확정 결정: 완료 판정은 first-parent 최신 트레일러(ADDENDUM §1, 되돌리지 말 것) · Fable 은 allowlist 8종 + phaseRoles(build opus/review fable) · PostCompact 는 기본 OFF. *(2026-09-28 주: Fable 2티어 결정은 오너 결정 2026-09-23 으로 대체 — 현행 opus 단일 티어 + fable 휴면, 맨 위 절.)*

## 이전 갱신 (2026-08-31, /ultrareview 라운드 — origin/master 에서 병합)

> **5차 갱신 (/ultrareview 잔여 백로그 6레인 착지)**: egress 3결함(`41554374`) ·
> core fail-open 2건(`53cbf5bc`) · swarm config 오염 + A-1(`c08c7ff5`) ·
> genesis ACE(`06320386`) · PII 4결함(`2841af82`). CI 7/7 그린, 전체 스위트
> 11,331 pass / 0 fail. **크로스체크가 그린 상태에서 실결함 5건을 잡았다** —
> 상세와 백로그는 memory `project_ultrareview_backlog_20260831`.
> **다음 P0**: 실세션 관측 2건이 아직 미실증이다 — ① decision-events 가 실제
> 훅 발화로 `runtime/decisions/` 에 non-diag ndjson 을 쓰는지(플러그인 재등록
> 후 첫 세션) ② 다음 릴리즈의 `wait_for_green` 첫 회차 `total>0`(persist-credentials
> 수정 실증). **사용자 액션 1건**: `ARTIBOT_LANDING_PAT` 이 fine-grained user
> PAT 인지 확인. **검증 규율 정정**: `npm run prebuild`·`build` 는 이 리포에
> 없다(정본은 플러그인 `npm run ci`) — rules §11 체크리스트가 어긋나 있다.
> — 이하 이전 라운드 기록:

# (구) NEXT-SESSION — 2026-08-30, master a78dd239

> **4차 갱신 (/ultrareview 전수 적대검수 + 능동발생 3건 수정)**: 플러그인 전수
> 검수 5레인 → CRITICAL 1+HIGH 11. 능동발생 3건 착지: checkpoint 무락
> lost-update(`b6265225`) · 자동커밋 git add -A 인덱스 오염(`69a9ec3a`) ·
> SAFE_OVERRIDES 게이트 무력화(`a78dd239`). **원 P1 라이브 재현**: 전체 npm test
> 동시실행이 추적 artibot.config.json swarm 을 enabled:true 로 뒤집음(로컬
> swarm-consent optedIn:true + 전체동시성 트리거, 단일디렉터리·CI 무재현) — 커밋 전
> config 복원 필수. **다음 P0(잔여 조건부 HIGH, swarm OFF 시 잠복)**: A-1 swarm-client
> run.app 정규식 egress 우회 · E3 safeFetch 리다이렉트 미검증 · A-2 .local=localhost ·
> D-1 verify-gen import() ACE(fix: node --check) · E2/E5/E6 PII 스크럽 훼손 · B/H-2
> denylist §8 · B/H-3 Git Bash cwd 가드해제. 상세 memory project_ultrareview_20260830.
> 유발 테스트 특정 미완(전체 동시성 필요). — 이하 H 라운드 기록:

> **3차 갱신 (같은 날 H 라운드)**: 2차의 잔여 3건 전부 해소 + 중대 발견 2건.
> ① effort-order mtime 화석 → 링크드 샌드박스 이전(`08e6f9f7`) ② landing-serialization
> cwd 의존 수정 + 전역 census(`e4d7d366`) ③ **artibot 플러그인이 미등록 상태였음을
> 발견**(캐시 orphaned 2026-08-23, 훅 전용 산출물 3종이 07-10 부터 정지) → 리더가
> 재등록 + 미러/캐시를 ac988452 신배선으로 재구축. **다음 세션 시작 시 훅이 처음
> 로드된다** — 프롬프트 1회 후 **`<projectRoot>/.artibot/runtime/decisions/`** 에 non-diag ndjson
> 생성 여부가 P0 관측. ④ checkpoint 샌드박스 탈출 수정(`afedb3c9`): ARTIBOT_STATE_DIR
> seam + vitest setupFiles 기본 배선 + 발행-home 유효범위 가드 — 실 사용자 상태
> 오염(checkpoints.json 100/100 픽스처) 종식, 오염분은 삭제됨.
> 잔여 백로그: session-start.test.js 리포루트 단언 전제 · cache-roi/watch-ingest
> 리터 부작용 · trail-sandbox state-restore-contract mechanism 은퇴(+samples 동반
> 삭제 필요) · getHomeDir 문자열 비교 정규화 · badge-stall 타 릴리스 런 로그 미조사.

## 이전 우선순위 (2026-08-28) — 참고

| # | 작업 | 근거 |
|---|---|---|
| P0 | **다음 릴리즈에서 라이브 실증 2건 관측** — ① `wait_for_green` 첫 회차 로그가 `total=N (N>0)` 인지 (f3505fd9 의 persist-credentials 수정 실증. 0건이면 rc=2 가 2분 만에 escalate — 그땐 PAT 토큰 종류가 원인) ② 릴리즈 전 사용자에게 `ARTIBOT_LANDING_PAT` 이 fine-grained **user** PAT 인지 확인 요청 | v4.51.0 ff 착지 실패(#114) 원인 = checkout persist-credentials 기본값이 GITHUB_TOKEN 을 영속 → 인라인 PAT 을 덮음(actions/checkout#181) → push 이벤트 미발생. 수정은 착지했으나 라이브 발화 0회 |
| P1 | **decision-events 실세션 관측** — 슬래시 커맨드 몇 번 후 **`<projectRoot>/.artibot/runtime/decisions/`** 에 ndjson 이 쌓이는지(*이 줄은 2026-08-28 당시 “실제 플러그인 루트 `runtime/decisions/`” 였다 — 경로가 바뀌었다*). 이어서 `/doctor` Check 7 거짓 그린 처방(S3 게이트가 `current-effort.json#updatedAt` 24h 창 밖이면 기록 0건이어도 pass) + `current-effort.json` mtime(08-23)/updatedAt(07-10) 모순 규명(OneDrive 가설) | 구 P0 의 배선 결함은 d6fdd2fa 로 수정 완료(라이브 재현 recorded:2 실측). 남은 것은 실세션 관측과 Check 7 게이트 자체 |
| P2 | **/split limb 권한 모드 정렬** — limb 세션의 권한 모드 클래스가 리더와 달라 크로스세션 완료 보고가 "Held message" 로 걸림(사용자 수동 승인 요구, 무인 진행 깨짐). `/split open` 이 창을 띄울 때 리더와 같은 모드로 정렬 | 2026-08-28 라이브 런 실측. dispatch 자체는 실작동 확인(2e6c123f 첫 라이브 증거). Deny 해도 무해 — 완료 판정은 git 트레일러가 정본 |
| P3 | stash-ref-isolation 타임아웃 처방(스폰 ~60회가 원인, 무부하 8.4s/30s 상한 — 스폰 축소 vs timeout 상향) + runtime/autopilot 잔여 test-engine-state 계열(런당 +11) 정리 배선 | 부하성 간헐 red, 재발 예측 가능 |

> **경로 정정 각주(2026-09-03 결정 D)**: 위 두 곳(`:61`·`:74`)이 적고 있던 `<pluginRoot>/runtime/decisions/` 는
> 더 이상 사실이 아니다. 오너 결정으로 decisions 기본 저장소가 **projectRoot `.artibot/runtime/decisions/`** 로
> 바뀌었다(정본: `lib/observability/decision-events.js` 의 `DECISIONS_REL = ['.artibot','runtime','decisions']`
> + `getDecisionStoreDir` 가 `projectRoot` → `resolveProjectRoot(cwd)` 순으로 해석). 이유는 `claude plugin update` 가
> pluginRoot 를 교체하면 Observe KPI 분모가 통째로 사라지기 때문이다. 결정 원장:
> `.artibot/guides/v5-design/ARTIBOT-5.0-DESIGN.md` 「부록 0-2 후속. 오너 결정 (2026-09-03 확정)」.

## 2026-08-30 세션 총괄 (519e2529 → f3505fd9, 2커밋 — hee 머신)

d6fdd2fa **decision-events 배선 수정** (D5·D7 이 `state.context` 를 넘겨 기록 100%
skipped 이던 것을 `state.input` 으로 — 실파이프라인 회귀 4건 신설) ·
f3505fd9 **릴리즈 ff 착지 수정** (persist-credentials:false + PR_REMOTE 동반 +
wait_for_green total=0 조기판정 + firewall 게이트 release-landing-push-identity(구 release-landing-credentials, W6-d 개명) 9건).
전체 스위트 11,207 pass / 40 skip (513파일, 커밋 직전 실측). 크로스체크·뮤테이션
대조 전건 통과. 사용자 액션 잔여: PAT 토큰 종류 확인 · `ci/sync-badges-v4.51.0`
브랜치 삭제(파생값이라 체리픽 불필요) · #114 수동 종료(자동 해소 조건 영구 거짓).

## 확정 결정 (재논의 불필요)

## 2026-08-28 세션 총괄 (daf7fec0 → 1665eb48, 8커밋)

afe799a9 decision-trail lost-update 해소 · ec53a208 ndjson 증거 -text 고정 ·
6f4821ac trail 격리 firewall 게이트 · 5d30cf6b PRD 스모크 누출 차단 ·
c898461c **trail explainability Step1+2** (/doctor Check 7 + append-only 판단 기록) ·
3f15663b projectRoot 게이트 + deleteSessionArtifacts + 잔재 2,824건 정리 ·
9a024696 ULTRAPLAN 정본 `.artibot/guides/` 구제 · 1665eb48 GRPO 백필 쌍 은퇴(−956줄)

전체 스위트 11,224 pass / 10 skip (511파일). v4.51.0 설치 검증 결함 0.

## 확정 결정 (재논의 불필요)

- **swarm = 의도적 OFF**: 2026-06-08 머지가 로컬 enabled:true 를 되돌린 게 88일
  정지의 근인이었으나, merged-weights 의 프로덕션 소비자가 0 이라 켜지 않기로
  확정. 켤 조건: ① 라우팅이 병합 가중치를 읽는 소비자 배선 ② 2번째 머신 실사용.
- **ledger→학습 승격 = 형식 불일치로 무가치**: 시범 249건 spread 0.0000.
  잔여 2,670건 전량 거부 완료. 재개 조건: `toExperience` 가 결과 차원
  (duration·testsPass)을 싣게 매핑 수정.
- **GRPO 완전 은퇴**: 데이터·백필 쌍 삭제 완료. 보존 필수: config
  `learning.grpoRouting.{skillPolicy,effortPolicy}` 키(라이브 reader 실재),
  `/dreaming`, learning-diag 의 부재 렌더 경로.

## 함정 (다른 머신에서 주의)

- 오늘 8커밋은 **플러그인 미릴리스** — `claude plugin update` 는 4.51.0 까지만.
  설치본으로 신기능을 쓰려면 리포에서 `sync:local` 또는 다음 릴리스 출하.
- 설치 검증 시 `git show HEAD:` blob 대조는 CRLF 로 전건 거짓 불일치 —
  기준선은 마켓플레이스 클론 체크아웃본. 정본은 `installed_plugins.json`.
- 설계문서를 리포에 커밋할 때 `plugins/artibot/docs/` 는 split-config-firewall
  스캔에 걸린다 — `.artibot/guides/` 가 정본 위치.
- 랜딩은 ci/** 브랜치 → SHA 의 체크런 **7종 전부** 그린 → ff master.
  (워치는 run 1개가 아니라 SHA 체크런 전체를 봐야 한다 — 오늘 1회 게이트에 걸림)

## 백로그 (급하지 않음)

- **부하성 플레이크 4파일(2026-09-02 전체 스위트 6회 실측)**: stash-ref-isolation·landing-serialization 30s 타임아웃, handoff-store 임시 디렉터리 rename EPERM(Windows, 전체 6회 중 4회 — atomicWrite 에 EPERM 재시도 검토), 병합 후 신규 git-dir.test.js "nests several segments" 8.3 단축경로 vs 장경로 불일치(53cbf5bc 이후, 단독 통과·전체에서만 red → repo-root-cache 정규화 경합 의심). 전부 단독 재실행 통과, 로직 회귀 아님.
collectExperience 크로스 프로세스 RMW(trail 과 동형) · concurrency 테스트
저빈도 플레이크(0/20 까지만 배제) · docs/PRD 역사적 잔재 4,165건 · aux
`.artibot-new` 는 이 머신에서 병합 완료(다른 머신은 각자 sync 시 정리) ·
CI 리눅스에서의 tmpdir lock 이벤트 거동 미확인.
