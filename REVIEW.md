# Reviewing Promptify

Review the installed skill from a user's perspective. Lead with defects by
severity. Give a triggering request or follow-up, a file and line, observable
impact and the evidence for each finding. Distinguish observation from inference.

- For routing, authorization, Goal, Handoff, Evolve or checker changes, use a
  fresh local Codex session for read-only review. Start with the diff and
  try a plausible wrong answer against each changed check. Recheck fixes
  against the original example. Keep merge decisions with the maintainer.
- Treat premature execution, reading outside the chosen mode, leaking sensitive
  data or inferring high-risk approval as serious defects. Check cancellation,
  stale replies and changes of scope.
- Check that every output preserves the user's constraints and identifiers.
  A review delivers findings. A drafted goal cannot start a native Goal.
  A handoff must preserve authorization limits and unfinished verification.
- Check acceptance criteria against the request. Flag invented commands,
  unsupported success claims and changes that weaken the scorer or the tests.
- Compare the changed behavior to both README examples. Look for unnecessary
  reads, host-specific assumptions and new installation dependencies.
- Skip formatting covered by CI. Keep style feedback short. Explain remaining
  gaps when checks cannot establish behavior.
