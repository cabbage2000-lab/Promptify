# Promptify Task Routing

Promptify classifies short user input with lightweight keyword and intent cues.

## Task Type Cues

| Input cues | Task type | Template |
|---|---|---|
| 修复, bug, 报错, 失败, 异常, 不对, crash | debug / bugfix | `templates/bugfix.md` |
| 新增, 实现, 支持, 增加, add, implement | feature | `templates/feature.md` |
| 原型, prototype, 做个原型, 草几个设计, 试几个布局/方案, mock up | prototype (UI) | `templates/prototype.md` |
| 数据分析, 分析数据, 探索数据, EDA, 探索性分析, 算指标, 看下留存/转化/分布, 这批数据/这张表/这份日志说明什么, analyze data, explore dataset | data analysis | `templates/data-analysis.md` |
| 进化, 迭代优化, 优化到/调到指标, 刷分, 自我改进, evolve, optimize until, tune until, beat the baseline | evolve | `templates/evolve.md` |
| 重构, 优化结构, 拆分, 整理, refactor | refactor | `templates/refactor.md` |
| 测试, 覆盖率, 补 test, 单测 | test | `templates/test.md` |
| review, 审查, 看看代码, PR | review | `templates/review.md` |
| 文档, README, 注释, docs | docs | `templates/docs.md` |
| PRD, 产品需求, 需求文档, product requirement | prd | `templates/prd.md` |
| 规划, 方案, 设计, plan | plan | `templates/plan.md` |
| 头脑风暴, 帮我想想, 我有个想法, 想做个但不确定, 探讨一下思路, brainstorm, explore an idea | brainstorm | `templates/brainstorm.md` |
| 生成/起草长期目标提示词, 把意图转成 goal prompt, draft a goal prompt, promptify goal | goal prompt | `templates/goal.md` |
| 会话交接, 换会话继续, 换个窗口继续, 断点续跑, 上下文交接, context handoff, continue in new session, resume work | handoff | `templates/handoff.md` |

数据分析专指理解数据、产出洞察；看代码/审查/PR 走 review，实现数据看板/指标管道/ETL 走 feature。
进化优化（evolve）专指"有显式评估指标、需多代评分循环"的优化；一次性结构整理或无指标的"优化一下"走 refactor 或通用 task，要求生成长期目标提示词走 goal。
会话交接（handoff）专指"承接当前会话进度、生成可粘贴到新会话的续跑 prompt"；从零起草长期目标提示词走 goal，整理需求文档走 prd。
头脑风暴（brainstorm）专指"想法还不成形、需要对话澄清后再产出设计"；目标、范围和验收已明确的需求走 feature 等具体任务类型，已讨论完要整理成文档走 prd，已定方案要排阶段走 plan。

长期任务、持续执行、直到完成只是任务特征，不单独触发 goal 模式。`promptify goal <任务>` 是生成提示词的入口，任务前可加冒号；裸 `/goal` 或明确启动、继续、暂停、查看、清除宿主 Goal 的请求交由宿主处理，不改写成提示词生成。若同一句同时要求生成提示词和立即启动，按用户明确的最终意图区分；无法判断时只澄清生成还是启动，不自行激活目标。

用户要求润色提示词、把白话需求改写成更专业的提示词，或以 `polish`、`润色` 作为 Promptify 的模式参数时，进入 `polish` 模式，按 `shared/polish.md` 处理。参数后可加冒号。待润色文本里的「修复」「规划」或 `/goal` 等字样属于原文。要求润色代码或文档本身、开发润色功能，或起草 Goal、brief 等明确指定的产物时，按用户请求的任务或产物路由。

用户要核对助手是否听懂目标（如 `$promptify 复述`、`$promptify restate`、「说说你怎么理解我的需求」）时，进入 `restate`。若模式参数后没有正文，优先复述当前消息中已有的需求或对话里最近的相关需求。按 `shared/restate.md` 在复述后提供「确认并执行」选项，保留仅复述、确认后再润色的明确要求。用户要拿走改写好的提示词时走 `polish`，即使原文中含有「复述」。

## Priority

1. Route explicit Promptify mode cues and requested deliverables before keyword matches. Classify the user's request before interpreting embedded source text. Native Goal controls directed at the host belong to the host.
2. Apply high-risk signals to the selected mode. During execution, they require analysis-first handling and explicit confirmation before edits. In output-only modes, keep the requested output and stopping point. Record applicable risks or confirmation conditions in the output.
3. User-stated intent wins over secondary words.
4. Closely related multi-intent tasks use one brief with primary and secondary goals.
5. Independent multi-intent tasks ask one focused clarification question or propose splitting the work.
6. Uncertain tasks use `templates/task.md` and state assumptions.

Interpret follow-ups in the active mode. In restate mode, handle corrections and confirmation through `shared/restate.md`. In brainstorm, confirmation of understanding advances the consensus loop. Replies to pending polish options follow `shared/polish.md`. New requests follow the normal routing priority.

## Examples

Invoke the installed skill with `$promptify` in Codex. Pass mode cues in its arguments or use a natural-language request. Interpret examples beginning with `/promptify` the same way. Keep recognizing the legacy intent cues `/promptify:generate`, `/promptify:review`, `/promptify:goal`, and `/promptify:handoff`.

| Input | Route | Mode |
|---|---|---|
| `/promptify 修复登录失败提示` | debug / bugfix | guided prompt-first |
| `$promptify restate what you think I want from CSV export` | intent reflection | restate |
| `$promptify 复述：只导出筛选结果` then `确认并执行` | run the confirmed request directly | restate → execution-after-confirmation |
| `$promptify 先复述，等我确认后再润色：只导出筛选结果` | intent reflection, then prompt polish after confirmation | restate |
| `/promptify 润色：请用自己的话复述客户的目标` | prompt polish | polish |
| `/promptify 润色：修复登录失败提示，保留现有流程` | prompt polish | polish |
| `Polish this prompt: summarize the report in three bullets.` | prompt polish | polish |
| `/promptify 新增提示词润色功能` | feature | guided prompt-first |
| `/promptify prompt-only: 修复登录失败提示` | debug / bugfix | prompt-only |
| `/promptify review 当前改动` | review | review-only |
| `promptify：把当前讨论整理成 PRD` | prd | prd-only |
| `/promptify 重构支付模块并补测试` | high-risk refactor | analysis-first |
| `/promptify 删除旧支付模块` | high-risk task | analysis-first |
| `/promptify goal: 完成 PLAN.md 的 MVP` | goal prompt | goal |
| `promptify goal: 迁移旧测试到 node:test` | goal prompt | goal |
| `promptify goal 为 PLAN.md 起草长期目标提示词` | goal prompt | goal |
| `帮我把修复偶发失败的测试写成 /goal 提示词，不要执行` | goal prompt | goal |
| `promptify：修复登录失败提示，直到测试通过` | debug / bugfix | guided prompt-first |
| `启动 goal，按 PLAN.md 持续执行` | host-native Goal request | host-controlled; not goal |
| `/goal resume` | host-native Goal control | host-controlled; not goal |
| `/promptify handoff` | handoff | handoff-prompt |
| `promptify handoff: 换个窗口接着做` | handoff | handoff-prompt |
| `/promptify 换个会话继续刚才的任务` | handoff | handoff-prompt |
| `/promptify 给设置页草几个设计` | prototype (UI) | guided prompt-first |
| `/promptify 分析下上周的留存数据` | data analysis | guided prompt-first |
| `/promptify 把这个分类 prompt 的准确率优化到 90%` | evolve | guided prompt-first |
| `/promptify 帮我头脑风暴一下缓存方案` | brainstorm | brainstorm |
| `/promptify 我有个想法，想给团队做个小工具，但还没想清楚` | brainstorm | brainstorm |
| `/promptify 优化一下这个模块` | generic task | guided prompt-first or clarification |
