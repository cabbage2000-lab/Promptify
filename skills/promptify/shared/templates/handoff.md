# Handoff Prompt Template

## Brief

目标：
让另一个会话或宿主接续当前任务，保留已确认的范围、决定、证据和断点。

模式：
handoff-prompt。只生成一个可复制的续跑提示词，随后停止，不进入执行。

上下文：
按 `shared/context-discovery.md` 先回顾对话，再用最少的只读检查核对实际进展。可通过路径定位的材料只引用位置。

要求：
按 `shared/completion.md` 延续原任务的完成与停止条件。保留已有验收标准、排除项、明确的预算和尚未取得的授权。未核实的进展不能写成已完成。

## Handoff Prompt

<一句话说明原任务和可验证的完成条件，要求从断点继续>

Context to read first:
- <必要文件和检查当前状态的方法，例如 git status 和相关 diff>

Progress so far (do not redo):
- <已核实的决定、改动及检查结果。能核实时注明分支、提交及影响结果的未提交改动，否则说明证据对应的状态>

Where it stopped:
- <断点、失败的尝试、未运行的检查，以及因后续改动而失效的历史证据>

Next:
- <根据已有证据选择当前授权允许的下一项操作，指出哪些受影响的行为需重新验证>

Constraints:
- <原任务边界、用户决定、预算、保护无关改动、待授权及已撤销的动作和对象>

Done when:
1. <逐项保留验收条件及所需证据>
2. <全部通过且约束满足，报告实际改动、验证和残余风险>

Stop if:
- <按共享规则说明新增授权、用户决策、预算耗尽、必要输入缺失或无可行路径时如何停止并报告>

## Rendering Rules

Return one copyable plain-text block. Keep the seven English heading lines
exactly as shown, including the colons. Use the task's language for prose.
Do not assume the recipient shares the current host's history, tools or permissions.
Only require reading files supplied by the user or verified to exist. Describe
other context by purpose or conditionally, without inventing paths. Make the
prompt self-contained and mark any unverified progress. Include the impact
assessment and explicit approval required before high-risk or destructive work.
Preserve meaningful next experiments even when earlier checks failed.
Summarize only facts needed to resume. Omit incidental file contents, personal
records, credentials and raw logs from all messages. Reference sources by
location. Use redacted examples only when essential. Check Next against the
latest decisions. Leave pending or revoked actions out of executable steps.
For dependent work, name the prerequisite and the remaining integration check.
