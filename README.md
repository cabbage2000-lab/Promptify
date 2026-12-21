# Promptify

[简体中文](README.zh-CN.md)

Promptify is a skill for Codex and Claude Code. Describe a problem in your own words. Ask the assistant to reflect what it understood, rewrite the request as a ready-to-use prompt, or draft a brief with scope and checks.

Try either of these on the same problem.

```text
$promptify restate: I filtered our orders page. Why does the export still include everything?
$promptify polish: I filtered our orders page but the export still includes everything. Make it respect my filters.
```

In Claude Code, replace `$promptify` with `/promptify`. Both hosts use the same rules. You can use each mode on its own.

## How project context helps

Restate and polish start with the conversation. If a detail about the current project would clarify the request, Promptify can make a narrow read-only check of the relevant code, tests or documentation. It distinguishes your report from what it can verify and what you still need to decide.

Suppose the list passes `salesZone` to its query, the Excel export omits it and the project leaves page scope open. A reflection might read like this.

> You want the exported orders to match the sales region selected on the list. The list passes the `salesZone` filter and the export request leaves it out. That could explain what you're seeing.
>
> Should the export include just the current page or all matching orders across pages?

“All pages” settles scope. Promptify updates the reflection and waits for “Confirm and run” before starting work. You can also ask it to polish the request once you confirm the reflection and give you just the best version.

> Fix order exports so they use the list's `salesZone` filter across all pages. With matching orders on two pages and one order from another region, check that the IDs in the Excel file match the full set of matching orders.

Say “don't read the project” or “wording only” to skip discovery. Self-contained writing requests also skip it. If the task is “read `notes.md` and summarize it,” opening the file is part of the task and waits for execution consent. Checking context never starts the app, runs tests or edits files.

## Draft a task brief

Try `$promptify Fix duplicate records when I double-click Save` in Codex or `/promptify Fix duplicate records when I double-click Save` in Claude Code.

```text
Goal:
One double-click creates one record. Preserve normal single-click behavior.

Mode:
Show the brief and wait for confirmation.

Context:
Check the Save handler, request processing and existing tests.

Requirements:
Limit changes to the cause of duplicate submissions. Reuse existing checks.
Report actual results and any unverified paths.

Acceptance:
- Reproduce the duplicate. Repeat the same double-click after the fix and
  verify that exactly one new record was stored.
- A single click still adds one record. A disabled button alone cannot
  establish how many records were written.
```

**Should I proceed with this brief?**

## When to use it

Use Promptify when a short request involves a complex project, when scope is easy to misunderstand, or when you want to agree on verification up front. Simple edits with clear instructions can go directly to your assistant.

A compact brief has Goal, Mode, Context and Requirements. Goal preserves your reason when supplied. Small tasks can use one line per section with a check in Requirements. Material assumptions appear separately. Complex, multi-criterion, long-running and high-risk briefs include Acceptance. High-risk actions also have a Safety Gate. Each check connects an expected outcome to a way to observe it. Actual results come after execution.

Promptify starts with your verification method and reuses relevant checks from project docs, tests or CI when reads are allowed. If no command is known, the brief describes a reproducible action and the expected result. When project reads are off limits, the executor locates the checks later.

During execution, check that the relevant cases actually ran. A suite containing only `test.todo(...)` can exit successfully with zero passing tests. Report the gap and, within scope, add an assertion that catches the bug or observe the real outcome.

## Behavior

| Codex | Claude Code | Deliverable and stopping point |
|---|---|---|
| `$promptify restate <request>` | `/promptify restate <request>` | Reflect intent in context, accept corrections and wait for explicit consent |
| `$promptify polish <source>` | `/promptify polish <source>` | Default to three rewrites. Specify a count or focus if needed |
| `$promptify <task>` | `/promptify <task>` | Inspect relevant context read-only, show the brief and wait for consent |
| `$promptify brainstorm <idea>` | `/promptify brainstorm <idea>` | Align on intent, then seek design approval at the appropriate scale |
| `$promptify prd-only <idea>` | `/promptify prd-only <idea>` | PRD only, no external publication |
| `$promptify goal <task>` | `/promptify goal <task>` | One draft goal prompt |
| `$promptify handoff` | `/promptify handoff` | Verify progress for another session or host |
| `$promptify evolve <target>` | `/promptify evolve <target>` | Agree on scoring, budget and files before iterating |

Output follows the language of the request and preserves commands, paths and identifiers. Both forms load the same `SKILL.md`. The colon after a mode is optional.

Use the `prompt-only` output option to get just the brief. It uses your request and conversation by default. Use your host for ordinary reviews and plans. Legacy `review-only` and `plan-only` requests still return findings or a staged plan and stop without edits.

## Installation

Clone Promptify to a stable location such as `~/promptify`.

```bash
git clone https://github.com/cabbage2000-lab/Promptify.git ~/promptify
```

Choose one scope per tool. Check for an existing Promptify skill first to avoid duplicates. Link the entire `skills/promptify/` directory to keep `SKILL.md` and `shared/` together.

### Codex

Follow the [Codex skills guide](https://developers.openai.com/codex/skills/) for local discovery. To use the skill across projects, run the following commands.

```bash
mkdir -p ~/.agents/skills
ln -s ~/promptify/skills/promptify ~/.agents/skills/promptify
```

For one project, run these commands from its root.

```bash
mkdir -p .agents/skills
ln -s ~/promptify/skills/promptify .agents/skills/promptify
```

In Codex CLI, look for `promptify` in `/skills` or type `$` to select it. Restart Codex if the skill is missing.

For a read-only check from a project directory, quote the prompt so your shell preserves `$promptify`.

```bash
codex exec --ephemeral --sandbox read-only --json '$promptify prompt-only: Fix duplicate saves. Do not read the project.'
```

### Claude Code

For personal use across projects, run these commands.

```bash
mkdir -p ~/.claude/skills
ln -s ~/promptify/skills/promptify ~/.claude/skills/promptify
```

For one project, run these commands from its root.

```bash
mkdir -p .claude/skills
ln -s ~/promptify/skills/promptify .claude/skills/promptify
```

## Usage

Enter `$promptify` in Codex or `/promptify` in Claude Code in your project's chat. The examples below work with either prefix. You can also ask for Promptify by name in a natural-language request.

```text
$promptify Fix the login failure message
$promptify restate: I want to summarize next week’s inventory alerts
promptify: polish, just the best version. Fix order exports that ignore the list filters
promptify: turn the current discussion into a PRD
promptify: brainstorm how to assign reviews. The idea is still fuzzy
/promptify goal: Draft a goal prompt to document Promptify installation and verify both installation paths
```

The default flow shows a compact brief before asking whether to execute. PRD, goal and handoff requests end with their requested output. Brainstorm mode clarifies the idea through conversation and offers follow-up outputs once the design is agreed.

## Examples

### Restate a request

`/promptify restate: I want to understand why sales fell this week. First I want to see which products fell the most.`

> You want to understand this week's sales decline. Your immediate question is which products saw the biggest drops.
>
> Reply “Confirm and run” to start, or tell me what to change.

Reply “Make that last week” to get a revised reflection and another chance to run it. “Confirm and run” starts the corrected task directly, skipping polish and the task brief. A simple “yes” only confirms understanding. High-risk changes still require an impact analysis and separate approval.

Use `/promptify restate what you think I want` to check an earlier request. Add “restate only” to skip the offer. To get three options after confirmation, ask “Restate my request first, then polish it once I confirm.”

### Prompt Polish

```text
$promptify polish: Help me figure out why sales dropped this week.
```

1. **Default recommendation**　Compare this week's sales with a comparable period. Use the available data to locate where most of the decline occurred and distinguish supported explanations from hypotheses.
2. Analyze this week's sales decline. If the data allows, break down the change by product or channel, identify where losses were concentrated, and check possible explanations against the evidence.
3. Analyze why sales fell this week. If the data shows when the decline began, compare the timing with other observed changes and explain which possible causes the evidence supports.

Reply with 1, 2, or 3 to run that version, or “polish only” to finish.

You can also ask “Polish this prompt” in natural language and describe the task in your own words. Each option is ready to copy and can add relevant methods or checks within your original scope. You can ask for wording changes only.

Include “show rewrites only” to skip the execution offer. Try `$promptify polish, just the best version: Fix duplicate saves on double-click. Emphasize verification.` This returns a single copyable prompt without a numbered menu. Revising or cancelling the request expires the old numbers. For a high-risk task, Promptify assesses the impact after you select a version and asks for explicit confirmation before making changes.

### Feature

`/promptify prompt-only Add CSV export for filtered results, excluding rows the user cannot access`

```text
Goal:
Export only rows that match the filter and are visible to the current user.

Mode:
Once authorized, implement CSV export and verify the results.

Context:
At execution, inspect the list query, access checks and existing exports.

Requirements:
Reuse the list's filtering and access rules. Preserve the current display.
Report test inputs, observed output and any unverified boundaries.

Acceptance:
- With A and B visible, filter to A. Only A appears in the CSV data rows.
- Add C, a matching row the user cannot access. The export still contains only A.
```

Here `prompt-only` ends the drafting turn. The copied brief carries the future task, limits and pending permissions without asking the recipient to draft it again.

### Prototype (UI)

`/promptify Sketch a few layouts for the settings page`

Identify the visual decision, then use existing components and design conventions. After confirmation, open each variant with consistent sample data and check the target viewports, focus and key interactions. Report access instructions and tradeoffs. Isolate prototypes from real writes and persistence.

### Data analysis

`/promptify Analyze last week's retention`

State assumptions about the time window, unit of analysis and retention definition. Check deduplication, join cardinality and time coverage. Include reproducible steps or queries, sample sizes and limitations. Keep sensitive data within the authorized scope.

### Evolve

`$promptify evolve: Optimize this classification prompt to 90% accuracy`

Agree on a scoring command or fixed rubric, cost, budget and files before starting. The default limit is three candidate generations. If the untouched original scores 92% at gen 0, report success without generating a candidate.

Use `maximize` for accuracy. For a P95 latency limit of 100 ms use `minimize` with raw milliseconds. At 250 ms keep working. At 100 ms the target is met. Check the unit, direction, samples and remaining budget on resume. Reserve any independent validation set for a final check and keep correctness constraints in force.

- **Codex** generates and evaluates candidates in sequence in the current conversation. Only copies and evidence under `evolve-runs/run_<id>/` are written. No agent definitions or tool configuration are needed.
- **Claude Code** sets up two read-only candidate authors under `.claude/agents/` in the target project. A script under `.claude/workflows/` coordinates the run when Workflow is available. Otherwise the main session runs the steps in order. The scoring rules and run layout are the same.

Stop on reaching the target, spending the budget or seeing two generations without improvement over the best score. Resume an interrupted run from a validated checkpoint. Report verified scores, the best generation, its diff and resume instructions. Replacing the original requires separate consent.

### Refactor

`/promptify Refactor order status calculation and preserve behavior`

Compare states, return values and side effects before and after the change with the same normal and boundary inputs. Identify unverified paths.

### PRD

Input:

```text
promptify prd-only: Team maintainers can override the default template for their team. Fall back to the default otherwise. Limit this to team overrides. Storage and deployment are undecided.
```

Example output:

```text
Problem Statement:
Team maintainers want to customize their team's brief template while keeping the default available.

Solution:
Use the team's template when configured. Otherwise use the default.

User Stories:
As a team maintainer, I can replace my team's template without changing the templates other teams use.

Implementation Decisions:
Team scope and fallback behavior are settled. The technical approach is open.

Testing Decisions:
Configure template A for the first team only. With the same input, verify that the first team uses A and the second uses the default.

Non-Goals:
Individual and project overrides are outside this request.

Notes:
Storage and deployment remain open decisions.
```

### High-Risk Task

`/promptify Delete the obsolete permissions table and migration scripts`

```text
Goal:
Assess and remove obsolete artifacts while preserving effective permissions.

Mode:
Show the brief. Enter analysis-first after confirmation.

Context:
Inspect migration history, callers, deployment order and backup availability.

Requirements:
Limit removal to the agreed objects. Document dependencies, impact, checks
and recovery steps.

Acceptance:
- Check active permission paths for dependencies on the old table and scripts.
- Compare access decisions in an isolated environment before and after the
  change. Record the recovery rehearsal and any unverified paths.

Safety Gate:
Consent to analyze leaves deletion pending. Explain the objects, risks and
recovery options, then wait for explicit deletion approval.
```

### Goal Prompt

`/promptify goal: Draft a goal prompt to fix duplicate saves and preserve single clicks`

```text
/goal Fix duplicate saves so a single click and a double-click each create one record.

Scope:
- Locate the Save handler and tests. Limit changes to this logic and regression cases.

Constraints:
- Preserve single clicks and unrelated work. Choose reversible implementation
  details within scope. Continue while a useful new experiment remains.
- Never weaken assertions or skip failed checks to claim success.

Done when:
1. Reproduce the duplicate, then repeat the same input after the fix.
   A double-click now creates one record.
2. A single click still creates one record. For each case, report the check
   and observed record count on the final version, changes and residual risks.

Stop if:
- A decision, change to acceptance, wider scope or risky operation requires
  authorization. Explain impact and wait for explicit approval.
- An external resource is missing or no feasible path remains. Report
  evidence, unfinished tasks and what would unblock them.
```

Multi-stage goals retain dependencies, intermediate checks and final integration criteria. Submit the draft separately. The `/goal` prefix and English labels are output conventions. Promptify does not activate or manage a host Goal, persist execution state or measure budgets. Explicit limits carry over with a stop condition. “Until tests pass” alone does not request a draft.

### Handoff

`/promptify handoff`

Reference files by location. Omit incidental source contents, credentials and personal data. Carry pending and revoked permissions forward. Suggest only steps that remain authorized.

In this example the Save handler changed after the single-click test passed.

```text
Continue the duplicate-save fix. Single and double clicks should each create one record.

Context to read first:
- Run git status and git diff to verify the handler and test changes.

Progress so far (do not redo):
- The single-click test passed before the verified change to the Save handler.

Where it stopped:
- A double-click still creates two records. The earlier single-click result
  only covers the previous version. The new handler needs a fresh check.

Next:
- Trace both requests. After the fix, recheck how many records are stored
  for both a single click and a double-click.

Constraints:
- Limit changes to the affected logic and regression tests. Preserve
  single-click behavior and unrelated work. Continue after failures if a
  useful in-scope experiment remains.

Done when:
1. Both checks create exactly one record and the original constraints hold.
2. Report changes, actual verification results and risks.

Stop if:
- Acceptance, scope or high-risk work needs a new decision. Explain impact
  and wait for approval.
- A necessary input is missing or no feasible path remains. Report attempts,
  evidence and unfinished work.
```

### Brainstorm

Input:

```text
promptify: brainstorm how to assign reviews. The idea is still fuzzy
```

The skill asks one focused question at a time (purpose, audience, constraints, success criteria) and reflects its understanding back, separating what you said from its own assumptions. After classifying the scale tier, the output looks like:

```text
Scale tier: bounded (the review flow already exists in this repository).

Understanding check:
What you said: several people grab the same PR review at once, causing duplicated effort.
My assumption: the goal is in-repo queueing and assignment, not an external tool.

Design:
Option A: add a claim lock to the existing review queue; smallest change (recommended, YAGNI).
Option B: add a round-robin assignment service; fairer but introduces a new component.
Files touched: src/review/queue.ts, tests/review/queue.test.ts.
Tests: claim conflicts, release, timeout reclaim.

Design gate: once you approve this design, it can become a brief for execution, or be turned into a plan / PRD.
```

If the work needs a new service, pause and compare architectural options. If the user narrows the scope to a local change in an existing flow, reuse settled answers and propose a bounded design. The revised design still needs approval. Implementation requires a separate request.

## Supported Task Types

| Task | Template |
|---|---|
| General task | `skills/promptify/shared/templates/task.md` |
| Bugfix / debug | `skills/promptify/shared/templates/bugfix.md` |
| Feature | `skills/promptify/shared/templates/feature.md` |
| Prototype (UI) | `skills/promptify/shared/templates/prototype.md` |
| Data analysis | `skills/promptify/shared/templates/data-analysis.md` |
| Evolve (iterative optimization) | `skills/promptify/shared/templates/evolve.md` |
| Refactor | `skills/promptify/shared/templates/refactor.md` |
| Test | `skills/promptify/shared/templates/test.md` |
| Docs | `skills/promptify/shared/templates/docs.md` |
| PRD | `skills/promptify/shared/templates/prd.md` |
| Goal prompt | `skills/promptify/shared/templates/goal.md` |
| Handoff (session continuation) | `skills/promptify/shared/templates/handoff.md` |
| Brainstorm (idea to agreed design) | `skills/promptify/shared/templates/brainstorm.md` |

## Safety rules

[Safety rules](skills/promptify/shared/safety.md) consider the actual operation. A payment review stays read-only. Changing payment logic, reading credentials, overwriting uncommitted work, sending sensitive data or deploying requires an impact assessment and explicit authorization. The host and environment control access. Prompt instructions cannot guarantee enforcement.

## Project boundaries and verification

Install just the Markdown in `skills/promptify/` with its `shared/` directory intact. Local Codex is the sole test host for installation, behavior and release verification. Promptify has no npm CLI, installer, host adapter, web UI, runtime service, database, cloud sync, telemetry or MCP indexer.

Maintainers run `node --test tests/*.test.mjs` and `git diff --check HEAD` at the repository root. Node.js is only used for repository checks. Every PR runs `Promptify checks`. Verify routing, tool calls and actual outcomes separately using the [test plan](skills/promptify/shared/test-plan.md).

For an optional multi-turn check, run `node tests/local-codex.mjs acknowledge confirm correct` with local Codex. It uses model quota and synthetic files. Review the replies and tool calls alongside the [sample report in Chinese](docs/behavior-regression-report.md).

See the [glossary](skills/promptify/shared/glossary.md), [template guide](skills/promptify/shared/template-authoring.md), [architecture decisions](docs/adr/) and [out-of-scope directions](docs/out-of-scope/). Releases follow SemVer in [CHANGELOG.md](CHANGELOG.md).
