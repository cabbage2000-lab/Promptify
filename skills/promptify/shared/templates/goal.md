# Goal Prompt Template

## Brief

目标：
把长期任务整理成一份可单独提交给执行者的目标提示词，范围限定为一个可验收的目标。

模式：
goal。只生成一个目标提示词，随后停止。不激活原生 Goal，不执行或询问是否执行。

上下文：
按 `shared/context-discovery.md` 遵守 prompt-only 的读取边界。默认仅使用请求和对话。

要求：
将 `shared/completion.md` 的完成和停止规则写入提示词。保留用户给定的全部约束、时间或用量限制。涉及高风险操作时加入影响分析和单独确认要求。

## Goal Prompt

/goal <一句话说明持久目标及可验证的完成条件>

Scope:
- <明确允许涉及的范围、排除项和已知的起始上下文>

Constraints:
- <用户约束、须保护的行为与无关改动、明确给出的预算>
- <每轮依据证据选择下一步，先调查可在范围内消除的不确定性>

Done when:
1. <逐项列出可观察的结果、通过标准和对应检查>
2. <所有验收项已验证且未违反约束，汇报真实证据、改动和剩余风险>

Stop if:
- <根据共享规则写明需要用户决策或授权、预算耗尽、缺少必要输入和无可行路径的情形，以及如何报告部分进展>

## Rendering Rules

Return just the populated block. Keep `/goal`, `Scope`, `Constraints`, `Done when`
and `Stop if` in English as a formatting convention. Use the user's language
elsewhere. Replace placeholders with task details. Include known checks and a
stop condition for any explicit limit. Generating text provides no persistence,
automatic continuation or budget accounting. Host support for `/goal` varies.
