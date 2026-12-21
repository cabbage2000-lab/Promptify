# Promptify Template Authoring

Use this guide when creating or editing files under `shared/templates/` or changing the generated brief contract.

## Template Shape

Each compact template should preserve these blocks unless the task type explicitly removes one:

- `目标：`
- `模式：`
- `上下文：`
- `要求：`

Add `假设：` only when the task type commonly has ambiguity that must be surfaced.
Use `验收：` / `Acceptance` for complex, long-running, multi-criterion or high-risk
briefs. Follow `shared/brief-standard.md` for outcomes and counterexamples
and `shared/context-discovery.md` for choosing checks. For simple tasks
keep the check under `要求：`. Preserve a supplied reason under Goal. State
how the executor can verify that relevant assertions really ran. In a
prompt-only brief, describe the future scope without repeating drafting instructions. Add `安全门禁：` for high-risk operations.

The selected mode controls the output. Brainstorm uses the brief as internal
guidance. Direct reviews and plans follow the compatibility rules in
`shared/task-routing.md`. Goal and handoff render only their dedicated
prompt sections and apply `shared/completion.md`. Keep their section labels
and the tests in sync.

`shared/templates/prd.md` is intentionally not a compact brief template. It should preserve the PRD sections defined there and stop before implementation.

## Writing Rules

- Keep templates compact. They should guide a host assistant, not become a full implementation plan.
- Identify task-specific evidence, scope, verification and reporting. Leave methods open unless the task requires one.
- Preserve the prompt-first contract unless the selected mode intentionally stops earlier.
- Keep high-risk behavior aligned with `shared/safety.md`.
- Match terminology from `shared/glossary.md`.
- Preserve technical identifiers, file paths, commands, package names, and framework names exactly in examples.
- Do not add host-specific APIs, slash-command requirements, runtime assumptions, or installer behavior.

## Language Rules

- Chinese templates may use Chinese headings and prose.
- Generated briefs must still follow `shared/brief-standard.md` and match the user's input language.
- Technical identifiers remain unchanged even when surrounding prose is localized.

## Review Checklist

Before finishing a template change, verify:

- The compact core blocks remain present.
- Mode semantics still match `SKILL.md` and the selected shared source.
- High-risk execution routes through analysis-first. Drafted prompts include the applicable safety gate for the future executor.
- Output-only requests never imply files were changed.
- The template does not add unsupported product surface such as an npm CLI, web UI, hosted service, MCP indexer, or host adapter.
