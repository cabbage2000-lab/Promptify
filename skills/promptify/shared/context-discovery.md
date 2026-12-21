# Minimal context discovery

Classify the request before inspecting the user's project. Reading the selected
skill resources is separate from project discovery. Honor stricter user limits.
Keep discovery read-only and stop when the relevant question is answered.

## What may be read

- **Restate and polish** use the conversation and supplied material until
  execution is chosen. Do not search the project for a missing source.
- **Prompt-only and goal** use the request and conversation by default. Read
  project files only when the host explicitly allows read-only drafting and
  the request permits it. Otherwise name the context for the future executor.
- **Guided prompt-first** and **brainstorm** allow narrow inspection before
  confirmation. Defer task commands, installations, probes and edits.
- **Review-only**, **plan-only** and **prd-only** inspect only what supports
  the requested deliverable. Never start implementation or publish a PRD.
- **Handoff** starts with session history. Check the current state with
  `git status`, relevant diffs and named artifacts when available. Separate
  verified progress from uncertain or stale claims.
- **Analysis-first** identifies affected systems, verification, risks and
  recovery before asking for approval. Follow `shared/safety.md`.

## Where to look

Follow applicable project instructions. Within the allowed reads, start with
the user's checks, then relevant project commands from docs, tests or CI.
Prefer an existing integration test or real flow that observes the outcome.
When project reads are allowed and a check is central to the brief, inspect
its relevant assertion or configuration. A documented command can point to
an empty, skipped or unrelated test. State any gap and how to close it.
If coverage is missing, describe a minimal reproducible experiment or manual
observation. Preserve verified commands exactly. When discovery is deferred,
tell the executor what to locate without guessing paths or commands.
Drafting describes checks. Run them only during authorized execution.
Summarize relevant evidence and reassess scope and risk after discovery.

| Task | Useful evidence |
|---|---|
| Bugfix | Reproduction, failure path, recent changes and a normal case |
| Feature | Nearby behavior, data flow, permissions and boundary cases |
| Prototype | Existing UI, conventions, available data and the visual decision |
| Data analysis | Schema, metric definitions, grain, time range, safe summaries and queries |
| Evolve | Target artifact, fixed evaluation method, target or budget, existing scorer |
| Refactor | Callers, public behavior, compatibility and baseline comparisons |
| Test | Existing fixtures, framework, public entry points and failure cases |
| Review | Requested scope, applicable review guidance (e.g. `REVIEW.md`), callers, tests and contracts |
| Docs | Implemented behavior, public paths, examples and limitations |
| Plan | Dependencies, constraints, verification and rollout risks |
| PRD | Known user problem, actors, decisions, similar flows and open questions |
| Brainstorm | Whether the affected flow exists and what would change its interfaces |
| Generic | Minimum evidence to choose a task type or ask one focused question |

Record material assumptions. Never present a proposed check as a completed one.
