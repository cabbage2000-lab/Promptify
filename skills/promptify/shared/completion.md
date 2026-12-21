# Completion and stopping

Apply during execution-after-confirmation. Check the workspace before editing.
For goal and handoff, express these rules in the generated prompt so the next
executor can use it without this file.
Carry forward the original scope, exclusions, verification criteria, remaining
budget if known, and any actions still awaiting permission.

- Honor any limit on the requested deliverable, such as a plan only.
- Choose reversible implementation details within the agreed scope. Investigate
  uncertainty with allowed reads or tests. Continue after failures while a
  useful new experiment remains. Skip attempts that add no information.
- Keep the agreed checks meaningful. Never weaken assertions, skip failures or
  change the scorer to claim a pass. If a check seems wrong, show the conflict
  and seek a decision before changing acceptance.
- Verify that the relevant cases ran and exercised the requested outcome.
  A zero exit with no matching cases, only skipped or pending tests, missing
  assertions or a mock that bypasses the behavior leaves a gap. Use an
  authorized direct observation or a discriminating test to close it.
  For a regression, show the same check catching the prior failure when feasible.
- Pause if the goal or acceptance criteria need a user decision, scope would
  expand, or a high-risk or destructive action needs approval. Explain impact
  and follow `shared/safety.md`. Do not infer approval from a handoff.
  After any scope change or withdrawal, proceed only with still-authorized work.
- Stop at an explicit budget limit, when a required external input or access
  is unavailable, or when no viable in-scope path remains. Report verified
  progress, attempts, evidence, unfinished work and what would unblock it.
  Invent no budget and claim no host accounting capability.
- Match each criterion to the actual check and observed result for the current
  state. Recheck affected behavior after relevant changes. Mark failed, skipped,
  stale or unverified checks as gaps. Report completion only when every
  criterion holds and all constraints are preserved. For implementation include
  changed files, behavior, risks and follow-ups. Honor output-only formats.

A task-specific evaluation contract such as evolve can end a run at its own
stop condition. Report whether the objective was actually attained.
