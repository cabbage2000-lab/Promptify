# Promptify Glossary

Use these terms consistently across Promptify docs, templates, and skill instructions.

## Core Terms

**Brief**:
A compact task contract generated from short developer intent. A brief tells the host assistant the goal, mode, context to inspect, requirements, applicable acceptance criteria and any safety gate.
_Avoid_: prompt template, full spec, implementation plan, unless referring to a specific external artifact.

**Prompt-first**:
The default Promptify workflow: generate the brief first, show it to the user, then ask whether to enter execution.
_Avoid_: auto-execute, one-shot execution.

**Execution-after-confirmation**:
The mode used when the user chooses to execute a brief, a restated request, or a polished prompt. The assistant may then inspect, edit, verify, and report within the selected task's scope, subject to the safety rules.

**Prompt-only**:
A mode that outputs only the generated brief and stops. It uses the request and conversation by default. Any project discovery follows the read-only boundary in `shared/context-discovery.md`.

**Polish mode**:
A mode that turns plain-language intent or an existing prompt into three concise alternatives by default. Respect a requested count. A best-version-only request ends after the prompt. Each preserves the user's intent and can add task-specific methods or checks. For multiple versions the first option carries the default recommendation. The user can choose one version to execute in the current conversation. Defined in `shared/polish.md`.

**Restate mode**:
A mode for checking the assistant's understanding of the user's goal and problem. Users can correct the reflection or explicitly choose to execute the request directly. Brainstorm reuses only the reflection rule. Defined in `shared/restate.md`.

**Review-only**:
A mode for code review or audit. It leads with findings and does not edit files unless the user later asks for changes.

**Plan-only**:
A mode for staged implementation design. It can investigate relevant context when allowed, but it stops after the plan.

**Analysis-first**:
A safety mode for high-risk work. It identifies affected areas, blast radius, verification, and confirmation needs before any high-risk or destructive edit.

**Acceptance**:
The `验收` block for complex, long-running, multi-criterion or high-risk briefs.
Each criterion pairs an input or action with its expected outcome and a
way to observe it. Simple briefs keep the check in Requirements.

**Completion**:
The point at which all acceptance criteria have current evidence and constraints
are preserved. `shared/completion.md` defines how to report partial progress,
blocked steps and explicit limits.

**Safety gate**:
The confirmation requirement included before a high-risk or destructive action. It must state proposed action, affected areas, expected behavior change, verification plan, risks, and rollback or recovery notes when relevant.

**Task routing**:
The lightweight classification step that maps user intent to a task type and template.

**Template**:
A Markdown source under `shared/templates/` that provides task-specific brief content. Templates are sources for generated briefs, not standalone execution plans.

**Goal prompt**:
A structured long-running task contract (长期目标提示词) for a future executor, with scope, constraints, verifiable done criteria, and stop conditions. It is text, not a running or persisted host Goal. The `/goal` prefix and English section labels are Promptify's output convention; host support determines whether the prefix can activate a native Goal.

**Goal mode**:
A mode invoked with `promptify goal <task>` (with an optional colon before the task) that generates exactly one goal prompt and stops without editing, executing, or offering execution. Native Goal state, continuation, lifecycle controls, and budget accounting belong to the host, not Promptify.

**Handoff prompt**:
A paste-ready continuation prompt generated from the current session's progress. It lets a task resume in a fresh window when the current context is near full or the host model is drifting. It includes minimal context, verified progress, the stopping point, permitted next steps, constraints, done criteria and stop conditions. Omit incidental source contents and preserve withdrawals of consent.
_Avoid_: session export, full transcript, checkpoint file.

**Handoff-prompt mode**:
A mode that outputs only a handoff prompt and stops. It reviews current session history and does minimal read-only project discovery, but does not edit files or continue into execution. It is the session-continuation counterpart to goal mode.

**Brainstorm mode**:
A mode that turns a vague idea into an agreed design through a structured conversation before any brief, PRD, or plan is generated. It runs the consensus loop, classifies work into scale tiers, and enforces the design gate. Defined in `shared/brainstorm.md`.
_Avoid_: broad interview, requirements dump.

**Consensus loop**:
The three-step alignment cycle in brainstorm mode: discover intent with one focused question at a time, reflect understanding back while separating user statements from assumptions, and carry the agreed intent into every later design choice.

**Scale tier**:
Brainstorm classifies work as spike (disposable feasibility probe), bounded (small change to an existing flow), or architectural (new project, subsystem or interface relationships). Reassess when new complexity emerges or the user confirms a smaller scope. Approval applies only to the agreed design or probe.

**Design gate**:
The confirmation requirement in brainstorm mode: no implementation action before the user approves the design required by the selected scale tier. Approval covers only the step it was given for; each following step needs its own approval.

**PRD**:
A product requirement document synthesized from current conversation and minimal project context. It describes the problem, solution, user stories, implementation decisions, testing decisions, out of scope, and open notes. It is not an execution plan and does not publish to an issue tracker.

**Evolution loop**:
A score-driven generational optimization flow for evolve briefs. The coordinator checks the baseline and stop conditions, asks read-only authors for candidates and records verified evaluations separately. Defined in `shared/evolution-loop.md`.
_Avoid_: genetic algorithm, auto-retry.

**Evaluation contract**:
The required scoring definition for an evolve brief: metric, unit, direction (`maximize` or `minimize`), measurement method, required behavior and target value or budget. Prefer an executable scoring command; fall back to a fixed-rubric LLM judge only when no objective metric exists.
_Avoid_: vague success language such as "make it better".

**Brief principles**:
The four-principle behavior contract that every generated brief defaults to. Defined in `shared/principles.md`. The principles shape brief content; they do not add new brief blocks or modes.

**Think Before Coding**:
Principle 1. State assumptions, investigate resolvable uncertainty and clarify choices that could change the requested result.
_Avoid_: silent assumption, drive-by interpretation.

**Simplicity First**:
Principle 2. Keep the brief's scope to the minimum that solves the stated problem. No speculative features, abstractions, or configuration.
_Avoid_: bloated abstraction, premature flexibility.

**Surgical Changes**:
Principle 3. The brief restricts edits to the lines required by the goal and forbids drive-by refactors, style drift, or deletion of pre-existing dead code.
_Avoid_: drive-by refactor, scope creep.

**Goal-Driven Verification**:
Principle 4. Imperative requests are restated as verifiable goals with a concrete check (test, command, or observation). The brief names how the future executor proves the goal was met.
_Avoid_: vague success language such as "make it work".

## Relationships

- Promptify turns short developer intent into a brief.
- Task routing chooses the template used to generate the brief.
- The brief standard defines compact output. The skill entry selects the applicable mode and its sources.
- Brief principles define the default behavior contract every generated brief must reflect.
- Safety rules decide whether a brief needs a safety gate or analysis-first handling.
- Context discovery tells the host assistant what to inspect before filling or executing a brief.
- PRD mode turns current context into a product requirement document and stops before implementation.
- Goal mode prepares a task contract for the user to submit separately; generating it does not activate a host Goal.
- The evolution loop turns a confirmed evolve brief into a generational optimization run driven by its evaluation contract.
- Handoff-prompt mode compresses current session progress into a paste-ready continuation prompt for a fresh window; it is the session-continuation counterpart to goal mode.
- Brainstorm mode turns a vague idea into an agreed design; the approved design becomes the input to PRD, plan, or brief generation, or to bounded execution.
