# Promptify

Promptify 是一个 Claude Code skill，把简短的开发意图转换成结构化、上下文感知的任务 brief，并在生成 brief 之后再决定是否进入执行。

## 为什么需要它

直接把“修复登录失败提示”这类短意图交给 agent 执行，常见问题是范围不清、上下文读错、测试要求缺失，或者高风险改动过早进入编辑。Promptify 在执行前先生成一个紧凑 brief，把目标、模式、上下文、要求和安全门禁说清楚。

Promptify 不是自动执行器，也不是安装器。它的核心价值是让用户和 agent 在动手前共享同一份任务契约。

## 它是什么

- 一个 Claude Code skill 包：`skills/promptify/SKILL.md`。
- 一组 Markdown 共享规则与模板：`skills/promptify/shared/`。
- 提示词润色模式，把原文改写成三个精简的自然语言版本，并标出一个默认推荐。
- 覆盖 bugfix、feature、prototyping、data analysis、evolve（进化优化）、refactor、test、review、docs、planning、PRD、handoff（会话交接）、brainstorm（头脑风暴）、goal prompt（长期目标提示词）等常见开发任务。

## 什么时候使用 Promptify

Promptify 适合在任务意图很短、但项目上下文复杂时使用。它尤其适合涉及权限、认证、安全、迁移、删除、生产风险等高风险改动的任务，或者需要 `review-only`、`plan-only`、`prd-only` 等明确模式的场景。

团队希望统一 agent 接任务格式，或者希望在 Claude Code 执行前先产出一份可确认的任务契约时，也适合使用 Promptify。它把短意图整理成包含目标、模式、上下文、要求和必要安全门禁的 brief，让用户和 agent 在动手前先对齐。

Promptify 不太适合很小的机械修改、用户已经写好完整实现计划的任务、需要 Claude Code 立刻进入调试循环的场景，或者需要新增工具能力、平台能力的需求。

Promptify 和 Claude Code 的关系更像前置导航与执行引擎：Promptify 负责减少误解、控制范围、提高可复验性；Claude Code 负责实际读代码、改文件、跑测试和调试。Promptify 的代价是多一层流程，并不会提升 Claude Code 本体的底层执行能力。

## 行为

- 把短意图分类后，按 `skills/promptify/shared/task-routing.md` 路由到合适的模板。
- 根据选定模式决定读取哪些项目上下文，以及交付什么产物。
- brief 生成语言跟随用户输入：中文输入生成中文，英文输入生成英文；技术标识、命令、路径保留原文。
- 高风险改动进入执行前先走 analysis-first 并取得明确确认。仅输出的模式在交付物中记录适用风险。
- 默认先输出 brief，再询问是否执行。用户可以在请求里指定 `restate`（复述）、`polish`（润色）、`prompt-only`、`review-only`、`plan-only`、`prd-only`、`brainstorm` 或 `goal` 模式。

## 目录结构

```text
promptify/
  README.md
  README.zh-CN.md
  AGENTS.md
  CLAUDE.md
  docs/
    adr/
      0001-markdown-first-single-entry.md
    out-of-scope/
      codex-adapter.md
      multi-skill-split.md
      npm-cli-and-installer.md
      web-ui-or-hosted-service.md
  skills/
    promptify/
      SKILL.md
      shared/
        brainstorm.md
        brief-standard.md
        context-discovery.md
        evolution-loop.md
        glossary.md
        polish.md
        principles.md
        restate.md
        safety.md
        template-authoring.md
        task-routing.md
        test-plan.md
        templates/
          brainstorm.md
          bugfix.md
          data-analysis.md
          docs.md
          evolve.md
          feature.md
          goal.md
          handoff.md
          plan.md
          prd.md
          prototype.md
          refactor.md
          review.md
          task.md
          test.md
```

`skills/promptify/SKILL.md` 引用同一 skill 目录内的 `shared/` 资源。`shared/` 必须位于 `skills/promptify/` 之下，这样把 `skills/promptify` 安装为 Claude Code skill 时资源才会随 skill 一起加载。

## 安装

先把 Promptify 克隆到一个稳定位置。

```bash
git clone https://github.com/cabbage2000-lab/Promptify.git ~/promptify
```

如果需要在多个项目中使用，把整个 Skill 目录链接到个人的 `~/.claude/skills/`。

```bash
mkdir -p ~/.claude/skills
ln -s ~/promptify/skills/promptify ~/.claude/skills/promptify
```

如果只在一个项目中使用，在该项目的根目录运行以下命令。

```bash
mkdir -p .claude/skills
ln -s ~/promptify/skills/promptify .claude/skills/promptify
```

选择一种安装范围即可。链接整个 Skill 目录会将 `SKILL.md` 与 `shared/` 一同交给 Claude Code。

## 使用

在工作项目中启动 Claude Code，输入 `/promptify <任务>` 调用 Skill。也可以在自然语言请求中指定使用 Promptify。

```text
/promptify 修复登录失败提示
promptify：当前改动 review 一下
promptify：把当前讨论整理成 PRD
promptify：支持团队模板覆盖的实现计划
promptify：帮我想想怎么做团队知识库，还没想清楚
/promptify goal: 起草长期目标提示词，补齐 Promptify 安装说明并验证两种安装方式
```

默认流程先展示紧凑 brief，再询问是否执行。Prompt-only、review-only、plan-only、PRD、goal 和 handoff 请求在交付所选产物后结束。头脑风暴先通过对话澄清想法，设计获认可后再提供后续选项。

## 示例

### 在 Codex 中复述需求

本地使用时，将 `~/.codex/skills/promptify` 链接到仓库的 `skills/promptify/`，技能和共享规则就会随源码一起更新。

`$promptify 复述：我想弄清本周销量为什么下降，先看哪些商品降得最多。`

> 我的理解是，你想找出本周销量下滑的原因，眼下优先弄清哪些商品的销量降幅最大。
>
> 回复「确认并执行」即可开始，也可以直接指出需要调整的地方。

如果你回复「改成上周」，Promptify 会更新复述，再次提供执行选项。回复「确认并执行」后，它会按修正后的需求直接开始，跳过润色和任务简报。只回复「对」表示理解准确，不会开始执行。高风险改动仍需先分析影响，再单独确认。

也可以用 `$promptify 复述一下我刚才的需求` 核对前面讨论的目标。只想核对时，注明「仅复述」即可。若想在确认后拿到三个提示词版本，可以用 `$promptify 先复述，等我确认后再润色：……`。

### 提示词润色

```text
/promptify 润色：帮我看看这周销量为什么降了。
```

1. **默认推荐**　将本周销量与可比时段对照。根据现有数据定位主要降幅来自哪里，并区分有证据支持的原因和待验证的假设。
2. 分析本周销量下滑。若数据支持，按商品或渠道拆分销量变化，找出降幅最集中的部分，再用现有证据检验可能原因。
3. 分析本周销量下滑的原因。若能从数据中定位下滑开始的时间，就对照同一时段发生的变化，判断哪些解释有证据支持。

回复 1、2 或 3 即可执行对应版本。回复「仅润色」结束。

也可以直接说「用 Promptify 润色这条提示词」，再用白话描述任务。每条都可独立复制，并可在原有范围内补充适用的方法或检查。只想改措辞时，可以在请求中说明。

若只想拿到三个版本，在请求中注明「只给润色结果」即可。选中高风险任务后，Promptify 会先评估影响，再在实际改动前请求明确确认。

### 快速输入示例

```text
promptify：修复登录失败提示
promptify：新增导出 CSV 功能
promptify：重构订单状态计算逻辑，保持行为不变
promptify：给支付回调补测试
promptify：review 当前分支，重点看安全和回归风险
promptify prompt-only：把“优化设置页加载速度”整理成 brief，不要执行
promptify plan-only：制定从 REST 迁移到 GraphQL 的实施计划
promptify prd-only：把“团队模板覆盖”整理成 PRD
promptify：删除旧权限表和迁移脚本
promptify goal：为 docs/plans/cache-cleanup.md 起草长期目标提示词
promptify handoff：换个会话继续刚才的任务
promptify：帮我头脑风暴一下评审分配方案
```

### Bugfix

输入：

```text
promptify：修复登录失败提示
```

输出会类似：

```text
目标：
修复登录失败时的用户可见提示，保持现有登录流程和错误处理风格。

模式：
先生成 brief 并询问是否进入执行阶段。

上下文：
优先检查登录入口、错误处理、已有测试和文档中的登录说明。

要求：
定位失败提示来源，最小范围修复，不改动认证流程；补充或更新相关测试，并运行目标验证命令。最终汇报改动文件、行为变化、验证结果、风险和后续建议。
```

### Feature

输入：

```text
promptify：新增导出 CSV 功能
```

输出会类似：

```text
目标：
为现有列表或报表新增 CSV 导出能力，遵循当前产品交互和权限边界。

模式：
先生成 feature brief，并在用户确认后再进入实现。

上下文：
优先检查相关列表页面、数据查询层、权限判断、现有导出能力和测试覆盖。

要求：
明确导出字段、筛选条件、文件命名和空状态行为；复用现有数据与权限逻辑，避免引入独立导出服务。补充目标测试，并汇报验证命令、行为变化和剩余风险。
```

### Prototype (UI)

输入：

```text
promptify：给设置页草几个布局设计看看
```

输出会类似：

```text
目标：
用一次性 UI 原型探索设置页该长什么样——在现有设置页路由上生成几个结构迥异的布局变体，便于切换对比，定稿后把胜出布局吸收进真实页面、删除其余。

假设：
按 UI 原型处理（只探索界面）。若其实是逻辑或状态问题，执行层应先追问一个澄清问题。

模式：
先生成 brief 并询问是否进入执行阶段。

上下文：
先摸清并沿用项目既有技术栈，包括路由、组件库和样式系统，再定位设置页及其可用数据。新项目采用用户选定的技术栈。项目没有既有技术栈且用户未指定时，使用 Next.js / React + TypeScript + Tailwind CSS + shadcn/ui。交互优先用 React Hooks，复杂状态用 Zustand，服务端状态用 React Query。Mock 用 MSW + Faker.js 并固定 seed，图表用 Recharts，复杂可视化用 ECharts。

要求：
做 3 个结构迥异的变体（布局、信息层级、主操作不同，而非仅换色），命名 VariantA/VariantB/VariantC，在单一路由经 ?variant= 切换并配浮动切换栏（方向键、改写 URL、生产构建隐藏）。保持一次性：不持久化、不接真实写操作、不加测试。最终汇报访问地址与 ?variant= 键、胜出变体，以及“删除或吸收”的处置建议。
```

### Data analysis

输入：

```text
promptify：分析下上周的留存数据
```

输出会类似：

```text
目标：
用关键数字回答一个可验证的上周留存分析问题，并说明用哪些数据、以什么口径判定结论成立——而非泛泛的描述性概览。

假设：
先显式写明数据假设——时间范围、数据粒度（一行代表什么）、口径定义（"活跃""留存"怎么算）、去重与过滤规则、是否含测试或内部流量。

模式：
先生成 brief 并询问是否进入执行阶段。

上下文：
先摸清数据再算数——数据源与访问方式、表结构与字段含义、样本行与行数量级、空值率与分布、时间覆盖范围、已有口径定义或查询，并沿用项目既有分析工具栈。

要求：
保持分析可复现（查询/脚本存档），做数据完整性自检（行数量级、空值率、重复计数、join 基数、时间覆盖）；明显一次性的小探索可放宽，但要说明放宽了什么。不过度解读：给出样本量、区分相关与因果、标注局限。最终汇报结论与关键数字、所用数据与口径、复现方式、做过的完整性校验，以及剩余局限。
```

### Evolve

输入：

```text
promptify：把这个分类 prompt 的准确率优化到 90%
```

输出会类似：

```text
目标：
对 prompts/classifier.md 做代际进化：直到评估契约在标注样本集上报告准确率 >= 0.90，或代数预算（3）用尽——交付最优代、含基线的完整分数曲线与复跑方式，而非一次性改写。

假设：
评估契约：每代用项目现有评分脚本运行候选 prompt，从其 JSON 输出读取准确率；进化前先对原始 prompt 评估一次，记为 gen 0 基线。停止条件：达到目标值、代数用尽、或连续 2 代无提升；预算不符可在此调整。

模式：
先展示 brief，启动多代循环前请用户确认成本。两种执行方式都创建 .claude/agents/evolve-meta.md 和 .claude/agents/evolve-feedback.md。支持 Workflow 时创建 .claude/workflows/ 循环脚本，否则由主会话顺序运行同一个循环。

上下文：
被进化产物及其当前内容、现有评分命令与标注数据、运行环境依赖，以及 shared/evolution-loop.md 中的编排契约。

要求：
按 shared/evolution-loop.md 执行。先把评估契约和 gen 0 基线记录在 history.md。evolve-meta 写出第 1 代，每代的分数进入 score.json 并追加到 history.md。evolve-feedback 读完整历史，写 improvement.md 和下一代。候选改动放在 evolve-runs/run_<id>/ 的副本中。汇报分数曲线、最优代及其差异、各代改进与运行目录。用了 Workflow 就给出脚本与参数，否则给出主会话的续跑起点。得到明确确认后才将最优代回写 prompts/classifier.md。
```

### Refactor

输入：

```text
promptify：重构订单状态计算逻辑，保持行为不变
```

输出会类似：

```text
目标：
重构订单状态计算逻辑，降低复杂度，同时保持现有外部行为和数据结果不变。

模式：
先生成 refactor brief，并在确认后执行。

上下文：
优先检查订单状态入口、调用方、边界条件、已有测试和历史文档。

要求：
先锁定当前行为和测试基线，再做小范围结构调整；不改变状态枚举、接口返回或数据库结构。补充缺失的边界测试，并汇报重构范围、验证结果和兼容性风险。
```

### Review

输入：

```text
promptify：review 当前分支，重点看安全和回归风险
```

输出会类似：

```text
目标：
审查当前分支改动，优先发现安全、权限、数据一致性和回归风险。

模式：
review-only；只输出审查结论，不直接修改文件。

上下文：
优先检查 git diff、相关测试、权限边界、外部输入处理和高风险模块。

要求：
按严重程度列出问题，提供文件位置、影响说明和可执行修复建议；如果没有发现明确问题，说明残余风险和建议补充的验证。
```

### PRD

输入：

```text
promptify prd-only：把“团队模板覆盖”整理成 PRD
```

输出会类似：

```text
问题陈述：
团队希望在保留默认模板的同时，为特定项目或团队维护可覆盖的 brief 模板规则。

解决方案：
定义团队模板覆盖的加载顺序、作用范围、冲突处理和回退行为。

用户故事：
作为团队维护者，我可以为团队项目提供定制模板，并在未配置时继续使用默认模板。

实现决策：
优先设计 Markdown-first 的覆盖约定，不引入服务端、数据库或运行时同步。

测试决策：
用文档示例和模板检查覆盖默认、覆盖冲突、缺失回退等场景。

非目标：
不提供 web UI、云同步、权限系统或跨平台 adapter。

补充说明：
PRD 模式生成文档后停止，不自动进入实现。
```

### 高风险任务

输入：

```text
promptify：删除旧权限表和迁移脚本
```

输出会类似：

```text
目标：
评估旧权限表和迁移脚本的删除需求，确认影响范围和回滚路径。

模式：
analysis-first；涉及 deletion、permission、migration，执行任何 destructive edits 前必须获得明确确认。

上下文：
优先检查数据库迁移历史、权限调用方、部署流程、备份策略和测试覆盖。

要求：
先产出影响分析、依赖清单、验证方案和回滚计划；未经用户明确确认，不删除文件、不修改迁移、不移除权限路径。
```

### Goal Prompt（长期目标提示词）

使用 `promptify goal <任务>` 生成长期目标提示词，也可以用冒号分隔任务，如 `promptify goal: <任务>`。goal 模式负责整理长期任务契约，不启动原生 Goal，不保存执行状态、调度续跑或管理预算。

生成后由用户另行提交给执行者。原生 `/goal` 是否可用以及如何管理生命周期，由宿主决定。下面的前缀和英文标签是 Promptify 的格式约定，不是宿主协议，也不表示所有宿主都支持该命令。

输入：

```text
promptify goal：为 docs/plans/cache-cleanup.md 起草长期目标提示词
```

输出会类似：

```text
/goal 完成 docs/plans/cache-cleanup.md 范围内的缓存清理，每项验收标准均有验证证据。

Scope:
- 先读取 docs/plans/cache-cleanup.md；仅修改其中涉及的缓存模块及相关测试。
- 无关重构和生产配置不在任务范围内。

Constraints:
- 保持现有对外行为，保护无关用户改动。
- 按 checkpoint 推进；每轮对照验收标准分析验证结果，根据证据选择最有希望缩小差距的下一步，记录改动、证据和选择理由，避免无新信息的重复尝试。
- 先用范围内的阅读、实验或测试消除技术不确定性；目标、验收或授权上的关键歧义无法从现有上下文消除时，再询问用户。

Done when:
以下条件全部满足且约束未被违反，才可报告完成：
1. 计划中范围内的每项验收标准都有对应结果与证据。
2. 执行计划或仓库中记录的缓存测试及必要检查，记录准确命令和通过结果。
3. 汇报改动文件、验证证据、风险与剩余事项。

Stop if:
- 经范围内调查仍缺少必要计划、验证依据或关键决策，且必须由用户或外部提供：说明缺失信息和影响。
- 需要破坏性操作、生产变更或扩大范围：先说明操作并获得明确确认。
- 约束内已无可行下一步：说明尝试、证据及解除阻塞所需的信息。连续验证失败本身不是停止理由。
- 停止时区分已验证完成项、未完成项和停止原因；部分完成、阻塞或预算耗尽都不等于目标完成。
```

“持续执行”“直到测试通过”本身不会触发 goal 模式。启动或管理原生 Goal 的请求交由宿主处理。若目标、范围和验证方式已经明确，可以直接使用宿主；Promptify 的价值是统一生成格式，不是增加执行能力。

### 会话交接

输入：

```text
promptify handoff：换个会话继续刚才的任务
```

输出会类似（把下面的块粘贴到新会话）：

```text
Continue this work from the previous session. Finish the login-failure message fix so the targeted test passes.

Context to read first:
- Read src/auth/login.ts, tests/auth/login.test.ts, and CLAUDE.md.
- Run `git status` and `git diff` to confirm the current change set.

Progress so far (do not redo):
- Located the failing message in src/auth/login.ts and drafted a scoped fix.
- Confirmed the existing login flow and error-handling style are untouched.

Where it stopped:
- The fix is drafted but the targeted login test has not been run yet.

Next:
- Run the targeted login test; if it fails, adjust only the message handling.

Constraints:
- Do not change the authentication flow or error enums; keep edits surgical.

Done when:
1. tests/auth/login.test.ts passes.
2. Final report covers changed files, verification, risks, and follow-ups.

Stop if:
- A destructive or scope-expanding change is required — stop and ask first.
```

### 头脑风暴

输入：

```text
promptify：帮我想想怎么做评审分配，还没想清楚
```

skill 会一次只问一个聚焦问题（目的、受众、约束、成功标准），并把它的理解写回给你确认——分清哪些是你说的、哪些是它的假设。按规模分档后，输出会类似：

```text
规模档位：有界（评审流程已存在于仓库）。

理解确认：
你说的是：多人同时抢同一个 PR 评审，导致重复劳动。
我的假设：目标是站内排队分配，不引入外部工具。

设计：
方案 A：在现有评审队列上加认领锁，改动最小（推荐，符合 YAGNI）。
方案 B：新增轮询分配服务，公平但引入新组件。
涉及文件：src/review/queue.ts、tests/review/queue.test.ts。
测试：认领冲突、释放、超时回收。

设计门禁：确认这个设计后，可转成 brief 执行，或整理成 plan / PRD。
```

设计门禁通过前不会有任何实现动作；发现隐藏复杂度（如需要新服务）会停下升级为架构级，给出 2-3 个方案及权衡再确认。

## 支持的任务类型

| 任务 | 模板 |
|---|---|
| 通用任务 | `skills/promptify/shared/templates/task.md` |
| Bugfix / debug | `skills/promptify/shared/templates/bugfix.md` |
| Feature | `skills/promptify/shared/templates/feature.md` |
| Prototype (UI) | `skills/promptify/shared/templates/prototype.md` |
| Data analysis | `skills/promptify/shared/templates/data-analysis.md` |
| Evolve（进化优化） | `skills/promptify/shared/templates/evolve.md` |
| Refactor | `skills/promptify/shared/templates/refactor.md` |
| Test | `skills/promptify/shared/templates/test.md` |
| Review | `skills/promptify/shared/templates/review.md` |
| Docs | `skills/promptify/shared/templates/docs.md` |
| PRD | `skills/promptify/shared/templates/prd.md` |
| Plan | `skills/promptify/shared/templates/plan.md` |
| Goal prompt | `skills/promptify/shared/templates/goal.md` |
| 会话交接（换会话续跑） | `skills/promptify/shared/templates/handoff.md` |
| 头脑风暴（想法转设计） | `skills/promptify/shared/templates/brainstorm.md` |

## 安全规则

详见 `skills/promptify/shared/safety.md`。执行删除、迁移、修改权限或生产配置等高风险操作前，先分析影响并取得明确确认。

## 项目边界

Promptify 的边界记录在 `docs/adr/0001-markdown-first-single-entry.md`。不做的方向记录在 `docs/out-of-scope/`，包括 npm CLI、Codex adapter、web UI / hosted service，以及多 skill 拆分。

维护模板时参考 `skills/promptify/shared/glossary.md` 和 `skills/promptify/shared/template-authoring.md`，保持术语、模式语义和安全门禁一致。

## 版本维护

版本和修改内容统一维护在 `CHANGELOG.md`。版本号按 SemVer 递增：文档或模板小修递增 PATCH，新增模板、模式或显著工作流行为递增 MINOR，破坏性布局或行为变化递增 MAJOR。

## Manual QA

修改 Skill、模板或文档后，按 [Promptify 测试计划](skills/promptify/shared/test-plan.md)
运行适用的命令和手工用例。

## 限制

- 没有 npm CLI、安装器、宿主自动注册。
- Codex 直接加载同一份 Markdown 技能，无需单独的适配器。
- 不提供 Web 界面、运行时服务、托管服务、数据库、云同步、遥测或 MCP 索引器。
- 实际执行受当前会话权限限制。默认流程在生成 brief 后询问是否执行。复述模式下，回复「确认并执行」即可直接开始。
