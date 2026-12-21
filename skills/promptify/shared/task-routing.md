# Task routing

Classify the requested deliverable before interpreting keywords inside source
text, attachments or examples. An explicit mode wins. Apply risk rules to the
chosen mode. Keep output-only requests at their stopping point.

## Modes

- Interpret the same mode arguments after `$promptify` (Codex), `/promptify`
  (Claude Code) or a natural request naming Promptify. A colon after the mode
  is optional. Preserve literal mentions inside supplied text. Recognize legacy cues
  `/promptify:generate`, `/promptify:review`, `/promptify:goal` and
  `/promptify:handoff` within a request. These spellings add no commands.
- `restate`, `复述`, or checking understanding → reflect the current or most
  recent related request.
- `polish`, `润色`, or turning plain language into a better prompt → rewrite
  the supplied text. Editing README prose is docs. Building a prompt editor
  is feature.
- `prompt-only`, `promptify generate:`, 只给 brief → output option for a
  brief. Keep the underlying task type and stop after drafting. “仅复述”
  and “只给润色结果” keep their respective outputs without an execution offer.
- `handoff` prepares a verified continuation for a new session or host.
  Leave native resume and context management requests to the host.
- `promptify goal <task>` drafts a prompt. Duration cues like “until tests pass”
  keep the underlying task. Leave native `/goal`, start, pause, resume, inspect
  or clear requests to the host. If drafting versus activation is unclear, ask.
- Interpret follow-ups in the active mode. A brainstorm reflection advances
  consensus. A correction updates the current request. A new task cancels
  pending offers.

## Read-only compatibility

Leave ordinary review and planning to the host. When the user explicitly
asks Promptify for either deliverable, including legacy `review-only`,
`/promptify:review` or `plan-only`, return it directly and stop. Keep project
access read-only. Do not start a host command, edit, or offer execution.

- Review against the original request and project guidance. Lead with findings
  by severity, citing location, trigger, impact and evidence. Distinguish
  reproduced failures from risks. Flag weakened checks and stale results.
  If none are found, state that and any remaining verification gaps.
- Plan by dependency. Cover parallel work, shared resources, stage checks,
  integration, risks and rollback. Preserve deadlines. Leave dates, durations
  and rollout percentages open without evidence.

## Templates

| Primary intent | Template |
|---|---|
| fix a failure, debug, 修复, 报错 | `templates/bugfix.md` |
| implement a capability, 新增, 支持, build a dashboard or ETL | `templates/feature.md` |
| compare UI variants, mock up, 原型, 试几个布局 | `templates/prototype.md` |
| understand data, EDA, 算指标, 分析留存 | `templates/data-analysis.md` |
| iterate against a score or target, evolve, 迭代优化, 调到指标 | `templates/evolve.md` |
| restructure while preserving behavior, 重构, 拆分 | `templates/refactor.md` |
| add coverage, 补测试, 单测 | `templates/test.md` |
| documentation, README, 文档, 注释 | `templates/docs.md` |
| prd-only, product requirements, 需求文档 | `templates/prd.md` |
| explore an unformed idea, brainstorm, 帮我想想 | `templates/brainstorm.md` |
| draft a goal prompt, 生成长期目标提示词 | `templates/goal.md` |
| hand off verified progress, prepare cross-host continuation, 换会话交接, 会话交接 | `templates/handoff.md` |
| generic or uncertain task | `templates/task.md` |

Prefer concrete intent over secondary words. A one-off optimization without
a metric stays a refactor or generic task. Combine related goals in one brief.
For independent tasks suggest splitting or ask one focused question.
Use brainstorm when exploration is requested or the idea itself is unformed.
For a concrete task with one missing detail, clarify that detail or state the
assumption instead.
