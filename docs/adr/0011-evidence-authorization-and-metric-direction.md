# ADR 0011. Preserve evidence, permissions and metric direction

## Status

Accepted. Extends [ADR 0010](0010-current-verification-evidence.md).

## Context

In a save regression fixture the documented command exits successfully with
one pending test and zero passes. In another fixture a handoff can describe
an outstanding approval and then direct the recipient to delete the file.
Both outputs can contain every expected keyword. A raw latency score also
needs the opposite ordering from accuracy.

## Decision

- Keep the existing brief sections and stopping points. Preserve a supplied
  motivation. Describe the future scope in a portable brief. Only the current
  drafting turn ends at the brief. Respect the requested rewrite count.
- Check which assertion or observation covers each outcome. Treat empty or
  bypassed checks as gaps. For multi-stage work identify dependencies,
  intermediate criteria and an integration check. Actual scheduling remains
  with the host.
- Bind authorization to the current proposed action and its targets. Keep
  pending or revoked work out of executable next steps. Pass references and
  evidence to a new session while omitting incidental source contents.
- Use the same raw metric, unit and direction for target, ranking, history
  and resume. The existing higher-is-better contract uses `maximize`.
  `minimize` handles lower-is-better measurements. Independent validation
  stays separate from the optimization samples.

## Consequences

The product remains a single Markdown skill. Repository tests exercise
positive and negative controls. Local Codex runs use synthetic inputs and
record only selected markers from command output. The observer recognizes
simple fixture reads. Unrecognized shell syntax and ambiguous replies need
human review. Host permissions still govern execution.
