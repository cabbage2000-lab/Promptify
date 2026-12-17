# Compact briefs

Use this contract for a brief. The requested mode takes precedence over a
template's default. Apply the selected task's guidance to the user's facts
and omit irrelevant steps. Replace boilerplate with concrete outcomes.

| Chinese | English | Include | Content |
|---|---|---|---|
| 目标 | Goal | Always | Observable outcome and behavior to preserve |
| 假设 | Assumptions | When material | Unconfirmed scope, interpretation or constraint |
| 模式 | Mode | Always | Guided prompt-first or prompt-only, plus analysis-first when relevant |
| 上下文 | Context | Always | Smallest useful set of files, interfaces, examples or checks |
| 要求 | Requirements | Always | Scope, exclusions, evidence and reporting |
| 验收 | Acceptance | Complex, multi-criterion, long-running or high-risk tasks | Distinct pass conditions and evidence |
| 安全门禁 | Safety Gate | High-risk or destructive action | Impact and separate authorization per `shared/safety.md` |

For a small task put a concrete check in Requirements. For an explicit
Acceptance block, pair each criterion with an observable result and how to
check it. Include a realistic failure or boundary case where it matters.
Use known commands or describe a reproducible observation. Keep expectations
separate from actual results.

Trace each requirement and pass condition to user intent, verified project
behavior or a necessary safety constraint. Keep unresolved choices open under
Assumptions. Never promote an unconfirmed choice to an acceptance criterion.
For example, “export filtered rows” leaves page range and columns undecided.
Pick a small fixture that proves the requested behavior under either choice.
Leave implementation choices open and omit speculative enhancements.

Apply the four principles from `shared/principles.md` through the content.
Think before coding by resolving consequential ambiguity. Keep the solution
simple and changes surgical. Use goal-driven verification and ask the executor
to report changes, actual evidence, gaps and remaining risk. Consult the full
principles only for edge cases.

Follow `shared/context-discovery.md`. Use the task's dominant natural language
for labels and prose, ignoring code and paths when deciding. Preserve literal
technical identifiers. The Chinese labels in templates are content guides.

## Stopping points

- **Guided prompt-first** shows the brief and asks whether to execute. Wait
  before changing files or running task commands.
- **Prompt-only** returns the brief and stops. Put checks and any safety gate
  in the future executor's instructions. Omit the execution invitation.
- **Execution-after-confirmation** uses the accepted brief, corrected request
  or selected wording within its stated scope. Inspect the workspace before
  editing and follow `shared/completion.md` and `shared/safety.md`.

Review-only, plan-only, prd-only, goal, handoff, brainstorm, polish and restate
use the outputs and stopping points in `SKILL.md` and their selected sources.
