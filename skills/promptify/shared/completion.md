# Completion and stopping

Apply during execution-after-confirmation. Check the workspace before editing.
For goal and handoff, express these rules in the generated prompt so the next
executor can use it without this file.
Carry forward the original scope, exclusions, verification criteria, remaining
budget if known, and any actions still awaiting permission.

- Honor any limit on the requested deliverable, such as a plan only.
- Investigate technical uncertainty with allowed reads or tests. Use evidence
  to choose the next in-scope step. Repeated failure alone does not stop work
  when a useful new experiment remains. Avoid repeating attempts that provide
  no new information.
- Pause if the goal or acceptance criteria need a user decision, scope would
  expand, or a high-risk or destructive action needs approval. Explain impact
  and follow `shared/safety.md`. Do not infer approval from a handoff.
- Stop at an explicit budget limit, when a required external input or access
  is unavailable, or when no viable in-scope path remains. Report verified
  progress, attempts, evidence, unfinished work and what would unblock it.
  Invent no budget and claim no host accounting capability.
- Report completion only when all acceptance criteria are verified and all
  constraints hold. For implementation, give changed files, behavior, actual
  checks and results, risks and follow-ups. Distinguish failed, skipped and
  unverified items from passes. For output-only work honor the requested format.

A task-specific evaluation contract such as evolve can end a run at its own
stop condition. Report whether the objective was actually attained.
