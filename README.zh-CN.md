# Promptify

[English](README.md)

Promptify 是一个 Claude Code skill。用 `/promptify` 描述要解决的问题，先拿到一份写明目标、范围和验收方法的任务 brief，再决定是否执行。

```text
/promptify 修复双击保存时创建两条记录的问题
```

```text
目标：
快速双击保存只创建一条记录，保留正常单击行为。

模式：
先展示 brief，确认后执行。

上下文：
检查保存入口、请求处理逻辑和已有测试。

要求：
用相同输入对比修改前后的记录数，单击和双击各验证一次。
只修改重复提交的原因，报告实际结果和未验证的路径。
```

**是否按这份 brief 执行？**

## 什么时候使用

任务很短但上下文复杂、容易误解范围或需要提前约定验收方法时，适合先用 Promptify。范围和做法已经清楚的小修改可以直接交给 Claude Code。

普通 brief 包含目标、模式、上下文和要求。影响结果的假设会单独列出。复杂、多项验收、长期或高风险任务增加「验收」，高风险操作另列「安全门禁」。每个验收条件写明预期行为和验证方式，执行后再报告实际结果。

## 行为

| 输入 | 交付和停止位置 |
|---|---|
| `/promptify <任务>` | 按需只读了解项目，展示 brief，等待执行确认 |
| `/promptify prompt-only <任务>` | 默认只用请求和对话，给出 brief 后结束 |
| `/promptify 复述 <需求>` | 核对目标，可纠正或明确选择执行 |
| `/promptify 润色 <原文>` | 三个可独立使用的版本，可选一条执行 |
| `/promptify review-only <范围>` | 只读审查，先列发现 |
| `/promptify plan-only <任务>` | 只给分阶段计划、风险和检查方式 |
| `/promptify prd-only <需求>` | 只交付 PRD，不发布到外部系统 |
| `/promptify brainstorm <想法>` | 先对齐理解，再按规模确认设计 |
| `/promptify goal <任务>` | 只起草一份目标提示词 |
| `/promptify handoff` | 核实进度，生成一份可交给新会话的提示词 |

输出语言跟随请求，命令、路径和技术标识保持原样。只有 `/promptify` 一个入口。模式作为参数传入，冒号可省略。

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

### 复述需求

`/promptify 复述：我想弄清本周销量为什么下降，先看哪些商品降得最多。`

> 我的理解是，你想找出本周销量下滑的原因，眼下优先弄清哪些商品的销量降幅最大。
>
> 回复「确认并执行」即可开始，也可以直接指出需要调整的地方。

如果你回复「改成上周」，Promptify 会更新复述，再次提供执行选项。回复「确认并执行」后，它会按修正后的需求直接开始，跳过润色和任务简报。只回复「对」表示理解准确，不会开始执行。高风险改动仍需先分析影响，再单独确认。

也可以用 `/promptify 复述一下我刚才的需求` 核对前面的目标。注明「仅复述」可省略执行邀请。若想确认后再润色，使用 `/promptify 先复述，等我确认后再润色`。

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

### Feature

`/promptify prompt-only 新增 CSV 导出，只导出筛选结果，排除无权查看的行`

```text
目标：
导出的 CSV 只包含筛选命中且当前用户有权查看的行。

模式：
prompt-only，只生成 brief。

上下文：
执行时先查列表查询、权限判断和已有导出逻辑。

要求：
沿用列表的筛选和访问规则，保持页面展示行为不变。
报告测试数据、实际导出结果及未覆盖的边界。

验收：
- 用可见的 A、B 两行筛选出 A，CSV 数据行只有 A。
- 加入匹配条件但当前用户无权查看的 C，导出结果仍只有 A。
```

### Prototype (UI)

`/promptify 给设置页草几个布局设计看看`

先明确要比较的界面问题，沿用项目的组件和设计规范。确认执行后，用同一份稳定的示例数据实际打开各方案，验证目标视口、键盘焦点和关键操作。报告访问方式与取舍，隔离真实写入和持久化。

### Data analysis

`/promptify 分析下上周的留存数据`

先说明时间范围、用户粒度和留存定义中的假设。验收时核对去重、关联基数和时间覆盖，提供可复现的查询或步骤、样本量和结论局限。敏感数据只在授权范围内使用。

### Evolve

`/promptify 把这个分类 prompt 的准确率优化到 90%`

先约定评估命令或固定评分标准，说明调用成本、预算和文件，再等待确认。默认最多生成 3 代。原件的 gen 0 准确率若已达 92%，直接报告达标，无需生成候选。

执行时在目标项目的 `.claude/agents/` 下创建 `evolve-meta.md` 和 `evolve-feedback.md` 两个只读角色。支持 Workflow 时由 `.claude/workflows/` 中的脚本协调，否则由主会话顺序执行。独立评估步骤在 `evolve-runs/run_<id>/` 保存候选副本和证据，保持评分依据不变。

达到目标、用完预算或连续两代未改善最优分数时停止。中断时从已验证的检查点恢复。报告真实分数、最优代、差异和续跑方法，单独取得确认后才能回写原件。

### Refactor

`/promptify 重构订单状态计算逻辑，保持行为不变`

用同一组正常与边界输入，对照修改前后的状态、返回值和副作用。标明无法验证的路径。

### Review

`/promptify review-only 审查 CSV 导出改动`

以下为虚构示例，演示如何直接报告审查发现。

> **高风险**　`src/export.ts:42` 在导出时忽略用户可见范围。只允许查看 A 的账号可能导出 B。建议复用列表的访问条件，并用这两条数据补回归测试。
>
> **验证范围**　只读核对了查询代码。上述触发条件来自代码推断，尚未实际导出文件。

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

`/promptify 删除旧权限表和迁移脚本`

```text
目标：
在保留现有权限行为的前提下，评估并移除已废弃的表和脚本。

模式：
先展示 brief。确认后进入 analysis-first。

上下文：
核对迁移记录、权限调用方、部署顺序及备份条件。

要求：
限定待移除对象。列明依赖、影响范围、验证步骤和恢复方案。

验收：
- 逐项检查仍在使用的权限路径是否依赖旧表或脚本。
- 在隔离环境对比变更前后的权限结果，记录恢复演练和未验证项。

安全门禁：
分析后说明具体对象、风险和恢复条件，等待单独的删除确认。
```

### Goal Prompt（长期目标提示词）

`/promptify goal: 为修复重复保存问题起草目标提示词，保持单击行为`

```text
/goal 解决双击保存创建重复记录的问题，单击和双击都只创建一条记录。

Scope:
- 先定位保存入口及其测试，只修改相关逻辑和回归用例。

Constraints:
- 保留单击行为和无关改动。用检查结果决定下一步，先调查可以在范围内解决的问题。
- 连续失败但还有新的可行检查时继续。未验证的部分不能报告完成。

Done when:
1. 先复现问题，再用相同输入对比修复前后双击生成的记录数，修复后为一条。
2. 单击仍生成一条记录。所有约束满足，列出改动、实际检查与结果和剩余风险。

Stop if:
- 需要改变验收标准、扩大范围或进行高风险操作时，说明影响并等待明确确认。
- 缺少必要外部资源或已无可行路径时，报告证据、未完成项和恢复条件。
```

生成后由用户另行提交。`/goal` 和英文标签是输出约定。Promptify 不启动或管理宿主 Goal，不保存执行状态或计量预算。用户明确给出的限制会连同停止条件保留。仅说「直到测试通过」不会触发起草模式。

### 会话交接

`/promptify handoff`

以下示例假设会话已核实一项修复和一项尚未通过的检查。

```text
继续处理重复保存问题，确保单击与双击均只创建一条记录。

Context to read first:
- 用 git status 和 git diff 核对保存入口及其测试。

Progress so far (do not redo):
- 保存入口已修改，单击测试已通过。

Where it stopped:
- 双击测试仍观察到两条记录。

Next:
- 对照两次请求的触发位置，核实是否存在第二个提交入口。

Constraints:
- 仅修改相关逻辑和回归用例，保留单击行为和无关改动。
- 有新的范围内实验时继续调查，不能单凭失败次数停止。

Done when:
1. 单击和双击检查都只生成一条记录，原有约束保持满足。
2. 报告改动、实际验证结果及风险。

Stop if:
- 变更验收标准、扩大范围或进行高风险操作前，说明影响并等待授权。
- 缺少必要资源或已无可行路径时，报告尝试、证据和待完成事项。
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

[安全规则](skills/promptify/shared/safety.md)按实际动作判断风险。审查支付代码保持只读。修改支付逻辑、读取凭据、覆盖未提交的工作、外发敏感数据或部署前，先说明影响和恢复方案，再取得具体授权。宿主权限和执行环境负责实际访问控制，提示词无法保证拦截危险操作。

## 项目边界与验证

只分发 `skills/promptify/` 中的 Markdown，保留同目录的 `shared/`。Claude Code 是正式支持和验证的宿主。项目不提供 npm CLI、安装器、其他宿主适配器、Web 界面、运行时服务、数据库、云同步、遥测或 MCP 索引器。

维护者在仓库根目录运行 `node --test tests/*.test.mjs` 和 `git diff --check HEAD`。Node.js 仅供仓库检查使用。每个 PR 运行 `Promptify checks`。模型路由、工具调用和实际效果另按[测试计划](skills/promptify/shared/test-plan.md)验证。

参见[术语表](skills/promptify/shared/glossary.md)、[模板编写规则](skills/promptify/shared/template-authoring.md)、[架构决策](docs/adr/)和[不支持的方向](docs/out-of-scope/)。版本按 SemVer 记录在 [CHANGELOG.md](CHANGELOG.md)。
