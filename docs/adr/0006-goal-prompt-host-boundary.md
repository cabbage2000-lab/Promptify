# ADR 0006: Goal Prompt And Host Execution Boundary

## Status

Accepted.

[ADR 0008](0008-native-codex-support.md) updates the supported hosts.

## Context

The name `goal` and routing cues such as "keep going" blurred the distinction between preparing a long-running task contract and activating a host's native Goal. README examples also showed a compact brief even though the template required a goal prompt. Promptify has no runtime that can persist goal state, schedule continuation, or manage budgets.

## Decision

- Name the capability **Goal prompt** (长期目标提示词), while keeping the mode and user entry as **goal** and `promptify goal <task>`. A colon before the task is optional. Describe the output clearly without adding another user-facing mode name.
- Select this mode for prompt-generation intent, not merely task duration. Leave explicit native Goal activation and lifecycle requests to the host.
- Generate exactly one goal prompt containing the objective, scope, constraints, verifiable completion criteria, and stop conditions. Stop without editing, executing, offering execution, or activating a native Goal.
- The generated contract directs the future executor to choose next actions from validation evidence and investigate resolvable uncertainty. Repeated failures alone do not justify stopping. Stop for required authorization or decisions, unavailable external inputs, exhausted explicit budgets, or no viable path within the constraints. Completion requires all acceptance criteria to be verified with constraints preserved; partial progress and stopping reasons must be reported separately.
- Treat `/goal` and English labels as output conventions, not a guaranteed host interface. The user submits the contract separately; host capability determines how it is executed.
- Preserve explicit user budgets in the text without inventing limits or claiming runtime accounting.
- Keep Promptify Markdown-first and Claude-Code-only. This boundary adds no adapter, host API integration, scheduler, or runtime state.

## Consequences

Promptify provides a consistent way to draft and inspect a task contract. Users with an already complete contract can use their executor directly. Generated text does not itself create native Goal state, and documentation must not imply that it does.

The skill, shared rules, template, and bilingual examples must agree on the output-only behavior. QA must cover drafting requests, compatibility cues, ordinary tasks with duration wording, native Goal controls, risk conditions, and user-specified budgets.
