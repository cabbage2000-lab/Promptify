# Promptify Evolution Loop

Use this guide when filling an evolve brief and again when the user confirms
execution. Two custom subagents generate and improve candidates. When Workflow is
available, a script coordinates those roles and the evaluator. Otherwise, run
the loop sequentially from the main session using the same roles and evaluation
contract. In the brief, name the orchestration method and files it will
create. After the user confirms the cost, create the files in the target project.

## Role Mapping

| Role | Responsibility | Claude Code primitive |
|---|---|---|
| Orchestrator | generation loop, stop conditions, final result | Workflow script in `.claude/workflows/` when available, otherwise the main session |
| evolve-meta | produce generation 1 from the task statement, baseline artifact, and evaluation contract | custom subagent in `.claude/agents/evolve-meta.md` |
| evolve-feedback | read the previous generation, its score, and the full history; write `improvement.md` and the next generation | custom subagent in `.claude/agents/evolve-feedback.md` |
| Evaluator | run the evaluation contract for one generation, write `gen_<n>/score.json`, append the entry to `history.md`, and return a structured score | lightweight `agent()` call in a Workflow, otherwise the main session runs the same evaluation contract |

## Evaluation Contract

Every evolve run needs an explicit evaluation contract before the loop starts:

- Prefer an executable scoring command. It reads one candidate artifact and
  prints JSON with at least `{"score": <number>}` (higher is better) plus any
  diagnostic fields. Keep the command identical across generations.
- Fall back to a fixed-rubric LLM judge only when no objective metric exists:
  freeze the rubric text in the brief, use the same judge setup every
  generation, and mark the final report as subjective.
- Score the untouched original artifact once as the `gen 0` baseline before
  evolving.
- Stop when any condition triggers: target value reached, generation budget
  exhausted (default 3), or no improvement for 2 consecutive generations.

## Artifact Layout

All run artifacts live in the target project:

```
evolve-runs/run_<id>/
  history.md          # cross-generation memory: change summary, score, lesson per generation
  gen_<n>/
    <artifact>        # this generation's evolved copy
    score.json        # evaluator output for this generation
    improvement.md    # analysis and plan written by evolve-feedback (gen 2+)
```

Record the original artifact and evaluation contract in `history.md` before
scoring gen 0. Include the scoring command or fixed rubric, target, generation
budget, and stop conditions. After scoring each generation, the evaluator
appends one entry with the generation number, score, change summary, and lesson.
Before creating a new candidate, evolve-feedback reads the full history to
avoid approaches that already failed.

## Subagent Role Definitions

Generate both files in the target project's `.claude/agents/`. Keep the tool
set minimal and the model inherited.

`evolve-meta.md`:

```markdown
---
name: evolve-meta
description: Generate the first candidate generation for an evolve run from the task statement, the baseline artifact, and the evaluation contract.
tools: Bash, Read, Write, Edit, Glob
model: inherit
---
You generate generation 1 of an evolve run. Read the task statement, the
baseline artifact, and the evaluation contract you are given. Write the full
candidate artifact into the generation directory you are given. Never modify
the original file. End by summarizing what you changed relative to the
baseline and why you expect it to score higher.
```

`evolve-feedback.md`:

```markdown
---
name: evolve-feedback
description: Analyze the previous generation's artifact and score, then write improvement.md and the next candidate generation.
tools: Bash, Read, Write, Edit, Glob
model: inherit
---
You improve one generation of an evolve run. First read history.md in full and
do not repeat approaches it records as failed. Analyze the previous
generation's artifact, its score.json, and the evaluation contract. Write
improvement.md (analysis and plan) and the next candidate artifact into the
generation directory you are given. Prefer structural improvements that
generalize; do not overfit to a single evaluation sample. Never modify the
original file.
```

## Workflow Script Contract

Generate `.claude/workflows/evolve-<artifact-slug>.js` in the target project
when the host provides Workflow. The script must:

- Take the run id, generation budget, and target score via `args`.
- For a fresh run, score the untouched original artifact first and record it as the `gen 0`
  entry in `history.md` before calling evolve-meta (for gen 0, append to
  `history.md` only; no `gen_0/` directory is created).
- Call `agent(..., {agentType: 'evolve-meta'})` once for generation 1, then
  loop deterministically: evaluate each generation with a lightweight `agent()`
  that writes `gen_<n>/score.json`, appends the entry to `history.md`, and
  returns `{"score": number, "notes": string}` via a JSON schema; check the
  stop conditions ("no improvement" compares each generation against the best
  score so far); then call `agent(..., {agentType: 'evolve-feedback'})` for
  the next generation.
- Return the full score curve (including gen 0) and the best generation's
  path.
- When launched to resume an existing run, load the recorded evaluation contract
  and continue from the validated checkpoint described below.

Illustrative fresh-run loop (adapt names and paths to the actual run):

```js
phase('Baseline')
const gen0 = await agent(evalPrompt(0), { schema: SCORE_SCHEMA })
const curve = [{ gen: 0, score: gen0.score }]
phase('Meta')
await agent(metaPrompt, { agentType: 'evolve-meta' })
for (let gen = 1; gen <= args.maxGen; gen++) {
  phase(`Gen ${gen}`)
  const result = await agent(evalPrompt(gen), { schema: SCORE_SCHEMA })
  curve.push({ gen, score: result.score })
  if (result.score >= args.target || stagnant(curve, 2) || gen === args.maxGen) break
  await agent(feedbackPrompt(gen, result), { agentType: 'evolve-feedback' })
}
return { curve, best: bestOf(curve) }
```

## Sequential Fallback

When Workflow is unavailable, the main session coordinates both subagents and
runs the evaluation with the agreed generation budget and stop conditions.
Record the same run history and per-generation artifacts. In this branch,
the run directory is the rerun and resume reference.

## Rerun And Resume

- To rerun using either method, start with a fresh run ID and reuse the recorded
  evaluation contract. Check the original artifact before scoring a fresh
  baseline.
- To resume, load `evolve-runs/run_<id>/history.md` and the existing run artifacts.
  Check the last completed generation against its artifact and score, then
  continue at the first unfinished step within the recorded budget. Reuse
  completed scores and generations. If the checkpoint is inconsistent,
  reconcile it before updating the history.
- With Workflow, resume through the host's supported resume operation or the
  saved script with the existing run ID. With the sequential fallback, ask
  the main session to resume the recorded run directory using its evaluation
  contract and checkpoint.

## Guardrails

- Evolution happens only on copies under `evolve-runs/`; write the best
  generation back to the original file only after explicit user confirmation.
- Launching the loop requires explicit user consent to the cost notice in the
  brief (many generations, many agent calls).
- Evaluation commands carrying high-risk signals from `shared/safety.md`
  (production, deletion, migration, and similar) force analysis-first
  handling.
- Keep generation artifacts append-only during a run; do not delete earlier
  generations before the final report.

## Final Report

Report the score curve including the gen 0 baseline, the best generation and
its diff summary against the baseline, and per-generation improvement highlights.
Include the run directory and the rerun and resume steps for the method used.
For Workflow, include the saved script path and arguments. For the sequential
fallback, include the checkpoint the main session should resume from.
