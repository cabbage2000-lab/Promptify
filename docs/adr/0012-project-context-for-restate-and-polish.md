# ADR 0012. Use project context to clarify intent

## Status

Accepted. Updates context access for restate and polish and the template
inventory in [ADR 0008](0008-native-codex-support.md). The execution and
authorization boundaries in [ADR 0011](0011-evidence-authorization-and-metric-direction.md)
remain in effect.

## Context

People often describe a symptom in everyday language. A user asking why
filtered orders still export everything may need help identifying the filter
the project actually uses. Only the user can settle an unspecified choice
such as whether to export a page or all matches.

## Decision

Keep restate and polish independent. Restate checks understanding. Polish
produces reusable prompts. Both start with the conversation. Permit narrow,
read-only checks of relevant project sources when they clarify intent.
Skip discovery for self-contained requests, wording-only edits and explicit
access limits. A request to summarize a file leaves it closed until execution.

Keep the user's account, project evidence and inferences distinct. Reuse
confirmed scope across corrections and rewrites. Replying to a clarification
or confirming a reflection never authorizes task execution. An explicit
request to polish after confirmation authorizes that rewrite only.

Use prompt-only as an output option. Keep direct review and plan requests
read-only through the shared routing rules. The 13 templates cover the
remaining task types. Handoff packages progress for another session or host.

## Consequences

The new behavior can read relevant code before execution consent. Document
the opt-out and test actual reads on both sides of the boundary. Check that
file contents cannot trigger additional actions. Preserve the existing
selection, cancellation and high-risk approval rules.
