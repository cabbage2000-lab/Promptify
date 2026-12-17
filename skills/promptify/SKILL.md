---
name: promptify
description: Turn short requests into verifiable briefs before execution. Use for Promptify, intent checks, prompt rewrites, and goal or handoff drafts. Leave ordinary coding, review and planning requests alone unless the user asks for Promptify or a brief.
---

# Promptify

Codex uses `$promptify` and Claude Code uses `/promptify`. Both select this
skill. Take the mode and task from the request, even if the host already
consumed the invocation. With no task or relevant conversation, ask for one.

Resolve `shared/` and `shared/templates/` beside this loaded `SKILL.md`, even
when the project has similarly named files. Read `shared/task-routing.md` and
`shared/safety.md` first.
Select the requested output before inspecting the project. Read only the
sources for that path. An explicit request for a brief about a task uses the
compact path even if the task itself would normally have a different output.

- **Restate or polish** — follow `shared/restate.md` or `shared/polish.md`,
  including pending replies. Use only the conversation and supplied material
  until the user chooses execution.
- **Brainstorm** — follow `shared/context-discovery.md` and `shared/brainstorm.md`.
  Use its consensus loop and design gate. Offer the next step after design
  approval. Probe approval covers only that probe.
- **Goal or handoff** — use `shared/completion.md` and the selected template.
  Draft a goal from the conversation by default. For handoff, verify progress.
  Use `shared/context-discovery.md` for permitted reads. Return one paste-ready
  prompt and stop. Leave native Goal controls to the host.
- **Review, plan or PRD** — use `shared/context-discovery.md` and the matching
  template. Deliver findings first, a staged plan, or a PRD respectively.
  Keep project actions read-only and stop after the requested output.
- **Compact brief** — use `shared/brief-standard.md`, `shared/context-discovery.md`
  and the one routed template. For evolve, apply the host rules below.
  Show the brief, then ask whether to execute. In prompt-only, end at the brief.

On confirmed execution use `shared/completion.md` and recheck safety for the
actual scope. Honor the selected task's stopping point. For high-risk actions,
analyze impact and get separate explicit approval first.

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
