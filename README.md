# Promptify

[简体中文](README.zh-CN.md)

Promptify is a Claude Code skill that turns brief developer intent into a structured, context-aware task brief, then lets the user decide whether to enter execution.

## Why It Exists

When a short intent such as "fix the login failure message" is handed directly to an agent, common failures include unclear scope, incorrect context, missing test expectations, or high-risk edits starting too early. Promptify generates a compact brief before execution, making the goal, mode, context, requirements, and safety gate explicit.

Promptify is not an auto-executor or installer. Its core value is giving the user and agent the same task contract before work begins.

## What It Is

- A Claude Code skill package: `skills/promptify/SKILL.md`.
- A set of shared Markdown rules and templates: `skills/promptify/shared/`.
- A polish mode for turning existing prompts into three concise natural-language alternatives with one default recommendation.
- Coverage for common development tasks: bugfix, feature, prototyping, data analysis, evolve (iterative optimization), refactor, test, review, docs, planning, PRD, handoff (session continuation), brainstorm (turning a vague idea into an agreed design), and long-running goal prompts.

## When To Use Promptify

Promptify is most useful when the task intent is short but the project context is complex. It is especially useful for work involving permissions, authentication, security, migrations, deletion, production risk, or other high-risk changes, and for tasks that need explicit modes such as `review-only`, `plan-only`, or `prd-only`.

It also fits teams that want a consistent agent intake format, or users who want a confirmable task contract before Claude Code executes. Promptify turns a short intent into a brief with a goal, mode, context, requirements, and any needed safety gate so the user and agent align before editing.

Promptify is less useful for tiny mechanical edits, tasks where the user has already written a complete implementation plan, situations where Claude Code should immediately enter a debugging loop, or requests that need new tool or platform capabilities.

Promptify relates to Claude Code as a front-door navigator relates to an execution engine: Promptify reduces misunderstanding, controls scope, and improves verifiability; Claude Code reads code, edits files, runs tests, and debugs. The trade-off is an extra workflow step, and Promptify does not improve Claude Code's underlying execution capability.

## Behavior

- Classifies short intent and routes it to the right template via `skills/promptify/shared/task-routing.md`.
- Uses the selected mode to determine what project context to inspect and which output to produce.
- Matches the brief language to the user's input: Chinese input produces Chinese, English input produces English; technical identifiers, commands, and paths stay unchanged.
- Requires analysis-first and explicit confirmation before high-risk edits. Output-only modes record applicable risks in their deliverable.
- The default flow shows the brief first and asks whether to execute. Users can explicitly request `restate`, `polish`, `prompt-only`, `review-only`, `plan-only`, `prd-only`, `brainstorm`, or `goal` mode.

## Repository Layout

```text
promptify/
  README.md
  README.zh-CN.md
  AGENTS.md
  CLAUDE.md
  docs/
    adr/
      0001-markdown-first-single-entry.md
    out-of-scope/
      codex-adapter.md
      multi-skill-split.md
      npm-cli-and-installer.md
      web-ui-or-hosted-service.md
  skills/
    promptify/
      SKILL.md
      shared/
        brainstorm.md
        brief-standard.md
        context-discovery.md
        evolution-loop.md
        glossary.md
        polish.md
        principles.md
        restate.md
        safety.md
        template-authoring.md
        task-routing.md
        test-plan.md
        templates/
          brainstorm.md
          bugfix.md
          data-analysis.md
          docs.md
          evolve.md
          feature.md
          goal.md
          handoff.md
          plan.md
          prd.md
          prototype.md
          refactor.md
          review.md
          task.md
          test.md
```

`skills/promptify/SKILL.md` references resources in its sibling `shared/` directory. Keep `shared/` under `skills/promptify/` so the resources are included when `skills/promptify` is installed as a Claude Code skill.

## Installation

Clone Promptify to a stable location such as `~/promptify`.

```bash
git clone https://github.com/cabbage2000-lab/Promptify.git ~/promptify
```

For personal use across projects, link the whole skill directory under `~/.claude/skills/`.

```bash
mkdir -p ~/.claude/skills
ln -s ~/promptify/skills/promptify ~/.claude/skills/promptify
```

For use in a single project, create the link from that project's root.

```bash
mkdir -p .claude/skills
ln -s ~/promptify/skills/promptify .claude/skills/promptify
```

Choose one installation scope. Linking the entire skill directory keeps `SKILL.md` and `shared/` together.

## Usage

Start Claude Code in your working project and invoke the skill with `/promptify <task>`. You can also ask for Promptify by name in a natural-language request.

```text
/promptify Fix the login failure message
promptify: review the current changes
promptify: turn the current discussion into a PRD
promptify: implementation plan for team template overrides
promptify: brainstorm how to do review assignment; the idea is still fuzzy
/promptify goal: Draft a goal prompt to document Promptify installation and verify both installation paths
```

The default flow shows a compact brief before asking whether to execute. Prompt-only, review-only, plan-only, PRD, goal, and handoff requests end with their requested output. Brainstorm mode clarifies the idea through conversation and offers follow-up outputs once the design is agreed.

## Examples

### Restate a request in Codex

For local use, link `~/.codex/skills/promptify` to the repository's `skills/promptify/` directory. The skill and its shared rules then stay in sync with the source.

`$promptify restate: I want to understand why sales fell this week. First I want to see which products fell the most.`

> You want to understand this week's sales decline. Your immediate question is which products saw the biggest drops.
>
> Reply “Confirm and run” to start, or tell me what to change.

Reply “Make that last week” to get a revised reflection and another chance to run it. “Confirm and run” starts the corrected task directly, skipping polish and the task brief. A simple “yes” only confirms understanding. High-risk changes still require an impact analysis and separate approval.

Use `$promptify restate what you think I want` to check an earlier request. Add “restate only” to skip the offer. To get three prompt options after confirmation, ask “Restate my request first, then polish it once I confirm.”

### Prompt Polish

```text
/promptify polish: Help me figure out why sales dropped this week.
```

1. **Default recommendation**　Compare this week's sales with a comparable period. Use the available data to locate where most of the decline occurred and distinguish supported explanations from hypotheses.
2. Analyze this week's sales decline. If the data allows, break down the change by product or channel, identify where losses were concentrated, and check possible explanations against the evidence.
3. Analyze why sales fell this week. If the data shows when the decline began, compare the timing with other observed changes and explain which possible causes the evidence supports.

Reply with 1, 2, or 3 to run that version, or “polish only” to finish.

You can also ask “Polish this prompt” in natural language and describe the task in your own words. Each option is ready to copy and can add relevant methods or checks within your original scope. You can ask for wording changes only.

Include “show rewrites only” in your request to get the three options on their own. For a high-risk task, Promptify assesses the impact after you select a version and asks for explicit confirmation before making changes.

### Quick Inputs

```text
promptify: fix the login failure message
promptify: add CSV export
promptify: refactor order status calculation without behavior changes
promptify: add tests for payment callbacks
promptify: review the current branch, focusing on security and regression risk
promptify prompt-only: turn "optimize settings page load speed" into a brief; do not execute
promptify plan-only: plan the migration from REST to GraphQL
promptify prd-only: turn "team template overrides" into a PRD
promptify: delete the old permission table and migration scripts
promptify goal: draft a goal prompt for docs/plans/cache-cleanup.md
promptify handoff: continue this work in a new session
promptify: brainstorm the review assignment approach
```

### Bugfix

Input:

```text
promptify: fix the login failure message
```

Example output:

```text
Goal:
Fix the user-visible message shown when login fails, while preserving the existing login flow and error handling style.

Mode:
Generate the brief first and ask whether to enter execution.

Context:
Inspect the login entry point, error handling, existing tests, and login-related docs first.

Requirements:
Locate the source of the failed-login message and make the smallest scoped fix without changing the authentication flow. Add or update relevant tests, run the targeted verification command, and report changed files, behavior changes, verification results, risks, and follow-ups.
```

### Feature

Input:

```text
promptify: add CSV export
```

Example output:

```text
Goal:
Add CSV export support for the existing list or report, following the current product interaction and permission boundaries.

Mode:
Generate a feature brief first, then execute after user confirmation.

Context:
Inspect the relevant list view, data query layer, permission checks, existing export behavior, and test coverage first.

Requirements:
Clarify exported fields, filters, file naming, and empty-state behavior. Reuse existing data and permission logic, avoid adding a separate export service, add targeted tests, and report verification commands, behavior changes, and remaining risks.
```

### Prototype (UI)

Input:

```text
promptify: sketch a few layouts for the settings page
```

Example output:

```text
Goal:
Use a throwaway UI prototype to explore what the settings page should look like — render several structurally different layout variations on the existing settings route, switchable for side-by-side comparison, then fold the winner into the real page and delete the rest.

Assumptions:
Treated as a UI prototype (appearance only). If the question is actually about logic or state, the executor should ask one clarifying question first.

Mode:
Generate the brief first and ask whether to enter execution.

Context:
Detect and reuse the project's existing stack first, including its router, component library, and styling system. Locate the settings page and the data it can use. For a new project, use the stack the user chooses. If it has no established stack and the user leaves the choice open, use Next.js/React + TypeScript + Tailwind CSS + shadcn/ui. Prefer React Hooks, with Zustand for complex state and React Query for server state. Use MSW + Faker.js with fixed seed data for mocks, and Recharts for charts or ECharts for complex visualization.

Requirements:
Build 3 structurally different variants (different layout, hierarchy, and primary affordance — not just colors), named VariantA/VariantB/VariantC and switchable on one route via ?variant= with a floating switcher (arrow keys, URL-updating, hidden in production). Keep it throwaway: no persistence, no real mutations, no tests. Report the access URL and ?variant= keys, the winning variant, and the delete-or-absorb recommendation.
```

### Data analysis

Input:

```text
promptify: analyze last week's retention data
```

Example output:

```text
Goal:
Answer a verifiable analytical question about last week's retention with concrete numbers, stating which data and metric definitions decide the result — not a vague descriptive overview.

Assumptions:
Make data assumptions explicit first — time range, grain (what one row represents), metric definitions (how "active" and "retained" are computed), dedup and filtering rules, and whether test or internal traffic is included.

Mode:
Generate the brief first and ask whether to enter execution.

Context:
Understand the data before computing — data sources and access, schema and column meaning, sample rows and row-count magnitude, null rates and distributions, time coverage, and existing metric definitions or queries — reusing the project's existing analysis stack.

Requirements:
Keep the analysis reproducible (saved query or script) and run data-integrity self-checks (row magnitude, null rates, double-counting, join cardinality, time coverage); relax only for obviously one-off explorations and say what was relaxed. Do not over-interpret: state sample size, separate correlation from causation, and note caveats. Report the conclusion and key numbers, the data and metric definitions used, how to reproduce, the integrity checks done, and remaining limitations.
```

### Evolve

Input:

```text
promptify: optimize this classifier prompt until accuracy reaches 90%
```

Example output:

```text
Goal:
Evolve prompts/classifier.md generation by generation until the evaluation contract reports accuracy >= 0.90 on the labeled sample set, or the generation budget (3) is exhausted — delivering the best generation, the full score curve, and rerun instructions, not a one-shot rewrite.

Assumptions:
Evaluation contract: run the project's scoring script on each candidate and read accuracy from its JSON output; the untouched prompt is scored first as the gen 0 baseline. Stop on target reached, budget exhausted, or 2 consecutive generations without improvement. Adjust the budget here if needed.

Mode:
Show the brief first and ask the user to confirm the multi-generation cost. Both execution paths create .claude/agents/evolve-meta.md and .claude/agents/evolve-feedback.md. If Workflow is available, create a loop script under .claude/workflows/. Otherwise run the same loop sequentially from the main session.

Context:
The artifact to evolve and its current content, the existing scoring command and labeled data, runtime requirements, and the orchestration contract in shared/evolution-loop.md.

Requirements:
Follow shared/evolution-loop.md. Record the evaluation contract and gen 0 baseline in history.md. Evolve-meta writes generation 1. Score each candidate into score.json and append the result to history.md. Evolve-feedback uses that history to write improvement.md and the next candidate. Work on copies under evolve-runs/run_<id>/. Report the score curve, best generation and its diff, per-generation improvements, and the run directory. Give the Workflow script and arguments when used, or the recorded checkpoint to resume from the main session. Obtain explicit confirmation before writing the best candidate back to prompts/classifier.md.
```

### Refactor

Input:

```text
promptify: refactor order status calculation without behavior changes
```

Example output:

```text
Goal:
Refactor order status calculation to reduce complexity while preserving existing external behavior and data results.

Mode:
Generate a refactor brief first, then execute after confirmation.

Context:
Inspect order status entry points, callers, edge cases, existing tests, and historical docs first.

Requirements:
Lock down current behavior and test baseline before making small structural changes. Do not change status enums, API responses, or database structure. Add missing edge-case tests, and report refactor scope, verification results, and compatibility risks.
```

### Review

Input:

```text
promptify: review the current branch, focusing on security and regression risk
```

Example output:

```text
Goal:
Review the current branch changes, prioritizing security, permission, data consistency, and regression risks.

Mode:
review-only; output review findings only and do not edit files.

Context:
Inspect git diff, related tests, permission boundaries, external input handling, and high-risk modules first.

Requirements:
List findings by severity with file locations, impact, and actionable fixes. If no clear issue is found, state residual risk and recommended additional verification.
```

### PRD

Input:

```text
promptify prd-only: turn "team template overrides" into a PRD
```

Example output:

```text
Problem Statement:
Teams want to maintain overrideable brief template rules for specific projects or teams while keeping the default templates available.

Solution:
Define template override loading order, scope, conflict handling, and fallback behavior.

User Stories:
As a team maintainer, I can provide custom templates for team projects and keep using defaults when no override is configured.

Implementation Decisions:
Prefer a Markdown-first override convention without introducing a service, database, or runtime sync.

Testing Decisions:
Use documentation examples and template checks to cover default behavior, override behavior, override conflicts, and missing fallback.

Non-Goals:
No web UI, cloud sync, permission system, or cross-platform adapter.

Notes:
PRD mode stops after generating the document and does not automatically enter implementation.
```

### High-Risk Task

Input:

```text
promptify: delete the old permission table and migration scripts
```

Example output:

```text
Goal:
Evaluate the deletion request for the old permission table and migration scripts, confirming impact radius and rollback path.

Mode:
analysis-first; this involves deletion, permission, and migration, so any destructive edits require explicit confirmation.

Context:
Inspect database migration history, permission callers, deployment flow, backup strategy, and test coverage first.

Requirements:
First produce an impact analysis, dependency list, verification plan, and rollback plan. Do not delete files, modify migrations, or remove permission paths without explicit user confirmation.
```

### Goal Prompt

Use `promptify goal <task>` to generate a goal prompt; a colon may separate the task, as in `promptify goal: <task>`. Goal mode prepares a long-running task contract. It does not start a native Goal, persist execution state, schedule continuation, or manage budgets.

Submit the result separately to your executor. Native `/goal` availability and lifecycle behavior depend on the host. The prefix and English section labels below are Promptify's formatting convention, not a host schema or a claim of universal command support.

Input:

```text
promptify goal: draft a goal prompt for docs/plans/cache-cleanup.md
```

Example output:

```text
/goal Complete the cache cleanup in docs/plans/cache-cleanup.md, with every in-scope acceptance criterion backed by validation evidence.

Scope:
- Read docs/plans/cache-cleanup.md first; limit changes to its cache modules and related tests.
- Leave unrelated refactors and production configuration outside the task.

Constraints:
- Preserve existing public behavior and unrelated user changes.
- Work in checkpoints; compare validation results with acceptance criteria and use the evidence to choose the next action most likely to close the gap. Record changes, evidence, and the rationale; avoid retries that add no information.
- Investigate technical uncertainty through in-scope reading, experiments, or tests first. Ask the user when material ambiguity about the objective, acceptance criteria, or authorization cannot be resolved from existing context.

Done when:
Report completion only when all conditions below are met and constraints remain intact:
1. Every in-scope acceptance criterion in the plan has a corresponding result and evidence.
2. Run the cache tests and required checks documented in the plan or repository; record their exact commands and passing results.
3. Report changed files, validation evidence, risks, and remaining items.

Stop if:
- In-scope investigation still leaves a required plan, verification basis, or key decision missing and only the user or an external source can supply it; report the missing input and its impact.
- A destructive operation, production change, or scope expansion is needed; explain the action and obtain explicit confirmation first.
- No viable next step remains under the constraints; report attempts, evidence, and what would unblock progress. Repeated validation failures alone are not a reason to stop.
- When stopping, distinguish verified completed items, unfinished items, and the stopping reason. Partial progress, blockers, or budget exhaustion do not mean the objective is complete.
```

"Keep going" or "until the tests pass" alone does not select goal mode. Requests to start or manage a native Goal belong to the host. If your objective, scope, and verification are already clear, you can use the host directly; Promptify adds a consistent drafting format, not execution capability.

### Handoff

Input:

```text
promptify handoff: continue this work in a new session
```

Example output (paste the block below into a fresh session):

```text
Continue this work from the previous session. Finish the login-failure message fix so the targeted test passes.

Context to read first:
- Read src/auth/login.ts, tests/auth/login.test.ts, and CLAUDE.md.
- Run `git status` and `git diff` to confirm the current change set.

Progress so far (do not redo):
- Located the failing message in src/auth/login.ts and drafted a scoped fix.
- Confirmed the existing login flow and error-handling style are untouched.

Where it stopped:
- The fix is drafted but the targeted login test has not been run yet.

Next:
- Run the targeted login test; if it fails, adjust only the message handling.

Constraints:
- Do not change the authentication flow or error enums; keep edits surgical.

Done when:
1. tests/auth/login.test.ts passes.
2. Final report covers changed files, verification, risks, and follow-ups.

Stop if:
- A destructive or scope-expanding change is required — stop and ask first.
```

### Brainstorm

Input:

```text
promptify: brainstorm how to do review assignment; the idea is still fuzzy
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

No implementation happens before the design gate passes. Hidden complexity (such as needing a new service) stops the flow and upgrades the tier to architectural, which requires 2-3 options with tradeoffs and section-by-section confirmation.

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
| Review | `skills/promptify/shared/templates/review.md` |
| Docs | `skills/promptify/shared/templates/docs.md` |
| PRD | `skills/promptify/shared/templates/prd.md` |
| Plan | `skills/promptify/shared/templates/plan.md` |
| Goal prompt | `skills/promptify/shared/templates/goal.md` |
| Handoff (session continuation) | `skills/promptify/shared/templates/handoff.md` |
| Brainstorm (idea to agreed design) | `skills/promptify/shared/templates/brainstorm.md` |

## Safety Rules

See `skills/promptify/shared/safety.md`. Before executing high-risk work such as deletion, migration, or changes to permissions or production settings, analyze the impact and obtain explicit confirmation.

## Project Boundaries

Promptify's boundaries are recorded in `docs/adr/0001-markdown-first-single-entry.md`. Out-of-scope directions are recorded in `docs/out-of-scope/`, including npm CLI, Codex adapter, web UI / hosted service, and multi-skill splitting.

When maintaining templates, refer to `skills/promptify/shared/glossary.md` and `skills/promptify/shared/template-authoring.md` to keep terminology, mode semantics, and safety gates consistent.

## Version Maintenance

Versions and changes are maintained in `CHANGELOG.md`. Version numbers follow SemVer: documentation or template touch-ups increment PATCH, new templates, modes, or notable workflow behavior increment MINOR, and breaking layout or behavior changes increment MAJOR.

## Manual QA

After changing the skill, templates, or docs, use the relevant checks and
manual cases in the [Promptify test plan](skills/promptify/shared/test-plan.md).

## Limitations

- No npm CLI, installer, or automatic host registration.
- Codex loads the same Markdown skill directly without a separate adapter.
- No web UI, runtime or hosted service, database, cloud sync, telemetry, or MCP indexer.
- Execution uses the permissions of the current session. The default flow asks for confirmation after the brief. In restate mode, “Confirm and run” starts the task directly.
