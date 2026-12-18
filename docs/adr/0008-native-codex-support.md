# ADR 0008. Use one native skill in Codex and Claude Code

## Status

Accepted. Updates the supported hosts in ADRs 0001, 0002, 0006 and 0007.
Scopes the Claude Code orchestration in ADR 0003 to that host.

## Context

Both hosts load a directory containing `SKILL.md` and sibling Markdown.
Maintaining separate skill copies would duplicate routing, approval rules and
15 templates. The main difference during execution is how Evolve produces and
evaluates candidates.

## Decision

- Distribute `skills/promptify/` unchanged to both hosts. Keep `name: promptify`.
  In Codex use `$promptify` from a user or project `.agents/skills/` location.
  In Claude Code use `/promptify` from `.claude/skills/`. Use the same arguments
  and resolve shared resources relative to the loaded skill.
- Keep discovery, permissions, instruction precedence and native goal management
  with each host. A goal draft stays text. Follow-ups keep their scope, evidence
  requirements and confirmation boundaries across hosts.
- On Codex, run Evolve in the current session, alternating read-only candidate
  generation and scoring. Only the approved run directory receives artifacts.
  Claude Code alone loads `shared/claude-evolve.md` for agent definitions and
  optional Workflow orchestration. Both use `shared/evolution-loop.md`.
- Keep the package Markdown-only. No wrapper, generated configuration, plugin,
  dependency or second installation is required.

## Consequences

Use local Codex as the sole test host, including for release verification.
Record the selected skill path to detect duplicate installs. Repository checks
cover both sets of examples. Those checks and local Codex results do not
establish runtime behavior in Claude Code.
The sequential path separates generation and evaluation by procedure within
one session. Host permissions and a fixed scorer remain important for isolation.
