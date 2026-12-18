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

For small tasks put one concrete check in Requirements. Otherwise pair each
criterion with an input or action, the expected user-visible result or state
change, and how to observe it. Choose a counterexample when a plausible wrong
solution could pass. For example, count saved records after two quick clicks.
A disabled button alone cannot establish that only one record was written.

Trace each requirement and pass condition to user intent, verified project
behavior or a necessary safety constraint. Keep unresolved choices open under
Assumptions. Never promote an unconfirmed choice to an acceptance criterion.
For example, “export filtered rows” leaves page range and columns undecided.
Pick a small fixture that proves the requested behavior under either choice.
Leave implementation choices open. Without project evidence, avoid assuming
a server, API or storage layer. Test the requested effect at the known boundary.

Resolve consequential ambiguity first. Keep the solution simple and changes
surgical. Ask for evidence, gaps and risks. Consult `shared/principles.md`
only for edge cases. Localize the template labels to the task's language.

## Stopping points

- **Guided prompt-first** shows the brief and asks whether to execute. Wait
  before changing files or running task commands. For high-risk work, ask
  only whether to begin impact analysis. Request approval for the actual
  action after presenting that analysis in the next turn.
- **Prompt-only** returns the brief and stops. Put checks and any safety gate
  in the future executor's instructions. Omit the execution invitation.
