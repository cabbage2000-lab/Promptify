# Goal Prompt Template

## Brief

目标：
把长期任务整理成一份可单独提交给执行者的目标提示词，范围限定为一个可验收的目标。

模式：
goal。只生成一个目标提示词，随后停止。不激活原生 Goal，不执行或询问是否执行。

上下文：
按 `shared/context-discovery.md` 遵守 prompt-only 的读取边界。默认仅使用请求和对话。起草时不承诺查看项目。未知文件只说明用途或写成条件，例如“如有项目规范，先核对适用条款”。

要求：
将 `shared/completion.md` 的完成和停止规则写入提示词。涉及高风险操作时加入影响分析和单独确认要求。

## Goal Prompt

/goal <一句话说明持久目标、用户提供的动机及可验证的完成条件>

Scope:
- <允许的范围、排除项和已知上下文。未核实的路径和技术方案不作前提>

Constraints:
- <用户约束、须保护的行为与无关改动、明确给出的预算>
- <在范围内自主选择可逆的实现细节，依据证据继续调查，保留原有验收标准，不得削弱或跳过失败检查来宣告通过>

Done when:
1. <逐项列出结果、通过标准和有效检查。多阶段任务写明关键依赖、阶段验收与最终集成验证，要求报告实际结果>
2. <所有验收项在当前状态下均已验证且未违反约束，汇报改动和剩余风险>

Stop if:
- <根据共享规则写明需要用户决策或授权、预算耗尽、缺少必要输入和无可行路径的情形，以及如何报告部分进展>

## Rendering Rules

Return just the populated block. Keep `/goal`, `Scope`, `Constraints`, `Done when`
and `Stop if` in English as a formatting convention. Use the user's language
elsewhere. Replace placeholders with task details. Include known checks and a
stop condition for any explicit limit. Generating text provides no persistence,
automatic continuation or budget accounting. Host support for `/goal` varies.
