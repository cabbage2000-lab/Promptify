# Maintaining Promptify

Promptify ships one skill for Codex (`$promptify`) and Claude Code (`/promptify`).
Keep `skills/promptify/` self-contained and Markdown-only so copying it works
without a runtime or installer. No additional slash commands, host
adapters, npm package, UI, service, cloud sync, telemetry, database or MCP index.
Repository-only checks in `tests/` and `.github/workflows/` stay outside the
product as recorded in `docs/adr/0007-verifiable-briefs-and-repository-checks.md`.

## Changes

- Work on a feature branch or isolated worktree for multi-step changes.
  Preserve unrelated work and keep commits scoped by concern.
- Keep invocation and source selection in `skills/promptify/SKILL.md`.
  Keep reusable behavior and templates in its sibling `shared/` directory.
  Keep Claude Code author definitions and Workflow instructions separate
  from Codex's in-session Evolve steps. See [ADR 0008](docs/adr/0008-native-codex-support.md).
- Use `shared/glossary.md` for terminology and `shared/template-authoring.md`
  when changing templates or the brief contract. Preserve the user's language
  and literal technical identifiers.
- Honor output-only boundaries. Review and plan make no edits. PRDs stop
  before publication or implementation. Follow `shared/brainstorm.md` before
  acting on a design. Apply `shared/safety.md` to high-risk or destructive
  work. Analyze the impact and obtain explicit approval before edits.
- Record durable decisions in `docs/adr/` and rejected directions in
  `docs/out-of-scope/`.

## Project memory

Use local Codex (`$promptify`) as the only host for all Promptify testing
and verification, including installation, behavior, regression and release
checks. Keep Claude Code compatibility. Never install, sign in to or run
Claude Code for tests. If local Codex is unavailable, report the affected
checks as unverified and explain why.

After Markdown or skill changes, follow the [test plan](skills/promptify/shared/test-plan.md).
Run `node --test tests/*.test.mjs` and `git diff --check HEAD` at the root.
Report repository checks and local Codex results separately.
