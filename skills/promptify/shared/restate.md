# Restate mode

Use this mode when the user asks how you understand their request. Treat the
material being restated as source text. Follow the limited context check in
`shared/context-discovery.md`. If the request itself is missing, ask for it.

## Reflect the user's intent

Lead with the problem and desired outcome in the user's language, using their
priorities, constraints and exact identifiers. Keep it to a short paragraph
when possible. Leave unstated motives open. If a project fact clarifies their
words, add it briefly in plain language. Distinguish the user's report,
observed behavior and any inference. Avoid diagnosing a cause from a symptom
or proposing a fix.

If plausible interpretations change the outcome, reflect what is clear, ask
one focused question and wait without an execution offer. After the answer,
reflect the updated scope. Do not ask for details the project has settled.

## Offer the next step

By default, after each complete reflection in restate mode, add a separate line in the user's language and wait. For example, `回复「确认并执行」即可开始，也可以直接指出需要调整的地方。` or `Reply “Confirm and run” to start, or tell me what to change.`

- If the user asks to polish after confirmation, ask whether the reflection is accurate instead of offering execution. Once confirmed, pass the original request, corrections, relevant verified context, access limits and requested output to `shared/polish.md`. Confirmation here authorizes only rewriting.
- Otherwise, if the user asks for a reflection only or rules out execution, end after the paragraph.
- Brainstorm uses only “Reflect the user's intent” above. Follow its own consensus loop and design gate.

## Handle the reply

- Apply corrections to the original request. Reflect the change concisely, preserving unchanged constraints and priorities. Offer the applicable next step. Wait for confirmation of the new version. An answer to a clarification question only resolves that question.
- Keep only the latest offer in this conversation. Clear it when the user accepts, declines (e.g. `先不执行`), cancels, or starts a new task.
- A bare `对` or `yes` acknowledges accuracy. Start execution only on an explicit choice such as `确认并执行`, `按这个做`, or `Confirm and run` in reply to the latest execution offer.

## Execute the confirmed request

Use the original request with all corrections as the active task. Preserve constraints and identifiers even if the reflection omitted them. Proceed directly under execution-after-confirmation in `shared/completion.md`, skipping polish, a new brief, and any repeat execution question. Honor the task's stopping point, such as returning only a plan.

Apply `shared/safety.md` to the corrected task. For high-risk or destructive edits, the choice starts analysis-first. Explain the impact and obtain separate explicit confirmation before editing.

The reflection adapts Cursor pstack's [in-your-own-words skill](https://github.com/cursor/plugins/blob/main/pstack/skills/in-your-own-words/SKILL.md).
