# Brainstorm

Use this flow to explore an idea or clarify an unformed goal. For a concrete
request, choose the corresponding task. For an already discussed PRD, synthesize
existing decisions. This conversation adapts the Superpowers brainstorming skill.

## Consensus loop

1. Start with what the user already supplied. Ask one focused question at a
   time about unresolved purpose, audience, constraints or success. Prefer
   concise options when useful. Skip questions already answered.
2. Use only “Reflect the user's intent” in `shared/restate.md`. Separate facts
   from assumptions and invite correction. One confirmation establishes
   understanding. It does not approve execution.
3. Reuse confirmed intent. Resolve factual questions through permitted
   reads. For narrow changes, contrast one affected example with the nearest
   unaffected case. Preserve behavior outside the confirmed scope. Check
   limits on the original input before applying existing transformations.
   Two inputs that normalize to the same value can have different requirements.
   Keep any proposed expansion out of the design and its acceptance checks.

## Scale and design gate

Use minimal read-only discovery to check whether the affected flow exists.
Choose the lightest tier supported by the evidence. Ask about an unresolved
choice only if it changes the design. Pause and upgrade if new dependencies
or risks emerge. A confirmed scope reduction can justify a lighter tier
once the work that required the heavier tier is excluded. Explain the change,
reuse settled answers and obtain approval for the revised design or probe.
No tier change grants permission to implement or bypass safety checks.

| Tier | Proposal | Approval and next step |
|---|---|---|
| Spike | For a feasibility question, describe the question and cheapest probe in two or three sentences. | Get approval for that probe, run it and report a recommendation. Treat its output as disposable. |
| Bounded | For a small change to an existing flow, give a short in-conversation design covering approach, affected files and tests. | Wait for explicit design approval. Offer the next step separately. |
| Architectural | For a new project, subsystem or changed interface relationships, compare two or three options with tradeoffs and recommend one. | Confirm the design section by section. Check the complete design before asking the user to approve it. |

Before presenting the full architectural design, resolve contradictions,
placeholders and ambiguous requirements. Keep one coherent scope. If independent
subsystems emerge, propose separate discussions and approvals for each.

No implementation, scaffolding, dependency installation, external project
creation or execution commands before the applicable gate. Approval applies
only to the proposed step. Keep designs in the conversation unless the user
asks for a file.

## Handoff

After design approval offer a PRD, plan or prompt-first brief. A bounded design
can also proceed to execution on explicit request. Reuse the agreed decisions.
Follow `shared/safety.md` for high-risk probes or implementation.
