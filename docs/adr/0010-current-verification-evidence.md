# ADR 0010. Verify the outcome against the current state

## Status

Accepted. Extends [ADR 0007](0007-verifiable-briefs-and-repository-checks.md)
and [ADR 0009](0009-scope-and-regression-evidence.md).

## Context

A disabled Save button can hide a duplicate write. A passing check can
predate a change to the handler. A response can mention approval while
reversing the user's decision. All three cases can look convincing when
reviewed only for the presence of expected words.

## Decision

Pair each material outcome with a check that can expose a plausible failure.
Start with the user's method and reuse relevant project checks within the
selected mode's read limits. When the method is unknown, describe what to
observe. Drafting never requires running the task.

Keep the existing output formats. Goal drafts preserve the acceptance
standard while leaving reversible choices to the executor. Handoffs carry
the state a check covered and identify which results need rechecking.
Record actual results separately from expectations.

Exercise the local Codex observer with synthetic positive and negative
controls in CI. Inspect visible replies, attempted tools, fixture state and
selected evidence from successful commands locally. Keep model runs and
raw transcripts out of CI. Review ambiguous observations against the rubric.

## Consequences

The installation remains one Markdown skill. The observer recognizes a
limited set of fixture formats and cannot certify semantic correctness or
enforce permissions. A fresh review should try an incorrect response when
an acceptance check changes. Record missing evidence as a gap.
