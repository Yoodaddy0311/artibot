# Artibot

[![Version](https://img.shields.io/badge/version-4.72.1-blue?style=flat-square)](plugins/artibot/CHANGELOG.md)
[![License](https://img.shields.io/badge/license-BUSL--1.1-blue?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-brightgreen?style=flat-square)](package.json)
[![Tests](https://img.shields.io/badge/tests-passing-brightgreen?style=flat-square)](plugins/artibot/tests/)
[![Lint](https://img.shields.io/badge/lint-clean-brightgreen?style=flat-square)](plugins/artibot/eslint.config.js)
[![Claude Code Plugin](https://img.shields.io/badge/Claude_Code-Plugin-7C3AED?style=flat-square)](https://github.com/anthropics/claude-code)
[![Cowork Plugin](https://img.shields.io/badge/Claude_Cowork-Plugin-orange?style=flat-square)](https://claude.com/cowork)
[![Agent Teams](https://img.shields.io/badge/Agent_Teams-Native-orange?style=flat-square)](plugins/artibot/lib/runtime/middleware/subagents.js)

> **Cognitive orchestration OS for Claude Code with hierarchical memory (dormant; flat memory is live), RLVR self-learning, MCP server, and multi-platform agent teams.**

This repository ships **two complementary plugins** under one marketplace:

| Plugin | Target | Version | Best for |
|---|---|---|---|
| [`artibot`](./plugins/artibot/) | Claude Code (developer CLI) | **4.72.1** | full Agent Teams orchestration, TDD, code review, security audits, RLVR learning, MCP server, **Goal-driven autopilot**, **`/learning` diagnostics**, **`/save` + `/resume` single-shot handoff**, **`/go` → `/orchestrate` build-sequence hand-off**, **ambient conversation ledger (no-command capture)**, **safety boost (machineId frontmatter, git-lock fail, 10m throttle)** |
| [`artibot-cowork`](./plugins/artibot-cowork/) | Claude Cowork (knowledge workers) | **3.1.0** | marketing campaigns, long-form writing, AEO/GEO content, KR-market SEO, AI-slop detection, **Claude Design, Routines, Ultraplan, Monitor** |

Both plugins share the same DEV protocol, Korean market expertise, data-sovereignty policy, and 6-stage content quality pipeline. They differ only in **target environment** and **skill mix**.

A cognitive orchestration plugin for [Claude Code](https://github.com/anthropics/claude-code) powered by **dual-process routing**, **lifelong learning**, and the **native Agent Teams API**. Artibot uses a System 1/2 cognitive architecture to classify every request, assembles specialized agent teams with P2P communication, and continuously learns from session outcomes to improve routing accuracy over time.

<p align="center">
  <img src="assets/artibot-mascot.jpeg" alt="Artibot Mascot" width="400" />
</p>

## Overview

Most Claude Code plugins use simple sub-agent (unnamed, fire-and-forget) delegation -- fire-and-forget with one-way result reporting. Artibot takes a fundamentally different approach by using Claude's **native Agent Teams API** as its core engine, enabling true team orchestration:

| Capability | Sub-Agent (Task) | Agent Teams (Artibot) |
|------------|------------------|----------------------|
| Communication | Return result to parent only | P2P bidirectional messaging (SendMessage) |
| Task Management | Parent manages everything | Shared task list (TaskCreate/TaskList) |
| Self-Assignment | Not possible | Teammates self-claim from task list |
| Peer Communication | Not possible | Direct DM + broadcast |
| Plan Approval | Not possible | plan_approval_response |
| Lifecycle | One-shot | Create -> Work -> Shutdown -> Cleanup |

## Key Features

- **Cognitive Architecture** -- Dual-process System 1/2 routing inspired by Kahneman's theory: fast intuitive responses for simple tasks, deep deliberative reasoning for complex ones
- **Lifelong Learning** -- GRPO-based batch learning from session outcomes with automatic knowledge transfer between System 1 and System 2 caches
- **Decision Ledger (v5 Observe)** -- Append-only records of routing, mission, human-gate and verification decisions, written as the decision happens. Recording only: runtime behavior is unchanged and routing receipts carry `applied:false`. Read them back with `/scorecard --session|--routing` and `/doctor` Check 8/9
- **CTO-Led Orchestration** -- `orchestrator` agent leads 30 specialist agents as a team coordinator (delegation mode: no direct coding)
- **Intelligent Delegation** -- Auto-selects Sub-Agent (simple) vs Agent Team (complex) based on cognitive complexity scoring
- **5 Orchestration Patterns** -- Leader, Council, Swarm, Pipeline, Watchdog
- **8 DAG Playbooks** -- Feature, Bugfix, Refactor, Security + Marketing Campaign, Marketing Audit, Content Launch, Competitive Analysis (DAG-based with parallel node execution, topological sort, and cycle detection)
- **82 Slash Commands** -- `/sc` smart router, `/save`, `/resume`, `/daily`, `/team`, `/orchestrate`, `/spawn`, `/implement`, `/visual-check`, `/sc playbook`, `/learning`, `/ultrareview`, `/ultraplan`, `/audit-claude-md`, `/export`, and more
- **30 Specialized Agents** -- Architecture, security, frontend, backend, testing, DevOps, marketing, SEO, analytics, investigation, audit, and more (20 on the `opus` tier, 10 design/review/judge agents on the `fable` tier)
- **114 Domain Skills** -- 11 persona skills, 8 core skills, 16 language skills, 8 utility skills, 35 marketing skills, visual-validation, daily, team, session-worklog, vibe-coding, repo-benchmarking, git-worktree, dynamic-context-injection, claude-md-auditor, skill-authoring (all enhanced with Anthropic best-practice descriptions, workflow checklists, HITL v2 conversational checkpoints, output templates, and freedom levels)
- **10 Auto-Activating Rules** -- DEV protocol, quality gates, agent coordination, config safety, frontend/backend/test patterns, clean state enforcement, verification discipline, question recommendations
- **Guard Registry** -- Centralized guard pipeline with `registerGuard()`/`executeChain()` API, 6 built-in guards extracted from hook scripts (75% code reduction)
- **Loop Detection** -- Circular buffer-based agent loop detection with fingerprint matching, automatic warn/block on repeated tool calls
- **Clean State Enforcement** -- TaskCompleted hook ensures lint+test verification at feature completion boundaries
- **28 Hook Registrations** (`hooks.json` matcher entries) -- Across 16 event types: cognitive routing, lifelong learning, session lifecycle, dangerous command blocking, auto-formatting, team tracking, loop detection, clean state checks, HTTP webhook notifications, git autopilot. Two entries fan out to two scripts each, so 29 hook commands run in total
- **Advisory File Locking** -- Spin-lock based file locking for concurrent hook state access, fail-closed (a timed-out wait throws instead of writing without the lock)
- **DEV Protocol** -- Mandatory Decompose-Execute-Verify workflow with zero-skip policy for all code changes
- **Vibe Coding Support** -- Natural language request handling with read-first, verify-after, evidence-based completion
- **Visual Validation Pipeline** -- SSIM-based screenshot comparison, auto-fix suggestion, iterative correction loop via Playwright MCP
- **Conversation-to-Memory** -- Auto-extracts rules and decisions from user messages (Korean/English), injects into skills dynamically
- **Project CLAUDE.md Seeding** -- `install.sh` auto-generates project-level CLAUDE.md with Artibot methodology and DEV protocol
- **Runtime Middleware Pipeline** -- 11-stage middleware engine (lifecycle, router, memory, skills, tasks, subagents, guardrail, summarization, token-usage, checkpoint, cache-roi) for runtime context injection
- **Output Design System** -- 7 output styles with design tokens (`plugins/artibot/docs/design-tokens.md`) and narrative template for consistent formatting
- **Forked Context Skills** -- All 114 skills run in isolated forked context for clean execution without cross-contamination
- **HTTP Webhook Notifications** -- Session events sent to Slack, Discord, or custom endpoints via configurable webhooks
- **Cross-Platform Compatible** -- Works with Gemini CLI, OpenAI Codex, and Cursor via platform adapters
- **Zero Dependencies** -- Pure Node.js built-in modules only (`node:fs`, `node:path`, `node:os`)

## Get Started

### Prerequisites

**Agent Teams** is seeded by the install script, not by the plugin at runtime.
`install.ps1` adds `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` to `~/.claude/settings.json`
whenever the key is missing; `install.sh` writes it only when that file does not exist
yet, and otherwise prints the line for you to add. The native marketplace install runs
neither script, so on that path add the env entry yourself. The SessionStart hook only
reads the setting and prints a hint — it does not enable anything.

### Installation

**Recommended: native marketplace (no clone)** — run inside any Claude Code session:
```text
/plugin marketplace add Yoodaddy0311/artibot
/plugin install artibot@artibot
```

Claude Code fetches the plugin straight from GitHub into its plugin cache — no
`git clone`, no shell script. Commands, agents, skills, and hooks load via
`${CLAUDE_PLUGIN_ROOT}`; updates come through `/plugin marketplace update artibot`.
Native install **namespaces every command** under the `artibot:` prefix (call
`/artibot:save`, `/artibot:sc`). Agent Teams is **not** seeded by this path — add
`"env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }` to `~/.claude/settings.json`
manually, since `/plugin install` does not run the install scripts.
To uninstall: `/plugin uninstall artibot@artibot`.

> **Native install does not deliver the 10 auto-activating rules** (DEV Protocol,
> Quality Gates, agent-coordination, config-safety, clean-state, frontend/backend/test
> patterns, verification-discipline, question-recommendations). Claude Code's plugin schema has no `rules` field, so they load only
> when `install.sh` copies them to `~/.claude/rules/artibot/`. If you want that
> automatic DEV-protocol / quality-gate enforcement, use the full install below.
> `/theme` and the themed statusline now auto-resolve both layouts (native install
> included); a native-only install may need `/theme` re-run after a major `/plugin`
> update. `/update` still assumes the flat layout and is being migrated. Commands,
> agents, skills, and hooks themselves work identically on both paths.

**Full install: `install.sh` (flat commands, no prefix)**
```bash
git clone https://github.com/Yoodaddy0311/artibot.git
cd artibot/plugins/artibot
bash install.sh          # macOS / Linux / Git Bash on Windows
```

This flat-copies agents and commands into `~/.claude/` (with one exception noted
below), so slash commands are called **without a prefix** (`/save`, `/sc`, `/daily`). It seeds the Agent Teams env
var (see [Prerequisites](#prerequisites) for the exact per-script behavior), wires the
themed statusline, and seeds a conservative read-only permission
allowlist (`Read`/`Glob`/`Grep`) into `~/.claude/settings.json`, removing the
repeated approval prompts new users hit on first run. If a native marketplace install
is already present (`~/.claude/plugins/cache/artibot/artibot/<version>/`), the scripts
skip the flat copy of agents and commands by default; pass `--flat` (`install.sh`) or
`-Flat` (`install.ps1`) to force it. To uninstall:
`bash install.sh uninstall`.

> **Windows:** run `install.sh` from **Git Bash** ([Git for Windows](https://gitforwindows.org/)),
> or use the native PowerShell installer: `powershell -ExecutionPolicy Bypass -File install.ps1`.

**Command invocation differs by install method:**

| Install method | Command form | Example |
|---|---|---|
| Native marketplace (`/plugin install`) | namespaced `artibot:` | `/artibot:save`, `/artibot:sc` |
| `install.sh` / `install.ps1` (flat) | flat (no prefix) — skipped by default when a native install is detected; `--flat`/`-Flat` forces | `/save`, `/sc`, `/daily` |

### Requirements

- [Claude Code](https://github.com/anthropics/claude-code) CLI
- Node.js >= 18.0.0
- Agent Teams (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` in `~/.claude/settings.json` — seeded by the install script, or set manually)

### Cross-Platform Installation

Artibot works beyond Claude Code. Built-in adapters auto-convert agents, skills, and commands for each platform.

> Replace `<your-project>` with the root directory path of the target project.

| Platform | Compatibility | Agent Teams | Sub-Agent | Skills |
|----------|:------------:|:-----------:|:---------:|:------:|
| Claude Code | 10/10 | ✅ | ✅ | ✅ |
| Gemini CLI | 9/10 | ❌ | ✅ | ✅ |
| Codex CLI | 8/10 | ❌ | ✅ | ✅ |
| Antigravity | 8/10 | ❌ | ✅ | ✅ |
| Cursor IDE | 6/10 | ❌ | ⚠️ | ✅ |

#### Gemini CLI

```bash
git clone https://github.com/Yoodaddy0311/artibot.git
cd artibot
node --input-type=module -e "import { exportForGemini } from './plugins/artibot/lib/adapters/skill-export.js'; const r = await exportForGemini({ pluginRoot: './plugins/artibot' }); console.log(r.summary);"
```

#### OpenAI Codex CLI

```bash
git clone https://github.com/Yoodaddy0311/artibot.git
cd artibot
node --input-type=module -e "import { exportForCodex } from './plugins/artibot/lib/adapters/skill-export.js'; const r = await exportForCodex({ pluginRoot: './plugins/artibot' }); console.log(r.summary);"
```

#### Google Antigravity

```bash
git clone https://github.com/Yoodaddy0311/artibot.git
cd artibot
node --input-type=module -e "import { exportForGemini } from './plugins/artibot/lib/adapters/skill-export.js'; const r = await exportForGemini({ pluginRoot: './plugins/artibot' }); console.log(r.summary);"
```

> **Note:** Agent Teams API is exclusive to Claude Code. Other platforms automatically fall back to Sub-Agent mode (one-way delegation). Learning, memory, and swarm intelligence work identically across all platforms.
>
> For the full cross-platform guide including Cursor IDE and batch export, see [plugins/artibot/README.md](plugins/artibot/README.md).

## What can Artibot do?

### `/implement` -- Feature Implementation Pipeline

**Before (manual):**
```
You: "implement user authentication"
Claude: writes code in one file, misses edge cases, no tests, no review
You: manually request tests, then review, then fix issues found in review
-> 4+ back-and-forth prompts, inconsistent coverage
```

**After (with Artibot):**
```
You: "implement user authentication"
Artibot: /implement triggers automatically
  -> planner agent: decomposes into 5 subtasks
  -> architect agent: designs auth flow + data model
  -> backend-developer + frontend-developer: implement in parallel (Agent Teams)
  -> tdd-guide agent: writes tests (80%+ coverage)
  -> code-reviewer agent: reviews with 4-severity classification
  -> result: complete feature with tests, reviewed, ready to merge
-> 1 prompt, full pipeline
```

### `/team` -- Parallel Team Execution

**Before (manual):**
```
You: "refactor the payment module and update the API docs"
Claude: does refactoring first (10 min), then docs (5 min) = 15 min sequential
No cross-check between the two tasks
```

**After (with Artibot):**
```
You: "refactor the payment module and update the API docs"
Artibot: /team triggers automatically
  -> refactor-cleaner agent: refactoring (teammate A)
  -> doc-updater agent: documentation (teammate B)
  -> both run in parallel via Agent Teams API (P2P messaging)
  -> cross-check phase: each reviews the other's output
  -> result: 7 min total, cross-verified
```

### `/export` -- Cross-Platform Export

**Before (manual):**
```
You want to use Artibot agents in Cursor IDE
-> manually rewrite each agent .md file to .mdc format
-> figure out Cursor Rules-for-AI conventions
-> repeat for 30 agents = hours of tedious work
```

**After (with Artibot):**
```
/export cursor
  -> auto-converts all 30 agents to .mdc format
  -> places them in .cursor/rules/ with correct frontmatter
  -> preserves agent expertise and tool permissions
  -> supports: cursor, codex, opencode, antigravity, all
-> 1 command, all platforms
```

---

## Usage

### Smart Routing

The `/sc` command analyzes natural language intent and routes to the optimal command:

```
/sc implement login feature
-> routes to /implement -> spawns named planner + architect + developer + reviewer
```

```
/sc analyze security vulnerabilities in auth module
-> routes to /analyze --focus security -> delegates to security-reviewer sub-agent
```

```
/sc launch email marketing campaign for product launch
-> routes to /campaign -> spawns named marketing-strategist + data-analyst + ad-specialist
```

### Direct Commands

```bash
/implement user authentication API --type api --tdd
/code-review @src/auth/
/test --coverage
/git commit
/campaign product launch --channels email,social
/seo audit @website
```

### Team Orchestration

For complex tasks, Artibot assembles a full Agent Team:

```bash
/orchestrate payment system --pattern feature
```

This triggers the full team lifecycle:
1. Fix the run slug `payment-feature` -- no team is created; the session has one implicit team
2. `Agent(planner, name="payment-feature-planner")` + `Agent(architect, name="payment-feature-architect")` + ... -- spawn teammates
3. `TaskCreate` per phase (plan -> design -> implement -> review) -- populate task list
4. `TaskUpdate` -- set dependencies and assign teammates
5. `SendMessage` -- P2P coordination between teammates
6. `shutdown_request` to every teammate -- that is the whole cleanup

### Marketing Orchestration

```bash
/campaign product launch --channels email,social,ads
```

Uses the marketing-campaign playbook:
1. `[Leader]` marketing-strategist defines strategy
2. `[Council]` team plans channels and content
3. `[Swarm]` specialists create content in parallel
4. `[Council]` review and optimize
5. `[Leader]` launch coordination

### Parallel Execution

```bash
/spawn full codebase security audit --mode parallel --agents 5
```

Spawns 5 teammates that self-claim tasks from the shared task list and report findings via `SendMessage`.

## Architecture

```
+-------------------------------------------------+
|                  User Request                    |
+------------------+------------------------------+
                   |
                   v
+-------------------------------------------------+
|           /sc Router (Intent Analysis)           |
|       keyword 40% + context 40% + flags 20%      |
+------------------+------------------------------+
                   |
                   v
+-------------------------------------------------+
|       Delegation Mode (Complexity Scoring)        |
|    score < 0.4 -> Sub-Agent  |  >= 0.4 -> Team   |
+-------+---------------------------------+-------+
        |                                 |
        v                                 v
+---------------+         +-----------------------+
|   Sub-Agent   |         |   Agent Teams Engine   |
|   unnamed     |         |                       |
|   one-way     |         |  run slug fixed       |
|               |         |    -> Agent(name=...) |
|               |         |    -> TaskCreate      |
|               |         |    -> SendMessage(P2P)|
|               |         |    -> shutdown_request|
+---------------+         +-----------+-----------+
                                      |
                                      v
                          +-----------------------+
                          |  orchestrator (CTO)    |
                          |  Leader | Council |    |
                          |  Swarm | Pipeline |    |
                          |  Watchdog              |
                          +-----------+-----------+
                                      |
                                      v
                          +-----------------------+
                          |  30 Specialist Agents  |
                          |  TaskList -> self-claim|
                          |  SendMessage -> P2P    |
                          |  TaskUpdate -> report  |
                          +-----------------------+
```

**Decision ledger (v5 Observe).** Alongside this path, an append-only ledger records the
decisions it makes -- which model a spawn resolved to, where a hook stopped and asked a human,
what was and was not verified. It observes only: nothing in the flow above is routed, blocked,
or ordered differently because the ledger exists.

## Cognitive Architecture

Artibot uses a dual-process cognitive model inspired by Daniel Kahneman's System 1/System 2 theory to classify and route every user request:

```
User Request
      |
      v
+-------------+
|  Cognitive   |    Complexity Score = weighted sum of:
|   Router     |      steps (0.25) + domains (0.20)
| (hook-based) |      + uncertainty (0.20) + risk (0.20) + novelty (0.15)
+------+------+
       |
       +--- score < threshold ---> System 1 (label: fast / intuitive)
       |
       +--- score >= threshold --> System 2 (label: deep / deliberative)

  threshold defaults to 0.4 and adapts within 0.2-0.7 from outcome feedback
  confidence = min(1, 0.5 + |score - threshold| * 2)
```

> **What the router does today:** it consults no pattern cache, and it has no latency
> cap, no confidence-based escalation, and no sandbox step. `lib/cognitive/router.js`
> only classifies — it returns a score, a System 1/2 label, and a confidence derived
> from the distance to the threshold — and adapts that threshold up or down from
> outcome feedback. A native effort hint, when present, can override the label
> directly, and confidence is then floored at 0.8. The `cognitive.system1.*` /
> `cognitive.system2.*` config keys are unused (see [Configuration](#configuration)).

### Integration with Delegation

The router's label and the team auto-delegation trigger are two independent axes:

| Axis | Boundary | Where |
|------|----------|-------|
| Cognitive router (System 1 / 2 label) | score < 0.4 -> System 1, >= 0.4 -> System 2 (adaptive 0.2-0.7) | `lib/cognitive/router.js` |
| Team auto-delegation (`/team` trigger) | any of: subtasks >= 3, files >= 3 (subtasks and files are one size signal: both proxy the sub-objective count), complexity tier `high` (score >= 0.6); bypassed for question/diagnose/explain/lookup intents | `team.autoApplyTriggers` + `lib/cognitive/workflow-plan.js#complexityTier` |

The two thresholds are independent: a System 2 classification (>= 0.4) does not by
itself trigger a team. `team.delegationModeSelection.*.condition` in the config is
descriptive text that no code evaluates.

#### Sub-Agent vs Agent Teams

| Aspect | Sub-Agent | Agent Teams |
|--------|-----------|-------------|
| **Delegation** | unnamed single call | named `Agent(name=...)` spawns |
| **UI Visibility** | Hidden (background) | Teammates shown below prompt |
| **Communication** | One-way (result only) | P2P bidirectional (SendMessage) |
| **Task Management** | None | Shared task list (TaskCreate/Update/List) |
| **Persistence** | One-shot | Session-persistent |
| **Speed** | Fast (low overhead) | Slower (9+ API calls) |
| **Token Cost** | 1x | ~5x |
| **Best For** | Single file analysis, search | Complex features, multi-agent collaboration |

## Lifelong Learning

Artibot continuously improves its routing accuracy through a session-based learning pipeline:

```
Session Start                    Session Active                    Session End
     |                                |                                |
     v                                v                                v
Load thresholds              Record experiences              Batch learning (RLVR)
Load System 1 cache          (routing decisions +            Knowledge transfer
                              outcomes)                      Persist updated state
```

> **Note (2026-06 lean redesign):** The GRPO policy optimizer was removed (no measurable improvement). Learning now uses **verifiable-reward (RLVR)** signals (test-pass / typecheck / no-revisit) to adjust routing thresholds and promote/demote patterns between System 1 and System 2 caches. No external reward model or RL policy optimizer is used.

### Knowledge Transfer

| Direction | Condition | Action |
|-----------|-----------|--------|
| **Promote** (S2 -> S1) | 3 consecutive System 2 successes | Cache pattern in System 1 for fast retrieval |
| **Demote** (S1 -> S2) | 2 consecutive System 1 failures | Remove from System 1, flag for System 2 re-analysis |

### Learning Storage

```
~/.claude/artibot-learning/
  +-- experiences.jsonl      # Raw experience log (append-only)
  +-- system1-cache.json     # Promoted fast patterns
  +-- system2-cache.json     # Complex pattern registry
  +-- thresholds.json        # Adaptive threshold state
  +-- transfer-log.json      # Promotion/demotion history
```

### Agent Teams API Tools

| Tool | Purpose |
|------|---------|
| `Agent(type, name)` | Spawn a named teammate into the session's implicit team |
| `TaskCreate` | Add work items to shared task list |
| `TaskUpdate` | Set status, owner, dependencies (blockedBy/blocks) |
| `TaskList` / `TaskGet` | View and read tasks |
| `SendMessage` | DM, broadcast (one call per teammate), shutdown request/response, plan approval |
| `SendMessage(to="<teammate-name>", message={type: "shutdown_request"})` | Shut a teammate down; this IS the cleanup |

### Team Levels

| Level | Mode | Agents | When |
|-------|------|--------|------|
| **Solo** | Sub-Agent | 0 | Single file edit, quick fix |
| **Squad** | Agent Team | 2-4 | Feature implementation, bugfix, refactoring |
| **Platoon** | Agent Team | 5+ | Large feature, architecture change, security audit, marketing campaign |

### Playbooks

8 DAG playbooks (4 dev + 4 marketing) with parallel node execution.

<details>
<summary>View all 8 playbooks</summary>

**Feature:**
```
[Leader] plan -> [Council] design -> [Swarm] implement -> [Council] review -> [Leader] merge
```

**Bugfix:**
```
[Leader] analyze -> [Pipeline] fix -> [Council] verify
```

**Refactor:**
```
[Council] assess -> [Pipeline] refactor -> [Swarm] test -> [Council] review
```

**Security:**
```
[Leader] scan -> [Council] assess -> [Pipeline] fix -> [Council] verify
```

**Marketing Campaign:**
```
[Leader] strategy -> [Council] plan -> [Swarm] create -> [Council] review -> [Leader] launch
```

**Marketing Audit:**
```
[Leader] scan -> [Council] assess -> [Pipeline] optimize -> [Council] verify
```

**Content Launch:**
```
[Leader] plan -> [Swarm] create -> [Council] review -> [Leader] publish
```

**Competitive Analysis:**
```
[Council] research -> [Swarm] analyze -> [Council] synthesize -> [Leader] report
```

</details>

## Agents

30 specialized agents: 1 orchestrator (CTO) + 29 specialist teammates. Fable 33% (10/30), Opus 67% (20/30) — security-reviewer stays opus via denylist.

<details>
<summary>Orchestrator (Team Leader / CTO)</summary>

| Agent | Model | Role | Team API Tools |
|-------|-------|------|----------------|
| **orchestrator** | fable | CTO-level team leader. Coordination only (delegation mode). | Agent(), SendMessage, TaskCreate, TaskUpdate, TaskList, TaskGet |

The orchestrator **never writes code directly**. It assembles the team, distributes tasks, coordinates between teammates, and synthesizes results.

</details>

<details>
<summary>Specialist Agents (29 Teammates)</summary>

All teammates have their specialist tools + team collaboration tools (`SendMessage`, `TaskList`, `TaskGet`, `TaskUpdate`).

**Design & Analysis:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| architect | fable | System architecture, ADR, trade-off analysis |
| planner | fable | Implementation planning, risk assessment |
| llm-architect | fable | LLM architecture, prompt design, RAG |
| investigator | fable | Evidence measurement, consistency cross-check, graded verdicts |
| auditor | fable | Post-hoc claim census and refutation (`claim_audit` output) |

**Quality & Security:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| code-reviewer | fable | Code review orchestrator (spec + quality, 2 stages) |
| spec-reviewer | fable | Spec compliance, scope creep and over-implementation |
| quality-reviewer | fable | Code quality, pattern adherence, coverage |
| security-reviewer | opus | OWASP Top 10, threat modeling (pinned opus via denylist) |
| tdd-guide | opus | TDD (RED->GREEN->REFACTOR), 80%+ coverage |
| e2e-runner | opus | Playwright E2E testing |

**Development:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| frontend-developer | opus | UI/UX, WCAG accessibility, Core Web Vitals |
| backend-developer | opus | API, database, services |
| database-reviewer | opus | SQL optimization, schema design |
| typescript-pro | opus | Advanced types, strict mode |
| build-error-resolver | opus | Build error diagnosis and auto-fix |

**Utilities:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| refactor-cleaner | opus | Dead code removal, refactoring |
| doc-updater | opus | Documentation sync, changelog |
| content-marketer | opus | Blog, SEO, social media |
| devops-engineer | opus | CI/CD, Docker, monitoring |
| mcp-developer | opus | MCP server development |

**Marketing:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| marketing-strategist | opus | Campaign strategy, market positioning, brand architecture |
| data-analyst | opus | Marketing analytics, attribution modeling, KPI dashboards |
| presentation-designer | opus | Pitch decks, marketing collateral, visual storytelling |
| seo-specialist | opus | Technical SEO, keyword strategy, SERP optimization |
| cro-specialist | opus | Conversion optimization, A/B testing, funnel analysis |
| ad-specialist | opus | PPC campaigns, ad creative, ROAS optimization |
| repo-benchmarker | fable | Repository analysis, competitive benchmarking |

**Performance & Infrastructure:**

| Agent | Model | Specialty |
|-------|-------|-----------|
| performance-engineer | opus | Performance profiling, bottleneck analysis |

</details>

## Commands

82 slash commands across development, marketing, and workflow automation. Key commands: `/sc` (smart router), `/implement`, `/team`, `/code-review`, `/save`/`/resume`.

<details>
<summary>Development Commands</summary>

| Command | Description |
|---------|-------------|
| `/sc [request]` | Smart router entry point with auto-routing |
| `/build [target]` | Project builder with framework auto-detection |
| `/build-fix` | Build error auto-diagnosis and fix |
| `/implement [feature]` | Feature implementation pipeline |
| `/improve [target]` | Evidence-based code enhancement |
| `/design [domain]` | System design and architecture |

</details>

<details>
<summary>Analysis and Debugging Commands</summary>

| Command | Description |
|---------|-------------|
| `/analyze [target]` | Multi-dimensional code/system analysis |
| `/troubleshoot [symptoms]` | Root cause analysis |
| `/explain [topic]` | Educational explanations |

</details>

<details>
<summary>Quality Commands</summary>

| Command | Description |
|---------|-------------|
| `/code-review [target]` | Code review (CRITICAL/HIGH/MEDIUM/LOW) |
| `/test [type]` | Test runner with auto-detection |
| `/tdd [feature]` | TDD workflow (RED->GREEN->REFACTOR) |
| `/verify` | Validation pipeline (lint->type->test->build) |
| `/refactor-clean [target]` | Refactoring and dead code removal |

</details>

<details>
<summary>Team Orchestration Commands</summary>

| Command | Description |
|---------|-------------|
| `/orchestrate [workflow]` | Agent Teams multi-agent workflow |
| `/spawn [mode]` | Team spawn with parallel task execution |
| `/team [task]` | Parallel team orchestration with cross-check |

</details>

<details>
<summary>Workflow Commands</summary>

| Command | Description |
|---------|-------------|
| `/plan [feature]` | Implementation planning |
| `/task [operation]` | Task management (CRUD) |
| `/git [operation]` | Git workflow automation |
| `/checkpoint` | State snapshot save/restore |
| `/daily` | Daily work recap and retrospective |
| `/save` | Session handoff save (context restore in next session) |
| `/resume` | Restore previous session handoff |
| `/visual-check [url]` | Visual validation with SSIM screenshot comparison |
| `/sc playbook list` | Browse and discover playbooks |

</details>

<details>
<summary>Documentation and Content Commands</summary>

| Command | Description |
|---------|-------------|
| `/document [target]` | Documentation generation |
| `/content [type]` | Content marketing and SEO |
| `/learn [pattern]` | Pattern extraction and memory storage |

</details>

<details>
<summary>Marketing Commands</summary>

| Command | Description |
|---------|-------------|
| `/campaign [name]` | Marketing campaign orchestration and management |
| `/seo [target]` | SEO audit, keyword research, and optimization |
| `/social-media [platform]` | Social media content strategy and scheduling |
| `/email-marketing [campaign]` | Email campaign design and automation |
| `/competitive [target]` | Competitive analysis and market intelligence |
| `/ad-campaign [platform]` | Paid advertising campaign management |
| `/content-calendar [period]` | Editorial calendar planning and management |
| `/ab-test [target]` | A/B testing design and analysis |
| `/analytics [report]` | Marketing analytics and performance reporting |
| `/funnel [stage]` | Conversion funnel analysis and optimization |

</details>

<details>
<summary>Utility Commands</summary>

| Command | Description |
|---------|-------------|
| `/cleanup [target]` | Technical debt reduction |
| `/estimate [target]` | Evidence-based estimation |
| `/index [query]` | Command catalog search |
| `/load [path]` | Project context loading |
| `/doctor` | Automated health check |
| `/export [platform]` | Cross-platform agent/skill export |

</details>

## Skills

114 auto-activating domain skills organized in six categories.

<details>
<summary>Core Skills (8)</summary>

orchestration, cognitive-routing, lifelong-learning, token-efficiency, principles, coding-standards, security-standards, testing-standards

</details>

<details>
<summary>Persona Skills (11)</summary>

architect, frontend, backend, security, analyzer, performance, qa, refactorer, devops, mentor, scribe

</details>

<details>
<summary>Utility Skills (8)</summary>

git-workflow, tdd-workflow, delegation, mcp-context7, mcp-playwright, mcp-coordination, continuous-learning, strategic-compact

</details>

<details>
<summary>Language Skills (16)</summary>

TypeScript, JavaScript, Python, Go, Rust, Java, Kotlin, Swift, C++, C#, Ruby, PHP, Scala, Elixir, R, Flutter/Dart

</details>

<details>
<summary>Marketing Skills (34)</summary>

marketing-strategy, campaign-planning, seo-strategy, technical-seo, content-seo, social-media, email-marketing, competitive-intelligence, advertising, ab-testing, brand-guidelines, copywriting, customer-journey, data-analysis, data-visualization, lead-management, marketing-analytics, presentation-design, report-generation, segmentation, cro-page, cro-funnel, cro-forms, and more

</details>

<details>
<summary>Workflow Skills (7)</summary>

daily (work recap/retrospective), team (parallel orchestration), session-worklog (auto session tracking), vibe-coding (natural language coding protocol), repo-benchmarking (external repo analysis and comparison), git-worktree (worktree isolation), dynamic-context-injection (runtime context management)

</details>

## Hooks

28 hook registrations across 16 event types. A "registration" is one matcher entry
in [`hooks.json`](plugins/artibot/hooks/hooks.json). Two entries (`SubagentStart`,
`TeammateIdle`) each fan out to two scripts, so 29 hook commands run in total, drawn
from 27 distinct command strings.

<details>
<summary>Hook Event Table</summary>

| Event | Script | Purpose |
|-------|--------|---------|
| SessionStart | `session-start.js` | Environment detection, config loading |
| PreToolUse (Write) | `pre-write.js` | Block writes to sensitive files (.env, .pem) |
| PreToolUse (Bash) | `pre-bash.js` | Block dangerous commands (rm -rf, force push) |
| PreToolUse (Bash) | `bash-risk-guard.js` | Classify command risk (classifyRisk): block danger, warn caution, feed autopilot pause |
| PostToolUse (Edit) | `post-edit-format.js` | Auto-format suggestion for JS/TS |
| PostToolUse (Bash) | `post-bash.js` | Auto-detect PR URLs after git push |
| PostToolUseFailure | `post-tool-failure-advisor.js` | Inject corrective context for recognised failure patterns (allowlist; silent otherwise) |
| PreCompact | `pre-compact.js` | State snapshot before context compression |
| Stop (legacy stub) | `check-console-log.js` | No-op stub kept so sessions that cached the pre-v4.7.2 hooks.json still resolve the path; real console.log detection lives in `dev-verify-gate.js` |
| UserPromptSubmit | `user-prompt-handler.js` | Intent detection and agent suggestion |
| UserPromptSubmit | `runtime-prompt.js` | Second-stage prompt enrichment — builds the runtime envelope (replaced the former cognitive-router hook) |
| SubagentStart/Stop | `subagent-handler.js` | Teammate registration/deregistration tracking |
| TeammateIdle | `team-idle-handler.js` | Alert idle teammates about pending tasks |
| SessionEnd | `session-end.js` | Persist session state |
| SessionEnd | `memory-tracker.js` | Summarize the session and persist learnings |
| SessionEnd | `http-notify.js` | HTTP webhook notifications (Slack/Discord/generic) |

</details>

## Auto-Update

Artibot checks for new versions on session start via GitHub Releases API (24h cached).

```
Session start:
  Artibot v1.8.0 initialized
  ✅ You are running the latest version
```

**`/update` command** (flat install; `/artibot:update` if installed via marketplace)**:**

| Flag | Behavior |
|------|----------|
| `--check` | Check version only (default) |
| `--force` | Clear cache and force reinstall |
| `--dry-run` | Show plan without executing |

## MCP Integration

Artibot integrates with MCP servers for extended capabilities:

**Context7** -- Library and framework documentation lookup
```json
{
  "context7": {
    "command": "npx",
    "args": ["-y", "@upstash/context7-mcp@4.1.1"]
  }
}
```

**Playwright** -- Cross-browser E2E testing, performance metrics, visual testing
```json
{
  "playwright": {
    "command": "npx",
    "args": ["-y", "@executeautomation/playwright-mcp-server"]
  }
}
```

## Cross-Platform Compatibility

Artibot includes platform adapters for use beyond Claude Code:

| Platform | Adapter | Status |
|----------|---------|--------|
| **Claude Code** | Native (no adapter needed) | Full support |
| **Gemini CLI** | `adapters/gemini-cli.js` | Agent mapping, command translation |
| **OpenAI Codex** | `adapters/openai-codex.js` | Tool mapping, prompt adaptation |
| **Cursor** | `adapters/cursor.js` | Extension integration, command bridging |

Each adapter translates Artibot's Agent Teams API calls into the target platform's native orchestration primitives while preserving the CTO-led coordination pattern.

## Plugin Structure

<details>
<summary>View directory tree</summary>

```
plugins/artibot/
+-- .claude-plugin/
|   +-- plugin.json              # Plugin manifest
+-- agents/                      # 30 agent definitions
|   +-- orchestrator.md          #   CTO / Team leader (Agent Teams API)
|   +-- [17 dev specialists].md  #   Development teammates
|   +-- [8 marketing agents].md  #   Marketing specialists
+-- commands/                    # 82 slash commands
|   +-- sc.md                    #   Smart router
|   +-- daily.md                 #   Daily work recap and retrospective
|   +-- team.md                  #   Parallel team orchestration
|   +-- orchestrate.md           #   Team orchestration (named Agent spawns)
|   +-- spawn.md                 #   Team spawn (parallel execution)
|   +-- [25 dev commands].md
|   +-- [10 marketing commands].md
+-- skills/                      # 114 skill directories
|   +-- orchestration/           #   Delegation mode + team routing
|   +-- cognitive-routing/       #   System 1/2 dual-process routing
|   +-- lifelong-learning/       #   GRPO batch learning + knowledge transfer
|   +-- delegation/              #   Sub-Agent/Team strategies
|   +-- [23 dev skills]/
|   +-- [23 marketing skills]/
|   +-- [7 workflow skills]/
+-- rules/                       # 10 auto-activating rules
|   +-- dev-protocol.md          #   DEV (Decompose-Execute-Verify) protocol
|   +-- quality-gates.md         #   Quality enforcement gates
|   +-- agent-coordination.md    #   Agent collaboration patterns
|   +-- [7 domain rules].md
+-- hooks/
|   +-- hooks.json               # Hook event mappings
|   +-- dispatch-table.json      # Per-event hook tables (PostToolUse 12 entries)
+-- scripts/
|   +-- hooks/                   # 79 hook scripts (ESM)
|   +-- ci/                      # 19 CI scripts
|   +-- evals/                   # Runtime eval suite
|   +-- utils/
+-- lib/
|   +-- core/                    # Core modules (platform, config, cache, playbook-parser, playbook-registry, guard-registry, event-bus, blocked-patterns)
|   +-- runtime/                 # Runtime pipeline (14 middleware module files; 11-stage default chain: lifecycle, router, memory, skills, tasks, subagents, guardrail, summarization, token-usage, checkpoint, cache-roi)
|   +-- visual/                  # Visual validation (SSIM differ, style-fixer, validator)
|   +-- intent/                  # Intent detection (language, trigger)
|   +-- context/                 # Context management (session)
|   +-- privacy/                 # PII protection (pii-detector, pii-scrubber, homoglyph, token-rotation, differential-privacy)
|   +-- learning/                # Lifelong learning (39 modules: memory, GRPO, pattern-analyzer, tool-history, rule-extractor, skill-injector, knowledge-demotion, etc.)
|   +-- adapters/                # Cross-platform adapters
+-- output-styles/               # 7 output styles (default, compressed, intelligence, mentor, narrative, report, team-dashboard); token table in docs/design-tokens.md
+-- templates/                   # 5 writing templates
+-- artibot.config.json          # Plugin config (Agent Teams settings)
+-- package.json                 # Node.js ESM runtime
+-- .mcp.json                    # MCP server configuration
```

</details>

## Configuration

Key settings in `artibot.config.json`:

| Setting | Description | Default |
|---------|-------------|---------|
| `version` | Plugin version | `4.72.1` |
| `cognitive.router.threshold` | System 1/2 boundary | `0.4` |
| `cognitive.router.adaptRate` | Per-feedback adjustment step | `0.05` |
| `permissions.autoApprove` | PermissionRequest allowlist (`{tool, commandPattern}`) — distinct from the `settings.json` permission allowlist. A Bash/PowerShell call is covered only by an entry that names the tool (`{tool:"Bash"}`) or carries a `commandPattern` — a wildcard (`{tool:"*"}` or no `tool`) without a pattern never auto-approves a shell call (withheld as `wildcard-shell`, normal prompt). A covered shell command still passes the PreToolUse danger judges (`guard-registry` + `classifyRisk`); destructive or unjudgeable commands are never auto-approved (they fall back to the normal prompt) | `[]` |
| `updateCheck.enabled` | Session-start update check. Env `ARTIBOT_UPDATE_CHECK=0` (also `false`/`off`/`no`) wins over config. When off: no network call, no cache write | `true` |
| `cognitive.system1.maxLatency` | System 1 max response time (ms) (unused — engine removed) | `100` |
| `cognitive.system1.minConfidence` | System 1 minimum confidence (unused — engine removed) | `0.6` |
| `cognitive.system2.maxRetries` | System 2 max retry attempts (unused — engine removed) | `3` |
| `cognitive.system2.sandboxEnabled` | Enable sandbox for high-risk ops (unused — engine removed) | `true` |
| `learning.lifelong.batchSize` | Experiences per lifelong-learning batch | `50` |
| `learning.lifelong.grpoGroupSize` | Experiences per comparison group | `5` |
| `learning.knowledgeTransfer.promotionThreshold` | Consecutive successes to promote | `3` |
| `learning.knowledgeTransfer.demotionThreshold` | Consecutive failures to demote | `2` |
| `team.engine` | Team engine | `claude-agent-teams` |
| `team.delegationMode` | Leader coordination-only mode | `true` |
| `team.maxTeammates` | Max concurrent teammates | `null` (unlimited) |
| `team.ctoAgent` | CTO agent name | `orchestrator` |
| `team.levels.squad` | Squad team size | `2-4` |
| `team.levels.platoon` | Platoon team size | `5+` |
| `automation.intentDetection` | Auto intent detection | `true` |
| `automation.supportedLanguages` | Supported languages | `en, ko, ja, zh` |

## Validation

```bash
node scripts/validate.js              # Full validation
node scripts/ci/validate-agents.js    # Agent validation
node scripts/ci/validate-skills.js    # Skill validation
node scripts/ci/validate-commands.js  # Command validation
node scripts/ci/validate-hooks.js     # Hook validation
```

## Best Practices

- **Use `/sc` for auto-routing** -- Let the smart router pick the optimal command and delegation mode
- **Trust the delegation scoring** -- Simple tasks use fast sub-agents; complex tasks get full teams
- **Enable Agent Teams** -- Without `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`, team features won't work
- **Let teammates self-claim** -- The Swarm pattern works best when teammates pick tasks from the shared list
- **Use playbooks for common workflows** -- 8 playbooks (4 dev + 4 marketing) provide proven team patterns
- **Leverage marketing specialists** -- Use `/campaign` and related commands for end-to-end marketing orchestration

## When to Use Artibot

**Use for:**
- Complex feature implementation spanning multiple files and domains
- Security audits requiring multi-perspective analysis
- Large-scale refactoring with coordinated testing
- Architecture decisions needing specialist input
- Marketing campaigns requiring strategy, content, SEO, and analytics coordination
- Competitive analysis with data-driven insights
- Any task benefiting from parallel agent collaboration

**Don't use for:**
- Single-line bug fixes
- Trivial edits or formatting changes
- Tasks where a single agent is sufficient
- Quick questions or explanations (unless you want team discussion)

## Troubleshooting

### Agent Teams not working

**Issue**: Agent or SendMessage not available

**Solution**: Ensure the environment variable is set:
```json
// ~/.claude/settings.json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

### Teammates not picking up tasks

**Issue**: Tasks stay in "pending" status

**Solution**:
- Verify tasks have no unresolved `blockedBy` dependencies
- Check that teammates are spawned with a `name` (an unnamed teammate cannot be messaged)
- Use `TaskUpdate` to explicitly assign if self-claim isn't working

### High token usage

**Issue**: Team orchestration consuming too many tokens

**Solution**:
- Use Sub-Agent mode for simpler tasks (score < 0.4)
- Reduce team size with `--agents` flag
- Enable token efficiency with `--uc` flag

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide on adding skills, agents, and commands.

1. Fork this repository
2. Create a feature branch
3. Follow the existing plugin structure and conventions
4. Run `npm run ci` to validate
5. Submit a pull request

## Author

**Artience** ([@Yoodaddy0311](https://github.com/Yoodaddy0311))

## Quick Links

| Resource | Path |
|---|---|
| **Installation guide** | [`INSTALL.md`](./INSTALL.md) |
| **Contributing guide** | [`CONTRIBUTING.md`](./CONTRIBUTING.md) |
| **CHANGELOG** (root summary) | [`CHANGELOG.md`](./CHANGELOG.md) |
| **CHANGELOG** (full detail) | [`plugins/artibot/CHANGELOG.md`](./plugins/artibot/CHANGELOG.md) |
| **artibot plugin README** (Claude Code) | [`plugins/artibot/README.md`](./plugins/artibot/README.md) |
| **artibot-cowork plugin README** (Claude Cowork) | [`plugins/artibot-cowork/README.md`](./plugins/artibot-cowork/README.md) |
| **MCP server usage** | `plugins/artibot/docs/MCP-SETUP.md` |
| **Marketplace submission package** | [`plugins/artibot/_marketplace/`](./plugins/artibot/_marketplace/) |

## When to use which

```
                          ┌──────────────────────────┐
        Developer task →  │  artibot (Claude Code)   │  ← TDD, /code-review, /implement, /orchestrate
                          └──────────────────────────┘

                          ┌──────────────────────────┐
   Knowledge-worker task → │  artibot-cowork (Cowork) │  ← /campaign, long-form writing, KR SEO
                          └──────────────────────────┘
```

You can install **both** in the same Anthropic account — `artibot` runs in your Claude Code terminal sessions, `artibot-cowork` runs in your Cowork chat. They never interfere because they target different runtimes.

## Version

**4.72.1** (2026-12-08) — Four fixes, no new feature. A session-start pull that leaves unmerged paths (an autostash that conflicts while git still exits 0) now warns and skips the branch steps instead of logging only "Pulled latest changes". SessionStart says so when an expired emergency trip has left the self-control master switch off. The Stop-hook review gate no longer reports "Code without tests" for a file that a test imports under a different name, or for helpers under the plugin's own tests folder. And the `artibot-cowork` agents lose the frontmatter comments the host read as the closing fence, so the strict frontmatter check now covers the cowork agent files as well (42 files across both plugins) and the exemption that expired on 2026-11-30 is gone.

**4.72.0** (2026-11-23) — A new command, `/orca`: the Orca-substrate version of `/split`. Instead of a human opening each window and asking "check it again", the leader creates a worktree, a Task and a worker per limb through the `orca` CLI, and Orca wakes the leader when a worker finishes, gets stuck or disappears. The `/split` contract is unchanged (limbs with disjoint file ownership, completion read from a git trailer, batch landing) and `/split` stays: without Orca, or with `orca.enabled=false`, the command says why and points to `/split`. 11 feature commits, 77 files, +13,378/−53 on top of v4.71.17 (`git diff --shortstat origin/master HEAD` at `d1f189b2`; the release commit is not in these numbers); slash commands 81 → 82. **Design**: completion is the `Split-Limb: done` git trailer; landed = trailer done AND commits > 0 AND the tip is an ancestor of the integration ref (a zero-commit limb is an ancestor of everything, so both are checked); the scripts call only read verbs of Orca (an AST gate enforces it) and the leader types every changing command; no polling; no permission flag is injected. `close` runs five guards in order (landing, report copy, junction teardown, zero reparse points, clean tree) and only then PRINTS the removal lines. **Measured** (this Windows PC, 2026-11-23): independent review by three opus reviewers (spec, quality, security) approved with 0 blockers, and the one MAJOR (a limb whose branch and worktree are both gone was counted as landed) is fixed; one real run, in a variant, started three limbs (two independent, one dependent) with real Sonnet 5.5 workers through landing and close: human wait 22.5% (487 s of 2,167 s, three confirmations), zero git registrations, branches and Orca entries afterwards, the parent `node_modules` identical before and after three junction teardowns (103 entries, 2,181 files), worker cost about $4.37. GitHub CI found two platform assumptions in the new tests and they are fixed in this release (a quoted selector expectation on Linux; a CR from a CRLF checkout in the rendered worker prompt, which is now LF). **Not proven**: the real run merged into a local throwaway remote, so the GitHub CI and `origin/master` path, failure and rework paths, `lost` workers and a leader session that only reads the document were not exercised; link teardown on POSIX is unmeasured. Tests: GitHub CI on `ci/pre-orca-4720` at `eb4c25a3` (2026-11-23): Ubuntu Node 20, 22 and 24 each ran 976 files and 29,400 tests, 29,313 passed, 64 skipped, 0 failed; the Windows runner (Node 22) ran 29,400 tests, 29,376 passed, 24 skipped, 0 failed; Ubuntu coverage 93.27% statements, 87.00% branches, 95.25% functions, 94.83% lines against the 85/76/85/85 gate. Before the rebase this PC ran the full suite once at `d41113b6`: 933 files, 28,908 passed.

**4.71.17** (2026-11-22) — The kill switch now fails closed, every trip actually stops work, and nothing writes runtime state into the plugin cache: 14 commits, 175 files +10,965/−854 since v4.71.16 (`git diff --shortstat v4.71.16 de6387ec`; the release commit is not in these numbers). **Kill switch**: a state file that cannot be read now counts as tripped (EBUSY used to read as "not tripped"). Three paths left a trip with no effect, and each one now takes effect: a failed master-disable write is retried; a reset that races a trip no longer leaves the master on (reproduced 3/3); a manual re-enable re-arms the switch. The session-start banner claims a pause only when the real gate blocks, names per-feature trips (these used to stop a feature silently and permanently), and points at real recovery steps instead of a command that does not exist. **Runtime state**: the skill-discovery day gate, the WebFetch cache and pre-compact state no longer land in `~/.claude/plugins/cache/artibot/runtime/`; they now live in `~/.claude/artibot/runtime/` (pre-compact state per session). **Honesty**: four scripts that reported failed writes as success now fail. The WebFetch skill no longer claims 304 revalidation (the hooks make no HTTP request). The cache cap is 262,144 bytes (Korean text used to store 768 KiB). **Also**: the 11-21 review backlog (28 fixes), `/theme` settings protection, autopilot preflight L1–L4, and `engine.js` split (1123 → 1012 lines). Local tests: 28,477 passed / 52 skipped of 28,529 (Windows, before commit). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.16** (2026-11-08) — A CI tool that could not run is gone, and a docs gate that had gone slack is tight again: 2 commits, 12 files +124/−659 since v4.71.15 (`git diff --shortstat v4.71.15 51bed492`; the release commit is not in these numbers). **Removed**: `scripts/ci/triage-wiring-gaps.mjs` and its 16 tests — its input is gitignored and no generator ships, so every run ended in `audit input not found` (owner decision; README CI-script count 20 → 19). **Gate**: the root-tree docs floor (`MIN_ROOT_TREE_DOC_FILES`) is re-pinned from 109 to the measured 124. It had drifted 14 below the real count, so the self-check that drops the ADR tree and expects a failure was one file from passing vacuously — one new design document tipped it, and CI went red on all four legs before the fix. Now losing a single canon document fails. **Recorded**: the owner's eight 07 §B decisions, an API-free pilot of the cost table on an isolated projects directory (one receipt, $0.00988), and a `disable-model-invocation` proposal that changes nothing yet. Tests 28,049 → 28,033 (Ubuntu ×3; Windows 28,056) — the 16 removed tests. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.15** (2026-11-08) — The two security guards now block when they time out or crash, not just when they catch an error: 3 commits, 11 files +430/−3 since v4.71.14 (`git diff --shortstat v4.71.14 bcce56da`; the release commit is not in these numbers). **Security**: `pre-write.js` (sensitive-file and secret checks on Write/Edit) and `pre-bash.js` (dangerous-command checks on Bash/PowerShell) carry `"onFailure": "block"`, so a hook the host stops after its 5 s timeout, or one that dies before its catch tail exists, now refuses the call instead of letting it run. Measured live on Claude Code 2.1.319 with plugin copies: an import crash or a 9 s hook was blocked with the key and the crash ran the command without it. Hosts before 2.1.295 drop the key (their schema is not strict) and behave as before. `bash-risk-guard` stays fail-open by its own contract; the workflow guards were left off so one spurious timeout cannot stop every write. Trade-off: on a machine where `node` cannot start for hooks, Bash, PowerShell, Write and Edit are all refused until the plugin is disabled. **Measured on the owner's PC** (07 §A, all five items now run once): real-host loop detection (history 4, one warning at count 3), Windows repro 46/46, and five parallel Write hooks at about 414 ms wall clock (n=1). Tests 28,046 → 28,049 (Ubuntu ×3; Windows 28,072). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.14** (2026-11-07) — The PowerShell shell tool is guarded, 13 unused modules are gone, and Korean prompts are scored fairly: 7 commits, 75 files +1,261/−5,415 since v4.71.13 (`git diff --shortstat v4.71.13 5cf7db71`, measured 2026-11-07; the release commit is not in these numbers; 2 of the 7 are dependabot PR #124). **Security**: the PreToolUse dangerous-command checks now also run for the PowerShell tool (previously only Bash), with the owner-approved patterns `Remove-Item -Recurse -Force` (aliases, abbreviations, dash variants), `Format-Volume` and `Clear-Disk`; quoting and backtick tricks measured to slip past are blocked; on PowerShell even a quoted mention of such a command is blocked. **Cleanup**: 13 lib modules with no consumer outside their own tests were deleted (2,202 lines, and 3,012 more in their own spec files), and the docs that described them as wired were corrected. **Auto-invoke**: the names the model must be able to start are one constant, and a firewall test fails on any new `disable-model-invocation`. **Router**: Korean and Japanese step words were never matched (`\b` is ASCII-only in JavaScript); they now count, Hangul length is weighted, and English scores are byte-identical (9,327 outputs). Researched and not adopted, with reasons in the CHANGELOG: recent high-star open-source harnesses offered no technique to adopt as-is, PreToolUse hook consolidation (the host already runs matching hooks in parallel), and `onFailure: "block"` (needs Claude Code v2.1.295+). Tests 28,206 → 28,046 (Ubuntu ×3, same value on each leg; Windows 28,069) — the drop is the 12 deleted test files. Not verified: the host firing the new PowerShell matcher (needs a restart). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.13** (2026-11-07) — The loop detector can now fire, the REPORT gate gains opt-in evidence modes, and two skills stop running the test suite when they activate: 17 commits, 41 files +6,551/−232 since v4.71.12 (`git diff --shortstat v4.71.12 9d4c222d`, measured 2026-11-07; the release commit is not in these numbers; 9 of the 17 are document commits). 15 come from the 2026-10-23 cloud-session branch `claude/jolly-newton-qmi4eb` (cherry-picked); 2 fix that branch's tests (a dashboard label pin that was red on every platform, and two rule-7 test files that were red on Windows only). **Loop detection**: `tool-tracker` saves its history on every call, per session (`runtime/sessions/<sid>/loop-state.json`), so the warn (3 identical calls) and block (5) labels can fire under the one-process-per-call hook model; unclassified Bash commands are recorded as `bash:unknown:shell`; detections are logged for `scripts/ledger/loop-detection-census.mjs`. Showing the warning to the model (`cognitive.loopDetector.advisory`) ships off. **REPORT gate**: config reads tell missing or invalid apart from off and warn once per session; `autopilot.reportVerifyGate.evidenceMode` adds `'explicit-pass'` and `'deterministic'` (the vitest snapshot now records `gitSha` and `gitDirty`), shipped as `'ack'`, which behaves as before. **Economics**: `tdd-workflow` and `quality-framework` no longer run the test suite on activation, skill-body preloading is off, and the status-line token figure is labelled as the input estimate it is. Tests 27,983 → 28,206 (Ubuntu ×3, same value on each leg; Windows 28,229). Not verified: the live census, host-integration run and hook-latency measurement from the branch's PC handoff (`07_PC_HANDOFF.md` §A). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.12** (2026-11-07) — Six fixes made on another machine in October and never pushed now ship, so v4.71.7–v4.71.11 went out without them: 11 commits, 54 files +2,285/−309 since v4.71.11 (`git diff --shortstat v4.71.11 f81c3e5b`, measured 2026-11-07; the release commit is not in these numbers; 2 of the 11 are document commits). **Agent frontmatter no longer truncates**: comment lines containing `---` inside the frontmatter of all 30 agents made the host close it early and cut each `tools` list; they are gone (0 of 30 close early) and a strict frontmatter gate keeps them out. **Supply chain**: the bundled MCP servers, including the cowork plugin's context7, are pinned to exact versions instead of `@latest`, and every `npm ci` in CI and release now fails closed instead of falling back to `npm install`. **Installer** unregisters the dead nightly auto-learning schedule (run the installer, or `schtasks /delete /tn ArtibotAutoLearning /f`). **Firewall** requires the `artibot:` prefix on `subagent_type` call sites. Tests 27,867 → 27,983 (Ubuntu ×3, same value on each leg).

**4.71.11** (2026-10-20) — Hooks that were handed `ARTIBOT_STATE_DIR` stop writing the real `~/.claude`, and `/rea` gets an evidence view-request helper: 9 commits, 36 files +3,026/−84 since v4.71.10 (`git diff --shortstat v4.71.10 d969ee64`, measured 2026-10-20; the release commit is not in these numbers; 3 of the 9 are document commits). **Eight hook writers now follow the state-dir resolver**: `evaluations.json`, the `memory/` directory, the shared `artibot-state.json` and the update-check cache (the owner's promptfoo PoC of 2026-10-19 saw nine evaluation, project-context and error-pattern records from a sandboxed run land in the real store), then the PreCompact snapshot, the zero-result counter (the status line reads it from the same place), the PostCompact record and bundle directory, and the loop detector's `loop-state.json`. They ask `resolveArtibotDir()` at call time; with no override, an override minted for another home, or one naming `~/.claude/artibot` itself, every path is byte-identical to before. A static census of the hook and library code (home-path builders classified as read or write) finds no hook-reachable home write left; indirect paths were not traced. **Temp files**: `pre-write-guard` removes `artibot-read-tracking-*.json` older than 7 days from the temp directory once per session, on its first Read (295 files / 1.9 MB were there on the dev machine, 277 of them older than 7 days). **`/rea`**: `scripts/rea/make-view-request.mjs` turns an REA evidence file into a view-request file (owner-only mode on POSIX, byte-exact JSON copy, an existing request file is removed first so the mode applies); the command narrows its Read grant to the home skill copy; `scripts/vendor/sync-rea.mjs` checks the exact ustar magic and case collisions, refuses a bare `npx rea-agents` and any `@latest`, and its runner regex can no longer backtrack exponentially on a run of `--` flags. Tests 27,649 → 27,867 on the Ubuntu legs (921 files). Not verified: a live session handed `ARTIBOT_STATE_DIR` against this release (the first four writers were checked live on a pre-release tree, the other four by child-process tests, mutations and the census); whether the loop detector's repeat-call detection ever fires (one process per tool call, and the dev machine has no `loop-state.json`); the `/rea` items rest on the commit messages and their tests, not on a live `/rea` run. Known and not changed: the SessionStart hooks `session-start` and `memory-tracker` (5 s budgets) timed out in 8 of 8 dispatcher runs while a vitest run was going on the dev machine, so a session started under that load can lose its start-up banner and markers. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.10** (2026-10-19) — The `/rea` command, the SH-11 user-level switch, store-only lease heartbeats and three test gates moved to allowlists: 15 commits, 63 files +6,262/−313 since v4.71.9 (`git diff --shortstat v4.71.9 42189d50`, measured 2026-10-19; the release commit is not in these numbers; 2 of the 15 are backlog or handoff document commits). **`/rea` is new (commands 80 → 81)**: it connects the upstream REA reverse-engineering toolkit (npm `rea-agents`, pinned to 6.7.0) to the upstream's own install procedure (`doctor`, `setup --dry-run`, the user's approval, `setup --yes`, a restart). The upstream skill sits in `vendor/rea` byte for byte (MIT, see `NOTICE`) and is updated only by `scripts/vendor/sync-rea.mjs`; tests pin a sha256 per file and require the command, skill and package versions to agree. Only read-only calls are pre-approved (`Read`, `node --version`, and exactly the `doctor` and `setup --dry-run` commands); no REA tool is, so tool calls still go through the host's permission prompt as upstream intends. The first run installs about 258 MiB through npx (frida native binaries), and npx resolves the dependencies at run time without a shrinkwrap. **SH-11 and the split lanes (shipped values unchanged)**: the canary key used to be read from the plugin root config alone, which undid a value switched on through `/update`; `~/.claude/artibot/split-mission-binding.json` now overrides it and the four readers, dispatch among them, agree. `resolveRunMission` asks the plan's key, then the switch, then the record, and `lane-state --list` answers through `readWorkerState`. The lease-tick heartbeat leaves nothing in the central ledger (`heartbeatWorker({storeOnly:true})`; Check 8, reconcile and the Resume Contract drop declared versions from the ledger-contains-store comparison), and a snapshot rename that fails after the journal took the write returns `ok:true` with `snapshot:write-failed` instead of throwing. **`recommendControllerTransition` is removed** (CA-14): it never had a production caller, and reclaim belongs to CA-09. **Three test gates moved from deny-lists to allowlists** (`resume-contract-report-only`, `main-entry-symlink`, `vitest-root-config`) and a user-switch location test no longer assumes one drive; no shipped code changed for either. Not verified: whether a real `/update` keeps `split-mission-binding.json`, the live sequence of `setup` approval, restart and REA tools appearing, and the reconcile and Resume Contract store-only exceptions beyond unit tests (no production caller passes `ledgerVersions`). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.9** (2026-10-19) — `/doctor` Check 10 stops failing on history, plus two hook clean-ups: 8 commits, 19 files +621/−461 since v4.71.8 (`git diff --shortstat v4.71.8 38d05e8a`, measured 2026-10-19; the release commit is not in these numbers; 5 of the 8 are handoff, backlog or ADR document commits). **`/doctor` Check 10 no longer fails for good on conflicts written before the v4.71.8 fix**: an `agent_bound_twice` conflict written before the resume-rebind fix (`48e85610`, published 2026-10-13T11:21:46Z) is counted apart as `legacyConflicts` against a fixed cutoff (`RESUME_REBIND_FIXED_AT`), because the append-only ledger still held five of them and the check could never turn green; a conflict of another kind, any row after the cutoff, and one whose time cannot be read still fail. On this repo's ledger the verdict moved from fail to warn. **Check 10 no longer compares the unbound-receipt count with the unbound-spawn count** (`route-bind-residue-mismatch` is gone): the two count different populations (6 against 313 on 2026-10-14; the 313 split into 222 resume re-STARTs from before the fix, 40 `no-receipt` Agent calls, 20 forked-skill, 20 Workflow `agent()` calls and 10 receipts bound to another agent, with 1 not identified), and a real missed bind raises both by one, so the comparison could not see it; both counts stay in `counts` as information, and the live verdict moved from warn to pass. **A live conflict now fails Check 10 even when a count is missing**: a missing count used to end the check as `unmeasured` before conflicts were read; `residue-inputs-absent` now follows `route-bind-conflict` as a finding and `worstOf` combines the two, while no conflict, or only legacy ones, still ends `unmeasured`. **Hooks**: `workflow-status` no longer writes when the shared state file's `tasks` or `events` is not an array (it leaves one stderr line; before, a string was rewritten as an array of characters or the hook died on a TypeError), and `team-idle-handler` lost its undocumented `stop: true` output together with the `team.autoStopIdle` and `maxIdleCount` options that only switched it on (neither is in the shipped config, and this hook was the only reader). **Command documents**: `/team`'s Task-tool paragraph now says that, per the official documentation, the newest models offer the `Task*` tools only as an opt-in (`CLAUDE_CODE_ENABLE_TODO_TOOLS=1` and similar) and that the plugin does not require it, `/save` skips its TaskList step when the tool is absent, and `/task clear` names `TaskUpdate(taskId, status="deleted")`, one call per task. Not verified: whether the 2026-10-13 "disabled for this session" answers are the same opt-in effect, and `status="deleted"` against a live host (the official documentation is its only source). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.8** (2026-10-13) — Shared state file and team-tool robustness: 11 commits, 93 files +5,140/−459 since v4.71.7 (`git diff --shortstat v4.71.7 8fde2443`, measured 2026-10-13; the release commit is not in these numbers; 3 of the 11 are handoff-doc commits). **Hooks no longer wipe the shared state file**: SubagentStart/Stop, `workflow-status` and `team-idle-handler` used to treat a corrupt or unreadable `~/.claude/artibot-state.json` as empty and overwrite it, deleting other sessions' rows; they now write only after a clean read (only "file not found" starts a new file). **A resumed teammate no longer takes a sibling's routing receipt**: a resume START for an agent already registered with the same type records `skipped:already-bound` instead of binding again. **SubagentStop rows carry the model the host actually served** (`servedModel`, `servedTier`, and a separate `servedDrift` that includes intended `/model-routing` routes). **Task-tool steps tolerate tools that are absent or answer "disabled for this session"** across 30 agents and the team, orchestrate, spawn, task and related commands and skills; reports stay mandatory. `/team`'s token-cap table now matches the hook's budget map, and every spawn command puts the session discriminator `{sid}` in teammate names. The model catalog's thinking notes now come from the model rows (`CATALOG_VERSION` 2026-10-13; prices unchanged).

**4.71.7** (2026-10-12) — Pricing, the Haiku 5.5 tier, the router's cost term and two state-file fixes: 13 commits, 65 files +3,604/−437 since v4.71.6 (`git diff --shortstat v4.71.6 8aee6541`, measured 2026-10-12; the release commit is not in these numbers). **The Sonnet 5.5 cache-read price is $0.10 per million tokens, half the $0.20 the catalog carried**: the official pricing page (read 2026-10-12) lists it at 0.05x input, and every catalog row was re-read against that page; receipts that name the legacy `claude-sonnet-5` keep the old rate. **The `haiku` tier now resolves to Claude Haiku 5.5** (1M context, 128K output, priced at the page's band for prompts up to 100,000 tokens; `claude-haiku-4-5` stays a legacy id at its own price). The page prices longer prompts at five times that, which a receipt cannot apply, so receipts count the requests over the boundary in `meta.overPriceBandRequests`; no table prints that count yet. **The router's cost term can no longer lift a cheaper tier above the preferred one**: with Haiku 5.5 at one twentieth of Sonnet's price, the old relative scoring made haiku win `explore` and `edit-routine`; the cost score is now floored at the class's preferred tier and pinned over a grid of 625 price vectors x 8 action classes x 8 allow-sets. **A session ending no longer wipes the other sessions' entries from the shared `~/.claude/artibot-state.json`**: SessionEnd merges its snapshot under the file lock instead of replacing the file, and a `SubagentStop` for an id that never registered no longer creates a row. **Smaller fixes**: YAML trailing comments are stripped from agent frontmatter block lists (the `orchestrator.tools` list carried three entries with comments in them), the SessionStart test-status warning sanitizes file names, prints a future timestamp as "in the future" and ignores a `failed` count that is not a non-negative integer (the three defects 4.71.6 listed as open), and the nightly dream slot's documents now say it is gated by `learning.dream.nightly.enabled` alone. **Command documents**: effort defaults are stated per model (Opus 5.5 and Haiku 5.5 default to medium, the other effort models to high), the Agent tool's `effort` parameter is described with the grade of evidence behind each claim, `/assemble` resolves its teammates' tiers through the model-routing CLI instead of a hard-coded `sonnet`, `/implement` no longer shows task-budget snippets for a host that does not support them, and `/assemble`, `/spawn` and `/orchestrate` tell their teammates to report to `main`. Not verified: the full suite was not run locally (the CI run on the release branch is the full-suite check), whether SessionEnd runs when a window is closed rather than exited, and whether spawned teammates follow the new report address. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.6** (2026-10-06) — Verification signals, state-file upkeep and doc syntax: 8 commits, 61 files +2,442/−233 since v4.71.5 (`git diff --shortstat v4.71.5 487b7ceb`, measured 2026-10-06; the release commit is not in these numbers). **The `/save` handoff's Lint cell now always reads "not measured" (`미측정`)**: it printed `OK` whenever the last test snapshot had zero failures, and a test result is not a lint verdict. **The Stop gate no longer reads a run that vitest itself failed as a pass**: an unhandled error, a throwing suite hook or an interrupted run leaves `failed: 0` while vitest exits 1, so the test reporter now records how the run ended and the gate reads it; in an 18-scenario probe on vitest 4.0.18 the scenarios vitest ended with exit 1 but the gate read as a pass fell from 6 to 0, and none of the exit-0 scenarios was blocked. **The SessionStart warning now also fires for a run that did not end cleanly**, even when no test failed; a snapshot written without the new record reads exactly as before. **The shared state file's `agents` map is pruned on every write** — one machine's live file had grown to 1,666 rows / 453 KB, and why those rows piled up is not known; finished agents' rows go after 7 days, rows with no start record go after 24 hours of silence, and the oldest finished rows go first above 500 — **and a stopped agent now leaves the statusline team list at once** instead of after up to 10 minutes. **`SendMessage` examples in the agent, command and skill documents use the current call syntax** (`to`, `message`, `summary`; the report address is `main` when the leader is the main session); `artibot-cowork` keeps the old wording until its next release. Not verified live: how the Stop gate reacts to a real run's new record, and the SessionStart banner end to end (the tests stop at the text the reader returns). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.5** (2026-10-06) — Four fixes behind the release landing and CI time: 6 commits, 23 files +476/−34 since v4.71.4 (`git diff --shortstat v4.71.4..75c33524`, measured 2026-10-06; the release commit is not in these numbers). **The badge-sync wait loop no longer misreads three situations**: its "consecutive empty polls" counter was cumulative, a non-JSON API response was counted as "no workflow run" and reported as an auth problem, and a hung `gh api` call had no time limit (now 10 seconds per call). **The CI step `Run runtime eval gate` took about 2 minutes on every job because a 120-second guard timer was never cleared**; the suite itself finishes in under a second, and the runner now exits when it does. **The eight files in `output-styles/` carry `keep-coding-instructions: true`**, as the `/theme` styles have since v4.71.3. **The timing test that blocked the v4.71.4 badge landing (#123) measures its noisy side twice**; its threshold and the real gates are unchanged. None of this has run on a real release or a CI runner yet: the wait loop, the step time and the test's failure rate on CI are unverified, and the full suite was not run locally before this release (the run was stopped for low memory), so the CI run on the release branch is the full-suite check. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.4** (2026-10-05) — Release-landing fix and a rule correction: 3 commits, 15 files +444/−66 since v4.71.3 (`git diff --shortstat v4.71.3..41f6bb4e`, measured 2026-10-05; the release commit is not in these numbers). **The badge-sync landing now waits 25 minutes instead of 10** and its issue says whether the wait hit a red check, timed out, or ended without a usable API payload: the non-required Windows CI job takes about 13 minutes, so v4.71.2 and v4.71.3 both timed out and were landed by hand (#121, #122). A new test keeps `release.yml` and `lib/git/batch-landing.js` on the same ceiling. Not yet exercised on a real release — this release is its first live run. **The verification rule's pre-commit checklist no longer mandates `tsc`, `prebuild` and `build` in projects that lack them**; a missing check must be recorded, not skipped, and the full test run stays mandatory. Rule files already installed on a machine are not updated automatically. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.3** (2026-10-05) — Theme fix plus design docs: 3 commits, 10 files +955/−5 since v4.71.2 (`git diff --shortstat v4.71.2..0d33f68a`, measured 2026-10-05; the release commit is not in these numbers; +926 of that is three documents). **Output styles generated by `/theme` now carry `keep-coding-instructions: true`**: Claude Code leaves its built-in coding instructions out of a custom output style unless that flag is set, and the themes only change how replies look. Style files already installed on a machine change only after the theme is re-applied and Claude Code is restarted; the effect on the host was not observed live. Also adds two design documents (verification economics; the release badge-landing wait window behind #121) and the audit report they cite — none of those designs is implemented. Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.2** (2026-10-04) — Honesty patch, no runtime behavior change: 1 commit, 11 files +713/−18 since v4.71.1 (`git diff --shortstat v4.71.1..52f010f5`, measured 2026-10-04; the release commit is not in these numbers). **The 3-layer hierarchical memory is declared dormant, not default-on**: `isHierarchicalEnabled()` never read the config and nothing in production feeds the Working/Episodic layers, so config now says `enabled:false` and the flat memory stays live. Adds a read-only `context-roi-census` eval that measures tool-result size in session transcripts (no compression). Details in [`plugins/artibot/CHANGELOG.md`](plugins/artibot/CHANGELOG.md).

**4.71.1** (2026-10-02) — `/team` stall patch: 1 commit, 13 files +195/−22 since v4.71.0 (`git diff --shortstat v4.71.0..eb532c10`, measured 2026-10-02; the release commit is not in these numbers). **The `/team` leader no longer waits without a deadline**: it arms its own timer (20 minutes by default), asks a silent teammate once, then stops and re-spawns it, and records a unit that still fails as FAIL instead of holding the whole run. **Teammates no longer end a turn with background work still running**, because a completion notice that arrives while a teammate is idle did not wake it (measured 5 of 5, longest stop 818 minutes). The same wait rule now covers `/autopilot` and team work inside a `/split` window. The TeammateIdle/TaskCompleted hooks now tell teammates apart instead of filing them all under `unknown`.

**4.71.0** (2026-10-01) — Makes the plugin behave in projects that are not the Artibot source repo: 83 commits, 217 files +33,784/−3,490 since v4.70.1 (`git rev-list --count v4.70.1..v4.71.0` · `git diff --shortstat v4.70.1 v4.71.0`, tag range including the release commit, re-measured 2026-10-06). **Plugin state no longer lives in the version-specific plugin cache.** Hook state (effort, task budget, user profile, first-run and welcome markers) moves to `~/.claude/artibot/runtime`, with session data under `sessions/<session_id>`, so a plugin update no longer re-shows the welcome banner or resets counters, and one session's statusline no longer shows another session's teammates. The autopilot session store moves to `~/.claude/artibot/runtime/autopilot`; sessions found in older cache folders are copied there (the originals stay). Stop-gate markers are kept per session or per work tree under the git common dir, so an edit in another project no longer fires this repo's gate. **A new SessionStart hook, `project-bootstrap`, writes a managed block into the project's `.git/info/exclude`** (it hides the `.artibot/` files the hooks create; the project's `.gitignore` is untouched) and, only when `~/.claude/rules/artibot/` holds no `.md` file, injects a short digest of the rules; turn either off with `projectBootstrap.gitExclude` or `projectBootstrap.rulesDigest` set to `false`, or with `ARTIBOT_PROJECT_BOOTSTRAP=0`. The automatic activation line for analyze and explain prompts now fires only when the whole prompt fits a closed grammar, so a compound prompt such as "commit this and analyze the function" no longer triggers it (some plain requests that use words outside the grammar's vocabulary stop firing too). `/split` gets a lane-lease refresh script (`scripts/split/lease-tick.mjs`, refreshing at an interval of at most 45 minutes; `/split watch` stays read-only) and the pre-conditions for the task graph behind a switch that stays off, and a named reviewer's stop can now be recorded as a review. The only new config key is `projectBootstrap` (shipped on); no other shipped switch changes. Measured by the lane authors and reviewers and mostly not re-run for this line. Not measured: what a live install does after a restart (whether `project-bootstrap` writes its block on a real host, how old cache sessions are adopted). Details, the per-lane measurements and the list of unverified items are in `plugins/artibot/CHANGELOG.md`.

**4.70.1** (2026-09-30) — Portability patch: 5 commits, 48 files +2,210/−201 since v4.70.0 (`git diff --shortstat ac5dfb4d..76914561`, measured 2026-09-30; the release commit is not in these numbers). **Artibot now works from any project, not only from the Artibot source repo.** Before, the slash-command and skill documents told Claude to run plugin scripts by paths relative to the current directory (`node plugins/artibot/scripts/...`), which failed with `MODULE_NOT_FOUND` anywhere else; each of them now finds the plugin root itself (the working-directory source when it is Artibot, then the path the host provides, then the newest plugin-cache version, then the marketplace copy) and prints `artibot plugin root not found - run /update` when it cannot. A stale `~/.claude/artibot` copy no longer wins over the plugin cache, and cache-only or marketplace-only installs resolve. All 30 hook commands in `hooks/hooks.json` now quote the plugin path (`node "${CLAUDE_PLUGIN_ROOT}/scripts/hooks/x.js"`), so a plugin directory with a space in its name no longer splits the command. `/doctor` Checks 1 and 7 name `<pluginRoot>`, which meant re-freezing their two SHA-256 digests in `tests/commands/doctor-checks-8-9.test.js` (Checks 2-6 unchanged). No new feature and no shipped switch changes. Measured by the commit authors and not re-run for this line: the failures before the fix (30 of 30 hook commands failed under a directory with a space; the documented commands failed outside the source repo with `MODULE_NOT_FOUND`). Not measured: whether the host runs the quoted hook commands on a live install. Details and the list of unverified items are in `plugins/artibot/CHANGELOG.md`.

**4.70.0** (2026-09-30) — 65 commits, 157 files +25,210/−1,685 since v4.69.0 (`git diff --shortstat v4.69.0..598c2328`, measured 2026-09-30; the release commit is not in these numbers). **Four shipped switches turn ON, and each one changes what a user sees after installing; each is undone by one key in `artibot.config.json`.** (1) `autopilot.reportVerifyGate.enforce` (CA-13): an `/autopilot` REPORT with no matching VERIFY evidence no longer completes and pauses back at VERIFY (`report-verify-evidence-missing:<code>`); a saved session the engine never handed a VERIFY to pauses once at REPORT and needs one VERIFY re-run. Off: `false`. (2) `runtime.resume.staleGuard` (CA-08): `/resume --read-order` prints the body of CURRENT artifacts only and a one-line reason for stale, invalid, not-acceptable or broken ones; production had no `.artibot/missions/` on 2026-09-29 (not re-measured), so nothing changes until mission artifacts exist. Off: `false`. (3) `automation.autoActivate.commands` (CA-01): for a short one-sentence prompt whose final predicate asks for `analyze`, `explain`, `blindspot` or `scorecard`, the UserPromptSubmit hook adds `[artibot:auto-activate command=X]`, an instruction to run `/X` without asking first — an instruction to the model, not an executor, and whether the model follows it is unmeasured; whether a command's own `allowed-tools` waives the host permission prompt is unverified, so trigger precision is the safety line. Off: `false`. (4) `routing.canary.actionClasses` `["classify","status"]` with `routing.canary.tier` `"sonnet"` (CA-02): `/model-routing resolve <plugin:name> --task classify|status` prints sonnet instead of opus for 17 of the 30 artibot agents (the 13 review and architecture agents stay opus, as does any `--role review` spawn), and it only takes effect when the leader passes that word as the Agent `model` — no hook enforces it. Off: `routing.canary.actionClasses` = `[]`. **Two measurement discontinuities:** because the seal armed by (1) also clears the previous `verifyResult`, a VERIFY re-run whose driver writes no new result now leaves a `done`+`UNMEASURED` row in `state.recoveryJournal` where a stale PASS left no row and a stale FAIL left a FAIL row, and `adr.question_gate_evaluated` rows written before and after the CA-15 follow-up are not comparable (narrower completion and previous cues, a new required `interpretation_status` key). Every other enforcement switch still ships `false` (`runtime.questionGate.enforce`, `runtime.artifactLifecycle.enabled`, `runtime.checkpoint.saveOnSave`, `autopilot.recovery.transitionFromVerdict`, `split.missionBinding.enabled`). Also in this release: the hooks that `hooks.json` registers directly (24 entries over 21 scripts) now write one `hook.fired` row on their first firing per UTC day, session, slot and hook (off: env `ARTIBOT_HOOK_FIRED_DIRECT=off`), the `post-write-tdd` dispatch budget rises from 2000 to 3000 ms, and `/team`, `/autopilot` and `/split` completion reports gain a per-model usage and cost table from `scripts/ledger/usage-cost-table.mjs` (tokens times catalog prices, not a bill). Not measured: the live effect of any of the four switches.

**4.69.0** (2026-09-29) — Ships 19 `/split` limbs: 57 commits, 87 files +13,288/−679 since v4.68.0 (`git diff --shortstat v4.68.0..e82c7cdd`, measured 2026-09-29; the release commit is not in these numbers). **One security fix that changes what users see.** The four Artibot PreToolUse hooks that guard Bash, Write and Edit (`pre-bash`, `pre-write`, `pre-write-checkpoint`, `pre-write-guard`) printed the legacy `{"decision":"approve"}` for every call their own guards did not block. The host (claude 2.1.284) reads that output as *allow* and skips its permission prompt — measured in a 60-cell nested `claude -p` probe, with a probe hook printing the same line, in all 10 mode/caller groups (`.artibot/guides/v5-design/evidence/ca04-host-ask-probe.md`). The pass path now prints nothing and exits 0, so the user's own permission settings decide again: prompts that were being skipped can reappear (under `dontAsk` as a denial instead), and that is the intent. Not measured yet: the fixed behavior on a live host, and the auto-mode classifier. The same work narrows the write-before-read exemption in `pre-write-guard` from "any path containing `.claude/`" to an allowlist (split worktrees stay exempt; an unread `.claude/settings*.json` now needs a Read first), and the docs that taught `approve` — the `create-hook` scaffold, `CONTRIBUTING.md`, the `hook-feedback-merge` skill — now teach passthrough. **One measurement discontinuity:** the question gate now receives the router classification and one `interpretIntent()` result per prompt, so `adr.question_gate_evaluated` rows written before and after this release are not comparable (`interpretation_present` is the split key); `runtime.questionGate.enforce` still ships `false`, and so does every other enforcement switch (`runtime.artifactLifecycle.enabled`, `runtime.checkpoint.saveOnSave`, `autopilot.recovery.transitionFromVerdict`, `autopilot.reportVerifyGate.enforce`). Also in this release: `claude-sonnet-5-5` receipts are no longer dropped and the sonnet tier id moves to it (`CATALOG_VERSION` 2026-09-29, prices unchanged); `AskUserQuestion` writes a `tool.used` row and the new `scripts/evals/question-rate.mjs` measures question frequency; `session-coverage.mjs` gains exclusion views and skipped-cause columns; `/autopilot` VERIFY and `/team` 4.5 gain a numbered `record-verify` step (effective after install, call rate unmeasured); and the artifact-lifecycle completion gate, autopilot recovery routing and the CA-13 REPORT gate get fixes that sit behind their off switches.

**4.68.0** (2026-09-29) — Ships 34 `/split` limbs: 91 commits, 256 files +15,187/−857 since v4.67.0 (`git diff --shortstat v4.67.0..004bd7d3`, measured 2026-09-29; the docs commit and the release commit that follow it are not in these numbers). **Three enforcement gates land, none of them active by default.** The CA-15 question gate (`runtime.questionGate.enforce`) and the CA-13 autopilot REPORT verify-evidence gate (`autopilot.reportVerifyGate.enforce`, covering both the engine path and the live driver's `recordPhaseResult` path) are kill-switches that ship `false` — with a switch off, CA-15 leaves the middleware output and the files it writes byte-identical and CA-13 only reads its switch — and the CA-04 human-gate decision core (`decideHumanGate` and its helpers) is pure functions with no callers and no `permissions.humanGates` config key. Turning a switch on is a separate owner decision: a 64-session offline census found 0 sessions passing the REPORT gate's evidence rule (no session has an attempt journal yet), so enabling it before journals accumulate would, by inference, refuse today's driver REPORTs. Other deliberate behavior changes: autopilot VERIFY now writes a durable attempt (an unacknowledged VERIFY is re-run once on resume, a second consecutive crash pauses) and recorded phase cost is no longer erased by a later full state save; the `split.md` step-3 snippet drops trailer-done limbs before `resolveDispatch`, so an all-done plan is now `refused("no limbs in plan")` instead of `ready/0`, plan checks are stricter (one task-id normalizer, Windows alias-aware path overlap), `plan-append.mjs` and `next-wave.mjs` add rolling append and next-wave reporting, the batch-landing `waitForGreen` cap doubles from 10 to 20 minutes and the landing lock's stale threshold becomes max(30 min, 3 × worst wait) = 120 min by default, and the limb prompt's trailer probe is now `git log -1 --format='%(trailers:key=Split-Limb,valueonly)'` because the old `git interpret-trailers --parse HEAD` exited 128. Model catalog and pricing: Sonnet `outLimit` 64,000 → 128,000, haiku `thinkingMode` `adaptive` → `extended`, catalog-unknown `claude-*` ids are now unpriced (`unpricedRequestCount`) instead of priced by substring fallback, and `lib/core/pricing-history.js` can re-price a receipt at its own recorded `PRICING_VERSION` (no runtime caller yet). Ledger: `route.selected` receipts gain `requested_model` and `requested_task`, `review.completed` gains `intent_binding`, oversized ledger lines fold in stages (undeclared optional keys dropped first, then the longest prefix of an overflowing array kept, then the old `foldOversized`), `state.updated`, `mission.created` and `mission.candidate_deferred` events carry deterministic `idempotency_key`s, and `routing-honor` judges named-teammate spawns by their bound `subagent_type`. Known and unfixed: the REPORT gate does not judge code that writes `state.phase` directly, and it cannot stop a driver that ignores the PAUSED that `recordPhaseResult` returns.

**4.67.0** (2026-09-28) — Ships `/split` Wave 18 (8 limbs) and Waves 19–23 (25 limbs, run `split-wave19-20260923` batches 1–20): 99 commits, 313 files +26,559/−1,439 since v4.66.0. **Headline: models are now chosen per role and task.** The shipped default is opus for all 30 agents (`agents.modelPolicy.fable.enabled=false`, `phaseRoles` build/review = `opus`; the fable tier, its 10-agent allowlist and `FABLE_DENYLIST` stay in place but dormant, and the opus tier id is `claude-opus-5-5` with `claude-opus-5` kept as a legacy id). The new **`/model-routing`** command (commands 79 → 80) lets the user set a tier (`haiku|sonnet|opus`) per agent (`set agent <plugin:name>`), per task class (`set task <class>`, the 8 `ACTION_CLASSES`), per phase (`set phase build|review`) or per plugin, stored in `~/.claude/artibot/model-routing.json` so it survives upgrades; run with no arguments it opens a step-by-step selection menu and applies all answers at once through `apply` (`show` must now be given explicitly); precedence is agent > task > phase > plugin > shipped, with the fable gate and denylist applied last. It takes effect only when the leader passes `resolve` output as the Agent call's model parameter (`/team`, `/ultraplan` and `/autopilot` now say so) — there is no enforcing hook — and `validate --live` judges from the ledger whether spawns actually ran on that model (first live read: 1 of 190 joined spawns measurable, honored 1/1; expected tiers use each agent's default task class, not the class a spawn was resolved with). **Prices follow the official table**: Opus 5.5 $4/$20 (cache read $0.20, cache write 5m $5 / 1h $8), Sonnet 5 $2/$10 ($0.20, $2.50/$4), `PRICING_VERSION` and `CATALOG_VERSION` 2026-09-28, legacy `claude-opus-5` priced per id at Opus 5 rates, opus `thinkingMode` always-on. Every cost factor moves (haiku 0.2 → 0.25, sonnet 0.6 → 0.5, fable 2.6 → 3.25); routing is unchanged under the shipped config in 12/12 measured cases, but with fable revived the architecture/review recommendation now goes to opus — re-calibrating the fable anchor is an owner backlog item. Other deliberate behavior changes: the guard `git-branch-delete` rule is now a shared linear scanner with the same accepted language (0 mismatches over 11,190,083 reviewer inputs), closing the quadratic case 4.66.0 listed as unfixed (15,018 ms → 3–8 ms on a 122,880-byte many-start line); `withFileLock` is genuinely exclusive and fail-closed (`wx` create, `ELOCKTIMEOUT` after 2 s without running the callback, `ELOCKREENTRANT`, own-token release — before the fix 30/30 contended runs lost updates), and `subagent-handler` keeps its ledger writes when the team-state lock is not taken; `review.completed` and `review.claim_audit` refuse or truncate-and-mark instead of letting the ledger fold silently drop declared keys; a new ledger event `adr.question_gate_evaluated` is written per prompt (allowlist 40 → 41); goal-queue ids end in 16 hex characters; an E-nnn evidence registry fed by `verify.completed` backs `outcome.md` `evidence_refs`; the Rationalizations headings in 133 files under `skills/` gain a one-line guidance note. The three `V5-BACKLOG` §4-b keys remain `false` and `routing.canary.actionClasses` stays empty. Known and unfixed: no `usage.receipt` has been written since 2026-09-23T00:05:34Z (likely the installed 4.65.0 catalog lacking the new opus id — re-measure after installing this release), and the routing-honor judgement rate is about 0.5% until ledger writers record `plugin:name` agent types.

**4.66.0** (2026-09-22) — Ships `/split` Wave 16 (8 limbs) and Wave 17 (10 limbs closed = 9 landed + one code-zero verdict) together: 62 commits, 66 files +9,097/−218 since v4.65.0. **Two deliberate behavior changes**, both narrowing rather than widening. (1) `scripts/ledger/record-verify.mjs` and the human-resolved recorder now fall back to `CLAUDE_CODE_SESSION_ID` when `CLAUDE_SESSION_ID` is empty — the host supplies the former, so the old wording recorded nothing even when followed exactly (`recorded:false, reason "no session_id"`); `commands/verify.md` promotes the call from a Pipeline Behavior bullet to a numbered **Step 5** that takes `--cwd`. Live `self_report > 0` still needs this release plus a plugin update plus a host restart. (2) Guard grades more `rm` targets as dangerous across two limbs: `guard-l2-residual` promotes brace-form `${HOME}` (5 shapes) and `~name` / `~+` to `danger` (39 grades up, 0 down over 651 strings, no new rules), and `guard-rm-flag-redos` covers the remaining tilde set. Net against the pre-limb baseline over a 25,483-string corpus: **716 up, 0 down**. Against the immediately preceding state, four shapes (`~+`, `~-`, `~1`, `~1abc`) move `danger` → `caution` on purpose, aligning them with `.` and `$PWD`. Everything else stays OFF or opt-in: the three `V5-BACKLOG` §4-b keys remain `false` and `routing.canary.actionClasses` stays empty; the artifact-lifecycle gate **tightens** to `resolveArtifactGate` (global `enabled` AND a per-project `.artibot/artifact-lifecycle.optin` marker, fail-closed, resolved in exactly one place), so flipping the global switch no longer writes into every project; `/resume --read-order`, the autopilot fast objective metadata (instruction-level `limits.applyObjective`, not a config key) and the `/scorecard` hold/residency fold are opt-in with default transitions deferred by owner decision. New observation surfaces, all read-only or test-only: `scripts/ledger/verify-call-rate.mjs` (two carrier denominators, live `null` because numerator and denominator are both 0), `session.ended` `no-receipts:<no-entries|all-synthetic|all-unresolved|no-usage>` cause suffixes, a writer-idempotency inventory firewall (brief inventory 10 corrected to 6 keyed modules against 53 scanner-visible appenders), and a real-`StateStore` read-path pin for split state. Also: `lib/core/file.js#atomicCreateTextSync`, an exclusive-create primitive (190 double-writes in 200 contended rounds today vs 0 with the primitive) — the `artifact-lifecycle` caller has **not** adopted it yet, so that TOCTOU is still open. Security fix: the quadratic `rm` flag lookahead is gone. A language-preserving token swap (`-[a-z]*[r][a-z]*` → `-[a-qs-z]*r[a-z]*`) across 8 rules (4 in L2, 4 in L1) takes `classifyRisk` from 1,986.56ms to 0.83ms on a 20,000-`r` run, and from 15,865ms to 3.0ms on a 40,962-byte one, with 0 mismatches across 2,396,736 enumerated cases. This matters because a timed-out PreToolUse hook does not block the tool call. Known and unfixed: the `git-branch-delete` rules carry the same quadratic shape (120.4ms at a 10,000-character run) — the `-D` case asymmetry needs a different swap, so it is a follow-up limb. Roadmap progress §1: 47% → 48%.

**4.65.0** (2026-09-21) — Ships `/split` Wave 13 (6 limbs), Wave 14 (8 limbs) and Wave 15 (7 limbs) together: 84 commits, 101 files +20,530/−264 since v4.64.0. **Behavior change 0 is the intent** — every feature gate this release adds or touches ships OFF by default (`runtime.artifactLifecycle.enabled` false, `runtime.checkpoint.saveOnSave` false, `autopilot.recovery.transitionFromVerdict` false, `routing.canary.actionClasses` empty), and no Shadow-entry flip is part of this release. New machinery, all inert or read-only until a later deliberate flip: the `/save` checkpoint pass (`lib/checkpoint/save-checkpoint.js`, 6 documented steps, per-mission isolation with an `errored` status, a `derived-from: state@<n>` HANDOFF field) behind the `saveOnSave` canary; a record-only Mission Controller (`lib/mission/controller.js`); the replan ladder derived from the recovery journal (`repair` → `replan` → `propose_ultraplan` → `pause`) while the transition gate stays false; the GA-02 four-tier canary **decision** gate, which records `canary:<tier>` reasons without applying a tier; and a `decisions` store-option allowlist that counts and refuses unknown positional keys instead of throwing. New read-only instruments and CLIs: `scripts/ledger/topology-agreement.mjs` with `/doctor` Check 7, `scripts/ledger/route-compare.mjs` (router recommendation vs served model), `scripts/ledger/resume-report.mjs` (`/resume --contract`), `/scorecard --compare`, the Snapshot Scorecard render in `/save`, the Replay label producer (`EXACT` is structurally 0 — one Action is one execution), the `activation.hint-followed` axis, and a seeded-defect corpus of 30 cases with an offline runner (reviewer catch-rate is unmeasured). Test-hygiene fixes: autopilot tests write to a sandboxed store directory (env seam + firewall) and the temp state directory is cleaned in `afterAll`. Documentation: 24 of 66 constitution checkpoints are restated as `### Self-check` (42 decision-form checkpoints remain, none deleted).

**4.64.0** (2026-09-17) — Ships `/split` Wave 12 (8 limbs): 29 commits, 92 files +8,012/−323 since v4.63.0. Behavior changes: the `hook.fired` ledger row now exists — one row per dispatch across 6 dispatchers, all slots ON by default (narrow with `ledger.hookFired.slots`); `intent.detected` carries a `command` field, so every slash command writes one row; a new `activation-observed` decisions type is written on every UserPromptSubmit (slash axis only); the verdict adapter folds `warn` → `PASS` (observability only — `classify()` results are unchanged); `autopilot.recovery.transitionFromVerdict` ships **false**, so recovery-driven phase transitions stay off until Wave 13 lands the replan counter; the config schema now declares all 21 `team` keys (still non-strict — it catches type typos, not unknown keys). Also: `route.selected` receipts record `canonicalModel` for name/fifo-matched spawns, report-generator emits a `## Recovery Journal` section, autopilot session-store pruning lands as `scripts/dev/prune-autopilot-store.mjs` (dry-run by default), and `isTeamEnabled` becomes the single owner of team-enable semantics.

**4.63.0** (2026-09-17) — Ships `/split` Wave 10 (13 limbs) and Wave 11 (9 limbs) together: 87 commits, 184 files +27,597/−1,253 since v4.62.0. Behavior changes: `usage.receipt.cost.total` is now priced by default (`priceReceipts: true`); autopilot budgets are enforced in **tokens** with a new `budget-exceeded` pause reason and fail-closed defaults for non-numeric `--budget`; autopilot `--worktree` REPORT/abort cleanup no longer deletes unintegrated result branches (clears the 4.62.0 F01 warning); autopilot session schema 2 → 3 with durable phase transitions; `split.recommendMinSubtasks` `null` → `7`; model-catalog `sonnet` id `claude-sonnet-4-6` → `claude-sonnet-5`; `--no-team` now returns a solo execution instruction. New observation surfaces: Stop-hook deterministic-layer producer + `verify-rate` `measured` bucket, `session-coverage` fold and CLI, SessionEnd `outcome.md` emitter with a gate census CLI, `tool.used` writer on PostToolUse Skill, `plan.md` emitter, and the read-only `nl-activation-report` instrument. Security fixes: HG-09 ReDoS quadratic → linear, `rm-rf-root` wrapper/terminator misses and `sql-delete-no-where` single-line false positives closed. Packaging fix: the installed plugin now ships `schemas/`, which had silently rejected every ledger event as `unregistered-event`.

**4.62.0** (2026-09-14) — Ships `/split` Wave 9 as-is (8 limbs, base a81ee154 → 3ba981eb, 44 files +8,800/−112; zero new feature code, one lockstep commit): command-position anchoring for the PreToolUse guards (`lib/core/command-segments.js` — mention-only `echo "rm -rf /"` no longer fires L1/L2, 0/39 across 8 wrappers, zero executable true-positive loss), Stop-hook `dev-verify-gate` writing the `verify.completed` denominator row, SessionEnd writing `session.ended` (allowlist 39 entries), review.md serializer wired to SubagentStop (inert while `runtime.artifactLifecycle.enabled=false`), split dispatch pre-excluding landed limbs, RouteBench B4 fed with `agentType`, Avoided-Switch fold (first live value: 12 of 102 `route.selected` rows, 11.8%), and report-only DR02 resume/reconcile. Measurement note: live `verify.completed`/`session.ended` were 0 before this release because the Wave 9 code had not shipped, not because of a stale plugin cache. Known open defect (audit F01): autopilot `--worktree` REPORT cleanup deletes the result branch without checking integration — merge or back up the branch before REPORT until Wave 10 lands the fix.

**4.61.0** (2026-09-14) — `/split` Waves 7+8, 12 limbs (Wave 7 base f75e849f → 0c08d8b3, 4 limbs, 26 files +2,754/−188; Wave 8 base a40b8448 → ee86a639, 8 limbs, 74 files +14,989/−277): ReDoS residual closed — L1 `rm` rules bounded to a 512-char window and `wget`/`curl` pipe rules to 192, plus a static regex scanner gate (0 unbounded runs across 65 rules) after a measured 122,880B curl-pipe run took 13.3s against the 5s PreToolUse budget; frontmatter empty quoted values (`description: ""`) now fold to `''` for all three consumers, with a 9-cell RED gate; `spawns.ndjson` moves next to `ledger.jsonl` under `<git-common-dir>/artibot/` per ADR-011 §5-3, so linked worktrees share one store; checkpoint store + immutability firewall (`lib/checkpoint/`); plugin manifest `agents` 28 → 30 with a manifest↔`agents/*.md` parity gate; one pricing table in `lib/core/model-catalog.js` now feeds usage receipts and cache-ROI, pinned by a parity test; context pressure/receipt assembly returns null without a host `context_window.max_tokens` instead of falling back to the catalog; a PreToolUse `Write|Edit` hook that can write `missions/<id>/intent.md`, shipped inert — `runtime.artifactLifecycle.enabled` defaults to `false`, so the ledger and store records are written and zero artifact files are created until the Shadow-stage release flips it; offline route-scoring runner `scripts/bench/routebench.mjs` with B0–B6 baselines; verdict writer wired to SubagentStop, claim-audit and verify writers landed with zero runtime callers; `recordHumanResolved` plus a CLI that recomputes `question_id` on the asked path. Measurement notes: context receipts fill 6 of 10 required keys at PostCompact, so live publication is structurally 0; review/verify ledger rows are 0 because the runtime callers are not deployed yet.

**4.60.0** (2026-09-11) — `/split` Waves 5+6, 8 limbs (batch dcd4ce5a → 663411a2): L1 command normalization keeps newlines (safe multi-line scripts no longer blocked); `dd … of=/dev/` blocked at L1 too; fork bomb actually blocked for the first time (the old regex had an empty capture group); `git checkout -- .` / `git restore -- .` and lease+blind force-push combos closed at L1; L2 `dd`/`curl`/`wget`/`git push` rules bounded to a 192-char window (ReDoS: 40KB 850ms → 15ms) with a documented blind spot; `/doctor` Check 8 resolves the project name instead of folding to `artibot`; release.yml prose sync moved after the test count with a single 9-path `SYNC_PATHS` list (fixes #117/#118 badge landings); ADR-011 moves the event ledger to `<git-common-dir>/artibot/ledger.jsonl` (migration is a separate step); frontmatter duplicate-key gate + block-scalar parser fix; `split.maxWindows` 4 → 8; `handoff-store` unique tmp names (same-ms collision) + EPERM retry.

**4.59.0** (2026-09-11) — Risk classifier, both layers (L1 `blocked-patterns.js` · L2 `autopilot/safety.js`), four owner-decided rule changes: `git push --force-with-lease` / `--force-if-includes` drops from danger to caution (plain `--force` / `-f` stay danger); bare `TRUNCATE` only fires on SQL statement form (grep/echo/git-log mentions no longer match); new `dd … of=/dev/…` danger rule; `git branch -d` is no longer read as `-D` (the `/i` flag was the bug) while `-D`, `-fd`/`-df`, `--delete --force`, and flags after the branch name are now blocked at both layers (previously `-q -D`, `-Dv`, `--delete --force`, `-fd` slipped through L1). Parity matrix 21→27 rows. Note: L1 still folds newlines before matching, so a multi-line script whose later line carries `-f` remains blocked at L1 (pinned as owner-decision; root fix deferred).

**4.58.0** (2026-09-10) — `split-b87130`, 3 waves · 10 limbs: UPS sender guard now blocks peer/agent message envelopes (no more routing injection on teammate reports); ledger dedupe key gains `ts` (Windows pid reuse no longer drops events); `land.mjs` lints the limb worktree and `landBatch` leases every side-branch push; `/doctor` Check 8 resolves one project root; installers skip the agents/commands flat copy when a native plugin cache is present; PermissionRequest auto-approve withholds destructive/unjudgeable Bash commands; session-start update check is opt-out (`ARTIBOT_UPDATE_CHECK=0` / `updateCheck.enabled`); README/schema/spec drift fixes and `/team` frontmatter repair.

**4.57.0** (2026-09-09) — 4th landing batch (`split-5f9fe3`): removed the guardrail
false-denial banner that mislabelled orchestration tools as denied, fixed the `/doctor`
Check 8-② multi-record misjudgement on shared `state_version` values, added a sender
guard so `UserPromptSubmit` no longer compiles host notifications into prompts, and
synced 15 drifted public counts. See [CHANGELOG](./plugins/artibot/CHANGELOG.md) for
full history.

[📖 Full release history — CHANGELOG](./plugins/artibot/CHANGELOG.md)

## License

Business Source License 1.1 — see [LICENSE](LICENSE) for the full text. Free for
non-production use and for production use that is not a Commercial Competing
Product (a paid/commercial product substantially similar to Artibot). Converts
to Apache License 2.0 on 2030-02-20 (or the fourth anniversary of a given
version's first public release, whichever comes first). Both `plugins/artibot/`
and `plugins/artibot-cowork/` ship under the same license.
