# Goal Prompt Template

Use this when the user asks to draft a goal prompt for long-running work. Promptify generates the contract; the user submits it separately to their executor. Native `/goal` availability and behavior depend on that host, not this template.

## Brief

目标：
把用户的长期任务意图转换为目标明确、可验证的长期目标提示词，供用户另行提交给执行者。

模式：
goal；只生成目标提示词并停止，不启动宿主 Goal 或进入执行。

上下文：
按 `shared/context-discovery.md` 做最小必要发现；只在宿主明确允许 prompt 生成阶段进行只读发现时读取上下文。

要求：
只输出下方 Goal Prompt 块，不输出本 Brief 包装。目标、范围、约束、验收和停止条件必须具体。不要编辑文件、运行执行命令、启动宿主 Goal 或询问是否进入执行。高风险或破坏性任务必须写入停止并确认的条件。

## Goal Prompt

/goal <用一句话描述一个持久目标，并写明可验证的停止条件>

Scope:
- <列出允许触碰的目录、文件、模块、计划或 issue>
- <列出明确不要触碰的范围>

Constraints:
- <硬性约束 1，包含代码风格、安全、依赖、兼容性或迁移边界>
- 按 checkpoint 推进；每轮对照验收标准分析验证结果，根据证据选择下一项最有希望缩小差距的行动，简短记录改动、证据和选择理由，避免没有新信息的重复尝试。
- <硬性约束 3，要求保护无关用户改动>
- 可通过范围内的阅读、实验或测试消除的不确定性，先调查；涉及目标、验收标准或授权的关键歧义，且无法从现有上下文消除时，再询问用户。

Done when:
以下条件全部满足且约束未被违反，才可报告完成：
1. <可验证产物或行为 1，引用具体文件、命令、测试、截图或日志>
2. <可验证产物或行为 2，说明通过标准>
3. <最终汇报包含改动、验证、风险和剩余事项>

Stop if:
- <需要范围外改动、高风险或破坏性操作等新增授权，或必须由用户决定目标、验收标准等关键事项时，说明影响并等待确认>
- 约束内已无可行下一步，或缺少必须由外部提供的信息、资源或权限：说明尝试、证据、阻塞点和解除阻塞所需的输入。连续验证失败本身不是停止理由。
- 停止时区分已验证完成项、未完成项和停止原因；部分完成、阻塞或预算耗尽都不等于目标完成。

## Rendering Rules

- Match the natural language of the user's task, but keep `/goal`, `Scope`, `Constraints`, `Done when`, and `Stop if` in English as Promptify's output convention, not a required host schema or a guarantee of command support.
- Generate exactly one `/goal` block.
- Keep the objective durable and bounded: bigger than one prompt, smaller than an open-ended backlog.
- Include concrete context to read first when known, such as `PLAN.md`, `README.md`, failing tests, issue links, or target modules.
- Include validation commands when the project exposes them.
- Preserve user-specified time or token limits under `Constraints`, with a corresponding `Stop if` condition to stop and report progress when reached; do not invent limits or imply that generating the prompt configures or measures a host budget.
- Include an explicit stop condition before destructive, high-risk, or scope-expanding edits.
