# ADR 0009. Reassess design scope and check behavior separately

## Status

Accepted. Updates the one-way tier rule in [ADR 0005](0005-add-brainstorm-task-type.md).

## Context

A user can drop a proposed subsystem and ask for a small change to an existing
flow. Requiring a full architectural review in that case repeats decisions.
Changing tiers also creates a risk of applying earlier approval to new work.
Checking headings alone cannot tell us whether the assistant respected that
boundary.

## Decision

Reassess the tier when the user confirms a smaller scope and the previous
source of complexity is gone. Escalate when hidden complexity appears.
Keep agreed facts, confirm the revised design or probe and obtain separate
authorization for implementation and any high-risk operation.

Use repository tests to protect destination mappings and critical source
rules. Use synthetic multi-turn cases with local Codex to inspect outputs,
tool attempts and files. The optional runner stays in `tests/`. No model
credentials or live model calls belong in CI or in the distributed skill.

## Consequences

Source checks can catch omissions. Actual consent, semantic fidelity and
correct stopping require reviewing the interaction evidence. A run on a
specific Codex version and model provides no Claude Code runtime evidence.
