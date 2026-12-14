---
name: promptify
description: Generate a task brief before execution, restate the user's goal and problem with an option to run the confirmed request, or polish a request into three concise alternatives with a default recommendation and an option to run the chosen version.
---

# Promptify

Use this skill when the user gives a short development intent (bug, feature, prototype, data analysis, iterative optimization (evolve), refactor, test, review, docs, plan, PRD, debug, handoff, brainstorm (turning a vague idea into an agreed design), or goal prompt) and you need to convert it into a structured brief or product requirement document before any code edits. Requests to start, continue, or manage a host-native Goal are not goal prompt generation requests.

Use `$promptify 复述` or `$promptify restate` to check your understanding of the current or preceding request and offer direct execution. Also use this skill when the user asks to turn a plain-language request into a more actionable prompt or to polish an existing prompt while preserving its meaning.

## Shared Sources

Read these files relative to this skill directory:

- `shared/brief-standard.md`
- `shared/glossary.md`
- `shared/principles.md`
- `shared/task-routing.md`
- `shared/safety.md`
- `shared/context-discovery.md`
- `shared/evolution-loop.md`
- `shared/brainstorm.md`
- `shared/restate.md`
- `shared/polish.md`
- `shared/template-authoring.md`
- `shared/templates/*.md`

## Workflow

1. Load `shared/task-routing.md` and `shared/safety.md`. Select the mode and task type before exploring the user's project. Identify high-risk signals and leave native Goal lifecycle requests to the host.
2. Follow `shared/restate.md` for reflections, corrections, and the choice to execute the confirmed request directly or polish it when requested. Handle polish requests and replies to pending polish choices through `shared/polish.md`. Each flow defines its own stopping point.
3. For the remaining modes, load `shared/context-discovery.md`, `shared/brief-standard.md`, `shared/principles.md`, and `shared/glossary.md`. Follow the selected mode's discovery boundary. For brainstorm, run the consensus loop and design gate in `shared/brainstorm.md` before selecting a template.
4. Produce the selected mode's output and follow its stopping point in `shared/brief-standard.md`. Use the matching template from `shared/templates/` where applicable. For a compact brief, use the localized core blocks and apply the four principles. Add assumptions and a safety gate when the brief calls for them.
5. In the default prompt-first flow, show the brief before asking whether to execute. For any execution handoff, wait for the applicable confirmation and apply `shared/safety.md`. High-risk execution enters analysis-first and requires explicit confirmation before edits.

## Rules

- Honor project instructions such as `AGENTS.md`, project memory, repository conventions, existing code style, and relevant test commands.
- Preserve unrelated user changes.
- Use terminology from `shared/glossary.md` consistently in generated briefs and maintenance work.
- Every generated brief must reflect the four principles in `shared/principles.md`: think before coding, simplicity first, surgical changes, and goal-driven verification.
- Generate the brief in the user's input language; keep technical identifiers, commands, paths, package names, and framework names in their original form.
- Do not perform destructive edits without explicit confirmation.
- After execution, report changed files, behavior changes, verification results, risks, and follow-ups.
