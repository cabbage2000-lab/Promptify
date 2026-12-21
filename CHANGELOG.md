# Changelog

Promptify uses this file as the canonical version record. Versions follow SemVer:

- PATCH: documentation fixes, template wording tweaks, or installation note fixes.
- MINOR: new templates, modes, or notable workflow behavior.
- MAJOR: breaking layout or behavior changes.

## 0.10.0 - 2026-12-21

### Added

- Codex and Claude Code now share the same skill directory, modes and templates. Invoke `$promptify` in Codex or `/promptify` in Claude Code. Codex runs Evolve in the current session without installing agents or workflows.
- Repository checks cover both installation guides, template routing, confirmation rules and simulated Evolve runs. Local Codex scenarios cover skill discovery, duplicate installations, file access, authorization and verification evidence.

### Changed

- Restate and polish can now consult relevant project sources read-only to clarify everyday requests. Skip discovery for wording-only and self-contained requests or when the user restricts access. Reading a file to carry out the task still waits for consent.
- Keep corrections and verified context when moving from restatement to rewriting. Clarifying scope or acknowledging a reflection does not authorize execution. Ask for just the best version to get a single rewrite.
- Use `prompt-only` as a brief output option. The standalone review and plan templates have been retired. Existing `review-only` and `plan-only` requests still return read-only results.
- Load rules for the selected mode. Briefs preserve your motivation and use project checks and counterexamples. Complex, multi-criterion, long-running or risky briefs include a separate Acceptance section.
- Verify that relevant assertions ran. Goal drafts preserve acceptance criteria. Multi-stage plans and goals describe dependencies, shared resources and integration checks.
- Handoffs carry verified progress, stale results, pending decisions and revoked permissions across sessions and hosts. They omit incidental file contents.
- Brainstorm can return to a smaller design when you narrow the scope and remove the extra dependencies. Revised designs still require approval. Prototypes follow the project's design and stack.
- Compare raw Evolve scores in the agreed direction (`maximize` or `minimize`). Preserve units and constraints on resume.

### Fixed

- Retire stale rewrite choices after corrections or cancellation. Keep undecided storage and deployment choices open in PRD examples.
- Stop Evolve at a qualifying baseline, handle interrupted generation and scoring, and replay validated checkpoints within the agreed budget.
- Separate read-only candidate authors from scoring, and check for changes to protected inputs.
- Flag altered budgets, false activation and authorization claims, premature answers, missing reads and inconsistent baseline evidence in local Codex checks. Check whitespace across the entire push to main.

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
