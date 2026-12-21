---
name: promptify
description: Restate everyday requests in project context, polish prompts and draft verifiable briefs before execution. Use for Promptify, intent checks, prompt rewrites, goal drafts and handoffs. Leave ordinary coding, review and planning requests alone unless the user asks for Promptify or a brief.
---

# Promptify

Codex uses `$promptify` and Claude Code uses `/promptify`. Both select this
skill. Take the mode and task from the request, even if the host already
consumed the invocation. With no task or relevant conversation, ask for one.

Resolve `shared/` and `shared/templates/` beside this loaded `SKILL.md`, even
when the project has similarly named files. A request to skip project access
still allows these skill resources. Read `shared/task-routing.md` and
`shared/safety.md` first unless the user forbids all reads.
Select the requested output before inspecting the project. Read only the
sources for that path. An explicit request for a brief about a task uses the
compact path even if the task itself would normally have a different output.

- **Restate or polish** — follow `shared/context-discovery.md` and the selected
  `shared/restate.md` or `shared/polish.md`. Use project context only to clarify
  intent. Keep the underlying task pending through clarification and corrections.
- **Brainstorm** — follow `shared/context-discovery.md` and `shared/brainstorm.md`.
  Keep the consensus loop and design gate.
- **Goal or handoff** — use `shared/context-discovery.md`, `shared/completion.md`
  and the selected template. Return one paste-ready prompt and stop.
- **PRD** — use `shared/context-discovery.md` and `shared/templates/prd.md`.
  Deliver the document without publishing or implementing it.
- For a direct review or plan, follow the read-only compatibility rules in
  `shared/task-routing.md` and `shared/context-discovery.md`, then stop.
- **Compact brief** — follow the output and stopping rules in
  `shared/brief-standard.md`. Use `shared/context-discovery.md` and the one
  routed template. For Evolve, apply the host rules below.

On confirmed execution use `shared/completion.md` and recheck safety for the
actual scope. High-risk actions need impact analysis and separate approval.

Use the user's language for prose unless asked otherwise. Preserve identifiers,
commands and paths. Follow project instructions and protect unrelated work.

## Evolve only

Use `shared/evolution-loop.md` for drafting and execution, including after
restate or polish. Confirm costs and files for the current host before running.

- **Codex** runs generation and evaluation sequentially in this conversation.
  Write only the agreed run artifacts. Do not create agent definitions, change
  host configuration, invoke subagents or generate workflow scripts.
- **Claude Code** also reads `shared/claude-evolve.md` for its read-only
  authors, optional Workflow and sequential fallback.
