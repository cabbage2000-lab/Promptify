# ADR 0007. Verifiable briefs and repository checks

## Status

Accepted. Updates the loading policy of ADR 0002 and clarifies the maintenance
boundary of ADR 0001. The execution boundaries of ADRs 0003 through 0006 remain.

[ADR 0008](0008-native-codex-support.md) supersedes the host and verification policy below.

## Context

The old heading check passed when an entire template was absent or the actual
Goal or Handoff output lost a required section. A valid outline also cannot
demonstrate safe follow-up behavior. Meanwhile, ordinary tasks asked Claude
to read whole maintenance references on every invocation.

## Decision

Keep the installable product Markdown-only with one Claude Code entry.
Load rules for the selected mode. The compact standard carries the four
principles. Their full explanation, glossary and authoring guide are references.
For complex, long-running, high-risk or multi-criterion briefs, give acceptance
evidence its own section. Goal, handoff and confirmed work share one definition
of completion. Explicit budgets and evaluation stop conditions remain binding.

Permit repository-only tests in `tests/` using Node's built-in test runner and
a read-only workflow in `.github/workflows/`. Neither is copied into the skill.
There is no package manager, product executable, bundled agent, hook, adapter
or extra skill. CI gets no model credentials. Generated orchestration still
lives only in a consenting user's project.

Claude Code is the supported host and release verification target. Historical
tests on other tools are observations about those runs. Preserve them without
making their invocation syntax a dependency.

## Consequences

Reviewers can reproduce deterministic checks from a checkout. Tests run the
documented Evolve loop with simulated inputs. Model routing, permission use,
semantic fidelity and end-to-end results require separate evidence. The
maintainer reviews changes to the tests, workflow and acceptance rules. A
single-maintainer project can require a PR and checks without requiring a
second approver.
