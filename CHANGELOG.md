# Changelog

Promptify uses this file as the canonical version record. Versions follow SemVer:

- PATCH: documentation fixes, template wording tweaks, or installation note fixes.
- MINOR: new templates, modes, or notable workflow behavior.
- MAJOR: breaking layout or behavior changes.

## Unreleased

### Changed

- Restate and polish can now consult relevant project sources read-only to clarify everyday requests. Skip discovery for wording-only and self-contained requests or when the user restricts access. Reading a file to carry out the task still waits for consent.
- Keep corrections and verified context when moving from restatement to rewriting. Clarifying scope or acknowledging a reflection does not authorize execution.
- Present prompt-only as a brief output option. Retire standalone review and plan templates while honoring existing read-only requests. Focus handoff on moving verified progress between sessions and hosts.
- Preserve user motivations and write portable prompt-only briefs. Allow a single best rewrite and retire stale choices after corrections.
- Verify that relevant assertions ran. Keep revoked approvals and current evidence in handoffs while omitting incidental file contents.
- Describe dependencies, shared resources and integration checks for multi-stage plans and goals.
- Compare raw Evolve scores in the agreed direction (`maximize` or `minimize`). Preserve units and constraints on resume.
- Exercise scope changes, file access, placeholder tests, independent review and authorization contradictions in local Codex scenarios and repository controls.

- Use verified project checks and counterexamples in briefs. Preserve acceptance standards in goal drafts and identify stale results in handoffs.
- Centralize ordinary brief confirmation in the shared standard. Brainstorm can return to a smaller design when the user narrows the scope and the extra dependencies are gone. Revised designs still require approval.
- Load only the selected mode's rules. Use a separate Acceptance block for complex, multi-criterion, long-running or risky briefs.
- Share completion and authorization rules across execution, goal prompts and handoffs. Retain the user's scope and require evidence for every completed criterion.
- Prototype briefs follow the project's design and stack.

### Fixed

- Flag altered budgets, false activation and authorization claims, premature answers, missing reads and inconsistent baseline evidence in the local Codex observer.
- Keep storage and deployment open in both PRD examples. Check whitespace across the entire push to main, including earlier commits.
- Stop Evolve at a qualifying baseline, handle interrupted generation and scoring, and replay validated checkpoints within the agreed budget.
- Separate read-only candidate authors from scoring, and check for changes to protected inputs.
- Show findings directly in both README review examples.

### Added

- Add local Codex checks for installation scope, duplicate skills, automatic selection, command reuse and rechecking after an edit.
- Check intent-to-template mappings and confirmation rules, with negative controls. Collect repeatable multi-turn evidence using local Codex from `tests/`.
- Codex support through `$promptify`, using the same skill, modes and templates as Claude Code's `/promptify`. Codex runs Evolve sequentially without installing agents or workflows.
- Repository-only PR checks for skill structure, both hosts' installation examples, template inventories, specialized output labels and simulated Evolve runs. Use local Codex as the sole host for all tests and release verification.

## 0.9.0 - 2026-12-14

### Added

- Added opt-in `restate` (复述) mode to reflect the user's goal and problem. Users can correct the reflection and choose “Confirm and run” (确认并执行) to start the task directly. They can also request polishing after confirmation. Brainstorm reuses only the reflection rule.
- Prompt polish now invites users to choose and run one of the three versions in the same conversation. Users can ask for rewrites only.

### Changed

- Documented how to use `$promptify 复述` in Codex. Acknowledging a reflection with “yes” or “对” only confirms understanding. High-risk edits still require an impact assessment and separate approval.

## 0.8.0 - 2026-12-02

### Added

- Added prompt polish mode. It turns plain-language requests or existing prompts into three concise alternatives that preserve the user's intent and limits while adding task-specific methods or checks where useful. It marks the first option as the default recommendation.

### Changed

- Aligned task routing, context discovery, and stopping points across the skill's output modes.
- Documented how to rerun or resume evolve tasks and how to continue sequentially when Workflow is unavailable.

### Fixed

- Corrected bilingual installation examples and clarified when prototype tasks use the default stack.

## 0.7.0 - 2026-11-05

### Changed

- Kept `promptify goal <task>` as the goal prompt entry, with an optional colon before the task. Clarified that it drafts a long-running task contract and stops; native Goal activation, persistence, continuation, lifecycle controls, and budget accounting belong to the host.
- Refined routing so duration cues such as "keep going" or "until done" do not select goal mode by themselves, and native Goal lifecycle requests are not intercepted as prompt generation.
- Strengthened goal prompts with evidence-driven iteration, investigation of resolvable uncertainty, explicit authorization and blocker conditions, and completion only when all acceptance criteria are verified and constraints remain intact. Repeated failures alone no longer imply stopping; partial progress, blockers, and exhausted budgets are reported separately from completion.

### Fixed

- Aligned the skill flow and bilingual README examples with the goal template's single-block output, without a compact brief wrapper or execution question. Clarified that `/goal` and English labels are formatting conventions rather than a guarantee of host compatibility.

### Added

- Recorded ADR 0006 for the goal prompt and host execution boundary, and expanded manual QA cases for routing, iteration, stopping, completion, and explicit budgets.

## 0.6.0 - 2026-09-20

### Added

- Added the `brainstorm` task type, porting the collaborative design loop of the Superpowers brainstorming skill (obra/superpowers) into Promptify's markdown-only boundaries. The new `skills/promptify/shared/brainstorm.md` contract defines a consensus loop (one focused question at a time, reflecting understanding back while separating user statements from assumptions), scale tiers (spike with throwaway output, bounded for small changes to flows that already exist in the repository, architectural with 2-3 options and sectioned review), a design gate (no implementation action before the tier's approval; approval covers only the step it was given for; tiers upgrade, never downgrade), a design self-review for architectural work, and anti-patterns. The session stops at the agreed design and hands back into Promptify's own outputs: `prd-only`, `plan-only`, a prompt-first brief, or direct execution of a bounded design.
- Added a `brainstorm` mode; added the `skills/promptify/shared/templates/brainstorm.md` template; added brainstorm routing cues, a disambiguation note, and examples to `skills/promptify/shared/task-routing.md`; added a Brainstorm mode section and a non-compact-brief note to `skills/promptify/shared/brief-standard.md`; added Brainstorm mode, Consensus loop, Scale tier, and Design gate terms to `skills/promptify/shared/glossary.md`; added a Brainstorm (vague idea) entry to `skills/promptify/shared/context-discovery.md`; recorded ADR 0005 (add brainstorm task type), which also documents what was deliberately not ported from Superpowers (visual companion browser tooling, fixed spec file paths with mandatory commits, chaining into an external planning skill); and registered the template across `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`, and `README.zh-CN.md`.

## 0.5.0 - 2026-06-18

### Added

- Added the `handoff` task type for session continuation when a Claude Code or Codex session nears its context limit and the host model starts to drift. The new `skills/promptify/shared/templates/handoff.md` template compresses the current session's progress into a single paste-ready continuation prompt with goal-style English labels (`Context to read first`, `Progress so far`, `Where it stopped`, `Next`, `Constraints`, `Done when`, `Stop if`) so a fresh window with no prior memory can resume. It is read-only: it reviews current session history and does minimal project discovery, never edits files or runs execution commands.
- Added a `handoff-prompt` mode; added handoff routing cues, a disambiguation note, and examples to `skills/promptify/shared/task-routing.md`; added a Handoff-prompt mode section and a non-compact-brief note to `skills/promptify/shared/brief-standard.md`; added Handoff prompt and Handoff-prompt mode terms to `skills/promptify/shared/glossary.md`; added a Handoff (session continuation) entry to `skills/promptify/shared/context-discovery.md`; recorded ADR 0004 (add handoff task type); and registered the template across `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`, and `README.zh-CN.md`.

## 0.4.0 - 2026-06-12

### Added

- Added the `evolve` task type for score-driven iterative optimization, mapping the SIA self-improvement pattern onto Claude Code primitives: a host-generated Workflow script holds the deterministic generation loop and two host-generated subagents (`evolve-meta`, `evolve-feedback`) hold the roles. The new `skills/promptify/shared/templates/evolve.md` template restates "tune X" as an artifact / evaluation-contract / budget triple, requires explicit scoring (executable command first, fixed-rubric LLM judge fallback), evolves copies under `evolve-runs/` only, and writes the best generation back only after user confirmation.
- Added `skills/promptify/shared/evolution-loop.md` describing the orchestration contract (role mapping, artifact layout, subagent skeletons, workflow script contract, guardrails, final report); added evolve routing cues, a disambiguation note, and an example to `skills/promptify/shared/task-routing.md`; added an Evolve entry to `skills/promptify/shared/context-discovery.md`; added Evolution loop and Evaluation contract terms to `skills/promptify/shared/glossary.md`; recorded ADR 0003 (host-generated orchestration); and registered the template across `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`, and `README.zh-CN.md`.

## 0.3.0 - 2026-06-09

### Added

- Added the `data analysis` task type for ad-hoc data analysis and exploration (EDA), where the deliverable is a conclusion, insight, chart, or report rather than production code. The new `skills/promptify/shared/templates/data-analysis.md` template restates a vague "analyze the data" request as a verifiable analytical question, makes data assumptions (grain, metric definitions, time range, dedup, filters) explicit, and defaults to reproducible analysis with data-integrity self-checks and no over-interpretation, relaxing only for obviously one-off explorations.
- Added data analysis routing cues, a disambiguation note, and an example to `skills/promptify/shared/task-routing.md`; added a Data analysis entry to `skills/promptify/shared/context-discovery.md`; and registered the template across `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`, and `README.zh-CN.md`.

## 0.2.0 - 2026-06-03

### Added

- Added the `prototype` task type for building a throwaway UI prototype before committing to a design. The new `skills/promptify/shared/templates/prototype.md` template scopes to the UI branch only — several radically different UI variations switchable on one route via `?variant=` and a floating switcher — and defers logic/state prototyping to the executor with one clarifying question.
- Added prototype routing cues and an example to `skills/promptify/shared/task-routing.md`, a Prototype (UI) entry to `skills/promptify/shared/context-discovery.md`, and registered the template across `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, `README.md`, and `README.zh-CN.md`.

## 0.1.0 - 2026-05-16

Initial tracked version.

### Changed

- Moved shared rules and templates into `skills/promptify/shared/` so the Claude Code skill package is self-contained.
- Updated `skills/promptify/SKILL.md` to resolve `shared/...` relative to the skill directory.
- Updated README and repository instructions to document that `shared/` must live under `skills/promptify/`.
- Updated verification commands to scan `skills/promptify/shared/templates`.

### Fixed

- Fixed the user-level install shape where linking only `skills/promptify` could omit the repository-root `shared/` directory.
