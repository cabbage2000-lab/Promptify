# Standalone Codex adapter

Promptify supports [Codex and Claude Code with one native skill](../adr/0008-native-codex-support.md).
Follow the [installation guide](../../README.md#installation) to link the
complete skill directory and invoke `$promptify` in Codex.

A second Codex-specific copy, wrapper CLI or generated adapter is out of
scope. Both hosts can load the same Markdown. Keeping routing, templates and
approval rules together prevents conflicting behavior between installations.
