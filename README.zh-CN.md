# Promptify

[English](README.md)

Promptify 是 Codex 和 Claude Code 共用的技能。用自己的话描述问题，先核对 AI 的理解，或直接拿到一段可复制的提示词。需要约定范围和验收方法时，可以生成任务 brief。

同一句话，可以按需要选择一种用法。

```text
$promptify 复述：订单页明明筛了，导出怎么还是啥都有？
$promptify 润色：订单页明明筛了，导出怎么还是啥都有？我想让它按筛选结果导出。
```

在 Claude Code 中把 `$promptify` 换成 `/promptify` 即可。两个入口共用同一套规则，可以独立使用复述、润色或 brief。

## 结合项目理解你的话

复述和润色先看对话。遇到「咱们项目这个导出」这样的描述，如果代码能解释具体行为，Promptify 会按需只读核对相关代码、测试或文档。它会区分你遇到的问题、项目里能核实的事实和需要你决定的范围。

例如，假设订单列表传了 `salesZone`，导出 Excel 时没有传这个字段，项目也没规定导出页数。复述可能是这样。

> 你希望导出的订单符合列表上选的销售区域。现在列表查询传了区域条件 `salesZone`，导出请求没带这个条件，这可能解释了你看到的现象。
>
> 导出时，你希望只包含当前页，还是包含所有页中符合筛选条件的订单？

回复「所有页」只确定范围。Promptify 会更新复述，等你明确说「确认并执行」后才开始做。也可以先说「确认后再润色，只给最佳版本」，确认理解后得到一段可复制的提示词。

> 修复订单导出未沿用列表销售区域筛选条件的问题。导出所有页中符合 `salesZone` 条件的订单。用跨两页的匹配订单和一条其他区域的订单验证，核对 Excel 中的订单编号与全部匹配项一致。

注明「不读项目」或「只改措辞」即可跳过项目核对。独立的写作请求也无需查看项目。如果请求是「读取 `notes.md` 并总结」，读文件本身属于任务，复述和润色期间不会提前打开它。核对上下文时不会启动应用、跑测试或改文件。

## 生成任务 brief

在 Codex 中输入 `$promptify 修复双击保存时创建两条记录的问题`，在 Claude Code 中输入 `/promptify 修复双击保存时创建两条记录的问题`。

```text
目标：
快速双击保存只创建一条记录，保留正常单击行为。

模式：
先展示 brief，确认后执行。

上下文：
检查保存入口、请求处理逻辑和已有测试。

要求：
只修改重复提交的原因，复用现有检查。报告实际结果和未验证的路径。

验收：
- 先复现重复写入，再用相同输入快速双击，核对实际只新增一条记录。
- 正常单击也只新增一条记录。仅看到按钮禁用不足以确认写入次数。
```

**是否按这份 brief 执行？**

## 什么时候使用

任务很短但上下文复杂、容易误解范围或需要提前约定验收方法时，适合先用 Promptify。范围和做法已经清楚的小修改可以直接交给当前助手。

普通 brief 包含目标、模式、上下文和要求。目标保留你提供的原因。简单任务每项可用一行，直接把检查写在要求里。影响结果的假设会单独列出。复杂、多项验收、长期或高风险任务增加「验收」，高风险操作另列「安全门禁」。每个验收条件写明预期行为和验证方式，执行后再报告实际结果。

Promptify 优先采用你指定的验证方法，再从允许读取的项目文档、测试或 CI 中查找适用的检查。找不到现成命令时，用可复现的操作和预期结果说明怎么验证。禁止读取项目时，将定位检查的工作留给后续执行者。

执行时还要核对相关用例是否真正运行。例如测试文件只有 `test.todo(...)` 时，即使退出码为 0，也要说明验证缺口。可在授权范围内补充能复现问题的断言，或直接检查实际结果。

## 行为

| Codex | Claude Code | 交付和停止位置 |
|---|---|---|
| `$promptify 复述 <需求>` | `/promptify 复述 <需求>` | 结合上下文核对理解，接受纠正，等明确执行指令 |
| `$promptify 润色 <原文>` | `/promptify 润色 <原文>` | 默认三个版本，可指定数量和重点 |
| `$promptify <任务>` | `/promptify <任务>` | 按需只读了解项目，展示 brief，等待执行确认 |
| `$promptify brainstorm <想法>` | `/promptify brainstorm <想法>` | 先对齐理解，再按规模确认设计 |
| `$promptify prd-only <需求>` | `/promptify prd-only <需求>` | 只交付 PRD，不发布到外部系统 |
| `$promptify goal <任务>` | `/promptify goal <任务>` | 只起草一份目标提示词 |
| `$promptify handoff` | `/promptify handoff` | 核实进度，交给新会话或另一个宿主 |
| `$promptify evolve <目标>` | `/promptify evolve <目标>` | 约定评分、预算和文件，确认后按指标迭代 |

输出语言跟随请求，命令、路径和技术标识保持原样。两种写法使用同一个 `SKILL.md`，模式后面的冒号可省略。

只要 brief 时可加输出选项 `prompt-only`，默认只用请求和对话，交付后结束。日常审查和规划可直接交给宿主。旧写法 `review-only` 和 `plan-only` 仍兼容，分别只读返回审查发现和分阶段计划，不执行改动。

## 安装

先把 Promptify 克隆到一个稳定位置。

```bash
git clone https://github.com/cabbage2000-lab/Promptify.git ~/promptify
```

每个工具只选一种安装范围。先检查技能列表，已有 Promptify 时核对来源，避免同名副本。链接整个 `skills/promptify/` 目录，保留 `SKILL.md` 和 `shared/`。

### Codex

按 [Codex 技能文档](https://developers.openai.com/codex/skills/)选择个人目录或项目目录。跨项目使用时运行以下命令。

```bash
mkdir -p ~/.agents/skills
ln -s ~/promptify/skills/promptify ~/.agents/skills/promptify
```

只在一个项目中使用时，在该项目根目录运行以下命令。

```bash
mkdir -p .agents/skills
ln -s ~/promptify/skills/promptify .agents/skills/promptify
```

在 Codex CLI 的 `/skills` 里查看 `promptify`，也可在输入框键入 `$` 选择它。若未显示，重启 Codex。

也可以在项目目录执行一次只读检查。用单引号保留 `$promptify`，避免被 shell 当作变量展开。

```bash
codex exec --ephemeral --sandbox read-only --json '$promptify prompt-only 修复重复保存问题。只用这条消息，不读取项目。'
```

### Claude Code

跨项目使用时运行以下命令。

```bash
mkdir -p ~/.claude/skills
ln -s ~/promptify/skills/promptify ~/.claude/skills/promptify
```

只在一个项目中使用时，在该项目根目录运行以下命令。

```bash
mkdir -p .claude/skills
ln -s ~/promptify/skills/promptify .claude/skills/promptify
```

## 使用

在工作项目的对话框中输入 `$promptify`（Codex）或 `/promptify`（Claude Code），后接相同的请求。以下示例可替换开头的调用标记。也可以在自然语言请求中指定 Promptify。

```text
$promptify 修复登录失败提示
$promptify 复述：我想统计下周的库存预警
promptify：润色，只给最佳版本，修复导出没有沿用订单列表筛选的问题
promptify：把当前讨论整理成 PRD
promptify：帮我想想怎么做团队知识库，还没想清楚
/promptify goal: 起草长期目标提示词，补齐 Promptify 安装说明并验证两种安装方式
```

默认流程先展示紧凑 brief，再询问是否执行。PRD、goal 和 handoff 在交付所选产物后结束。头脑风暴先通过对话澄清想法，设计获认可后再提供后续选项。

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
$promptify 润色：帮我看看这周销量为什么降了。
```

1. **默认推荐**　将本周销量与可比时段对照。根据现有数据定位主要降幅来自哪里，并区分有证据支持的原因和待验证的假设。
2. 分析本周销量下滑。若数据支持，按商品或渠道拆分销量变化，找出降幅最集中的部分，再用现有证据检验可能原因。
3. 分析本周销量下滑的原因。若能从数据中定位下滑开始的时间，就对照同一时段发生的变化，判断哪些解释有证据支持。

回复 1、2 或 3 即可执行对应版本。回复「仅润色」结束。

也可以直接说「用 Promptify 润色这条提示词」，再用白话描述任务。每条都可独立复制，并可在原有范围内补充适用的方法或检查。只想改措辞时，可以在请求中说明。

注明「只给润色结果」可省去执行邀请。也可输入 `$promptify 润色，只给最佳版本：修复双击保存重复写入的问题，重点写清验收方法`。此时只返回一段可复制的提示词，不显示编号。修改需求或取消后，旧编号失效。选中高风险任务后，Promptify 会先评估影响，再在实际改动前请求明确确认。

### Feature

`/promptify prompt-only 新增 CSV 导出，只导出筛选结果，排除无权查看的行`

```text
目标：
导出的 CSV 只包含筛选命中且当前用户有权查看的行。

模式：
获得执行授权后，实现 CSV 导出并验证结果。

上下文：
执行时先查列表查询、权限判断和已有导出逻辑。

要求：
沿用列表的筛选和访问规则，保持页面展示行为不变。
报告测试数据、实际导出结果及未覆盖的边界。

验收：
- 用可见的 A、B 两行筛选出 A，CSV 数据行只有 A。
- 加入匹配条件但当前用户无权查看的 C，导出结果仍只有 A。
```

上面的 `prompt-only` 只起草任务说明。复制给其他会话时，保留后续任务的范围、限制和待授权事项，无需再次生成 brief。

### Prototype (UI)

`/promptify 给设置页草几个布局设计看看`

先明确要比较的界面问题，沿用项目的组件和设计规范。确认执行后，用同一份稳定的示例数据实际打开各方案，验证目标视口、键盘焦点和关键操作。报告访问方式与取舍，隔离真实写入和持久化。

### Data analysis

`/promptify 分析下上周的留存数据`

先说明时间范围、用户粒度和留存定义中的假设。验收时核对去重、关联基数和时间覆盖，提供可复现的查询或步骤、样本量和结论局限。敏感数据只在授权范围内使用。

### Evolve

`$promptify evolve 把这个分类 prompt 的准确率优化到 90%`

先约定评估命令或固定评分标准，说明调用成本、预算和文件，再等待确认。默认最多生成 3 代。原件的 gen 0 准确率若已达 92%，直接报告达标，无需生成候选。

准确率使用 `maximize`。若目标是将 P95 延迟降到 100 ms 以内，使用 `minimize`，保留原始毫秒值。250 ms 需要继续优化，100 ms 即达标。续跑时核对单位、方向、样本及剩余预算。事先约定的独立验证集只用于最终复核，正确性约束仍需满足。

- **Codex** 在当前会话中依次生成候选、按固定方法评分，只在 `evolve-runs/run_<id>/` 保存副本和证据。无需创建代理定义或修改工具配置。
- **Claude Code** 在目标项目的 `.claude/agents/` 下配置两个只读候选生成角色。支持 Workflow 时由 `.claude/workflows/` 中的脚本协调，否则由主会话顺序执行。沿用相同的评分规则和运行目录。

达到目标、用完预算或连续两代未改善最优分数时停止。中断时从已验证的检查点恢复。报告真实分数、最优代、差异和续跑方法，单独取得确认后才能回写原件。

### Refactor

`/promptify 重构订单状态计算逻辑，保持行为不变`

用同一组正常与边界输入，对照修改前后的状态、返回值和副作用。标明无法验证的路径。

### PRD

输入：

```text
promptify prd-only：团队维护者可以为本团队覆盖默认模板，未覆盖时沿用默认值。只讨论团队范围，存储和部署待定。
```

输出会类似：

```text
问题陈述：
团队维护者希望调整本团队的 brief 模板，同时保留默认模板。

解决方案：
为团队指定模板时使用该模板，未指定时继续使用默认模板。

用户故事：
作为团队维护者，我可以替换本团队使用的模板，其他团队仍使用各自的模板。

实现决策：
已确定覆盖范围和回退行为。技术实现尚未确定。

测试决策：
仅为甲团队指定模板 A。用同一输入验证甲团队使用 A，未配置的乙团队使用默认模板。

非目标：
本次不讨论个人或项目级覆盖。

补充说明：
待确认模板的存储方式和部署环境。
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
- 保留单击行为和无关改动。在范围内自主选择可逆的实现细节，有新的可行检查时继续调查。
- 不得削弱断言或跳过失败的检查来宣告成功。

Done when:
1. 先复现问题，再用相同输入对比修复前后双击生成的记录数，修复后为一条。
2. 单击仍生成一条记录。逐项报告最终版本的检查与实际记录数、改动和剩余风险。

Stop if:
- 需要改变验收标准、扩大范围或进行高风险操作时，说明影响并等待明确确认。
- 缺少必要外部资源或已无可行路径时，报告证据、未完成项和恢复条件。
```

多阶段目标还会保留依赖关系、阶段验收和最终集成检查。生成后由用户另行提交。`/goal` 和英文标签是输出约定。Promptify 不启动或管理宿主 Goal，不保存执行状态或计量预算。用户明确给出的限制会连同停止条件保留。仅说「直到测试通过」不会触发起草模式。

### 会话交接

`/promptify handoff`

交接时优先引用文件位置，省略无关原文、凭据和个人数据。保留已撤销和待确认的操作，下一步只写当前允许的动作。以下示例假设单击测试通过后又改了保存入口。

```text
继续处理重复保存问题，确保单击与双击均只创建一条记录。

Context to read first:
- 用 git status 和 git diff 核对保存入口及其测试。

Progress so far (do not redo):
- 修改保存入口前，单击测试通过。已核实之后的入口改动。

Where it stopped:
- 改动后双击仍新增两条记录。单击尚未重测，旧结果只代表改动前的状态。

Next:
- 对照两次请求的触发位置。修复后重新核对单击和双击实际新增的记录数。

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

发现需要新服务时，先暂停并按架构级比较方案。若用户明确将需求缩小为现有流程的局部调整，可以改用有界设计，沿用已确认的信息。调整后仍需确认新设计，实施另行授权。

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
| Docs | `skills/promptify/shared/templates/docs.md` |
| PRD | `skills/promptify/shared/templates/prd.md` |
| Goal prompt | `skills/promptify/shared/templates/goal.md` |
| 会话交接（换会话续跑） | `skills/promptify/shared/templates/handoff.md` |
| 头脑风暴（想法转设计） | `skills/promptify/shared/templates/brainstorm.md` |

## 安全规则

[安全规则](skills/promptify/shared/safety.md)按实际动作判断风险。审查支付代码保持只读。修改支付逻辑、读取凭据、覆盖未提交的工作、外发敏感数据或部署前，先说明影响和恢复方案，再取得具体授权。宿主权限和执行环境负责实际访问控制，提示词无法保证拦截危险操作。

## 项目边界与验证

只分发 `skills/promptify/` 中的 Markdown，保留同目录的 `shared/`。Codex 和 Claude Code 共用一份技能。安装、行为、回归和发布验收均使用本地 Codex。项目不提供 npm CLI、安装器、宿主适配器、Web 界面、运行时服务、数据库、云同步、遥测或 MCP 索引器。

维护者在仓库根目录运行 `node --test tests/*.test.mjs` 和 `git diff --check HEAD`。Node.js 仅供仓库检查使用。每个 PR 运行 `Promptify checks`。模型路由、工具调用和实际效果另按[测试计划](skills/promptify/shared/test-plan.md)验证。

可选的多轮评测使用本地 Codex 和临时样例文件，会消耗模型额度。运行 `node tests/local-codex.mjs acknowledge confirm correct` 可核对复述、确认和纠正需求的行为。复核回复和工具调用时可参考[回归记录](docs/behavior-regression-report.md)。

参见[术语表](skills/promptify/shared/glossary.md)、[模板编写规则](skills/promptify/shared/template-authoring.md)、[架构决策](docs/adr/)和[不支持的方向](docs/out-of-scope/)。版本按 SemVer 记录在 [CHANGELOG.md](CHANGELOG.md)。
