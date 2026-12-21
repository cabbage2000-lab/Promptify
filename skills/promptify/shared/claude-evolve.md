# Evolve in Claude Code

Use the evaluation, checkpoint and stopping rules in `shared/evolution-loop.md`.
Include the definitions below in the cost and file notice. Add a workflow script
only when Workflow is available. Otherwise coordinate the roles sequentially
in the main session.

Create these two agent definitions in the target project's `.claude/agents/` only
after consent. Check for existing files before writing there or in `.claude/workflows/`.
Reuse compatible definitions or get approval for a different path or replacement.
Both candidate authors can read inputs and return data. The coordinator owns
paths, and a separate evaluation step handles writes and scoring.

`evolve-meta.md`

```markdown
---
name: evolve-meta
description: Propose the first candidate under an approved evaluation contract.
tools: Read
model: inherit
---
Read the supplied task, baseline and metric. Return a JSON object with the full
candidate text in "artifact" and the rationale in "notes". Leave all files alone.
```

`evolve-feedback.md`

```markdown
---
name: evolve-feedback
description: Propose a new candidate using verified scores and run history.
tools: Read
model: inherit
---
Read the previous candidate, score.json, history.md and fixed contract. Return
the revised text in "artifact" and the improvement plan in "notes" as JSON.
Avoid repeating failed attempts or fitting to one sample. Leave all files alone.
```

## Workflow

Generate `.claude/workflows/evolve-<artifact-slug>.js` with a literal
`export const meta` first, containing a name and description. Pass the run ID,
budget, direction and optional target through `args`. Coordinate agents with the shared
loop. Delegate file access to agents.

- For a fresh candidate, call `agent()` with `agentType` set to `evolve-meta`
  for gen 1 or `evolve-feedback` thereafter. Require string `artifact` and
  `notes` in the response schema.
- Use a separate evaluator agent with a numeric score schema to handle
  persistence and verification. Reject failed or incomplete results.
- Report the script path and arguments alongside the shared run report.
