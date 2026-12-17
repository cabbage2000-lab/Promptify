---
name: promptify
description: Turn short development requests into verifiable briefs before execution. Use for Promptify requests, intent checks, prompt rewrites, brainstorming, review, plans, PRDs, and drafting goal or handoff prompts.
---

# Promptify

Resolve `shared/` from this skill directory and routed templates from
`shared/templates/`. Read `shared/task-routing.md` and `shared/safety.md` first.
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
  prompt and stop. Leave native Goal controls to Claude Code.
- **Review, plan or PRD** — use `shared/context-discovery.md` and the matching
  template. Deliver findings first, a staged plan, or a PRD respectively.
  Keep project actions read-only and stop after the requested output.
- **Compact brief** — use `shared/brief-standard.md`, `shared/context-discovery.md`
  and the one routed template. For evolve also use `shared/evolution-loop.md`.
  Show the brief, then ask whether to execute. In prompt-only, end at the brief.

On confirmed execution use `shared/completion.md` and recheck safety for the
actual scope. Honor the selected task's stopping point. For evolve, load
`shared/evolution-loop.md` even after a restate or polish selection. Obtain
consent to the specific cost and files. For high-risk actions, analyze impact
and get separate explicit approval first.

Use the user's language for prose unless asked otherwise. Preserve identifiers,
commands and paths. Follow project instructions and protect unrelated work.
