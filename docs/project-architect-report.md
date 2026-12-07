<!-- project-architect-skills sha256=a1571b21b9e785e1253743073994a67eceb4cd6b10ab4e3b51b20f01d89bd14b -->

# 项目治理报告

最终工作区复检（Promptify 单一 Skill、单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界、单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属、SKILL.md、shared 规则与任务模板、Claude Code 安装与结构化输出入口）。已修复 5 项，待验证 1 项。
覆盖尚不完整的入口　Claude Code 安装与结构化输出入口。

| 入口 | 问题或用例 | 当前状态 | 来源 | 实测 |
| --- | --- | --- | --- | --- |
| Promptify 单一 Skill | 新用户可按双语 README 安装并通过唯一 Claude Code Skill 入口试用 | 已修复 | 本轮 | 初检　个人 ln -s 返回 1；项目未形成发现路径；入门样例文件未进公开归档；补建路径后链接内 26 个 Markdown 均可读。隔离 CLI 初始化仅注册 /promptify。。收尾　双语 README 的两种安装各自从干净目录复验。四个实例的 Claude Code 2.1.326 初始化均发现 /promptify，入门样例不依赖缺失文件。 |
| 单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属 | 已记录的个人和项目级发现路径能读取完整 Skill 包 | 通过 | 本轮 | 初检　个人用户目录缺父目录时 ln -s 返回 1。项目仅放入仓库时发现列表为空；建立项目级链接后出现 promptify，且 26 个 Markdown 均可读。。收尾　两种安装均读取最终工作区的 27 份 Skill Markdown，其中含 15 个模板和并行新增的规则文件。SKILL 的 12 个共享路径或通配位置与路由表的 15 个模板引用全部解析。 |
| SKILL.md、shared 规则与任务模板 | 显式输出模式先确定只读边界，安全门禁约束真实执行 | 已修复 | 本轮 | 初检　默认无三个显式模式的收尾分支。通用模式称高风险自动分析，专用输出分支保留只输出；prompt-only 两处读取限制不同。静态契约证据。。收尾　静态重放六个代表请求。专用模式按共用规则终止，Prompt-only 默认不读项目，进入高风险执行前需要分析与明确确认。 |
| SKILL.md、shared 规则与任务模板 | 原型模板对已有项目栈、用户指定栈和默认栈有一致优先级 | 已修复 | 本轮 | 初检　用户未指定满足上下文处的「或」，同时既有 Vue 项目满足复用规则。模板有两条互斥指令。。收尾　现有 Vue/Vite、空项目指定 SvelteKit、空项目无指定分别匹配既有、显式、默认三个分支。双语示例一致。 |
| 单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 | 无 Workflow 的 Evolve 分支能交代产物与复跑入口 | 已修复 | 本轮 | 初检　主流程明确回退，模板仍无条件承诺 Workflow，复跑说明只使用脚本或 Workflow 的恢复入口。。收尾　静态重放两种宿主能力和中断情形。有 Workflow 时引用脚本参数，无 Workflow 时依据已有运行目录和验证过的检查点续跑；成本、预算、基线和回写确认仍适用。 |
| Claude Code 安装与结构化输出入口 | QA 能逐个识别缺失的模板必填标题 | 已修复 | 本轮 | 初检　当前 15 个模板完整。两个负例在现有 OR 扫描下均返回 0。。收尾　15 个真实模板退出 0；临时移除 bugfix 的要求及 PRD 的补充说明时，检查各自报告确切缺项并退出 1。 |
| Claude Code 安装与结构化输出入口 | Claude Code 真正生成单块 Goal prompt 的端到端验证 | 待验证 | 本轮 | 隔离探针确认命令注册和安装资源。该探针没有连接模型，输出块、旧意图路由和工具调用仍缺实跑证据。 |

## 初检结果

| 质检项 | 是否通过 | 说明 |
| --- | --- | --- |
| 必要文档 | ❌ 未通过 | 双语 README 的安装步骤不能从干净目录跑通，Goal 入门样例引用公开归档不存在的文件。六份 ADR 与 Claude Code、Codex 项目指引可定位。 入口　Promptify 单一 Skill |
| 架构图 | 不适用 | 唯一 Skill 的读取顺序、共享资源与门禁可以从现有文字追踪，补图不适用。 入口　单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 |
| architecture_drift | ❌ 未通过 | Evolve 有无 Workflow 的回退契约未同步至模板与复跑说明。安装后由 Claude Code 发现唯一 /promptify，部分裸冒号例仍需要标明为意图提示。 入口　单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 |
| 目录结构 | ❌ 未通过 | 个人安装缺父目录，整仓放入项目后 Claude Code 无法发现。补个人或项目级规范链接后，26 个 Markdown 文件含全部模板均可读。 入口　单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属 |
| 代码异味 | ❌ 未通过 | 输出模式的停止点、项目读取权限与高风险路由存在冲突。已有技术栈且用户未指定的原型请求同时命中复用和默认规则。方法级指标不适用。 入口　SKILL.md、shared 规则与任务模板 |
| 行为验证 | ❌ 未通过 | Claude Code 2.1.326 初始化只发现 /promptify。14 个非 PRD 模板与 PRD 的标题目前齐全，但两个缺单标题负例均被现有 QA 放过。模型生成结果待验证。 核对范围：Claude Code 安装与结构化输出入口（部分已查） |

## 必要文档

**项目规模**　小项目（独立维护单元 1 个，自维护文件 42 个）

**规模依据**　HEAD 96022f4 的 git ls-tree -r --name-only HEAD 共 42 个自维护跟踪文件、skills/promptify/SKILL.md:1-12 定义单一 Claude Code Skill，整仓以 Markdown 为主并包含一个 .gitignore

**本轮检查重点**　从双语 README 首次安装并调用 Skill，从项目指引确认改动与 QA，再追溯当前 ADR。

**检查结果**　发现问题

**项目资料完整性**　已核对本轮相关资料

### 已查范围

- README.md 与 README.zh-CN.md 的安装、使用、维护、边界及 Manual QA
- skills/promptify/SKILL.md，shared 下的 brief-standard.md、task-routing.md、safety.md、glossary.md、test-plan.md 与相关模板
- 仓库根 AGENTS.md、CLAUDE.md，docs/adr/ 下六个决策，CHANGELOG.md 与 git 历史使用证据
- Git 只读公开跟踪范围。已用 git check-ignore 核对 .gitignore:48、51、77 排除的本地脚本、私有计划和 Claude Code 本地设置，评估只引用公开文件中的路径和行为。
- 临时目录提取 git archive HEAD，复验公开安装步骤、样例文件存在性、缺失区块后的 QA 命令。真实宿主调用仅对照 Claude Code 文档。

### 按文档类别检查

#### 产品文档

| 内容 | 状态 | 当前结论 | 核对依据 |
| --- | --- | --- | --- |
| 项目用途 | 范围内未发现 | 两版 README 说明输入是简短开发意图，交付是上下文感知的 brief，执行前由用户决定是否继续。 | README.md:5-17、README.zh-CN.md:3-15、skills/promptify/SKILL.md:25-42 |
| 主要流程与业务规则 | 范围内未发现 | 双语示例和项目内规则说明默认 prompt-first、执行确认与独立输出模式。产物区块、语言与安全门禁有明确规则，可以据此核对行为。 | README.md:29-35、README.zh-CN.md:27-33、skills/promptify/SKILL.md:25-55、skills/promptify/shared/brief-standard.md:62-146 |

#### 技术文档

| 内容 | 状态 | 当前结论 | 核对依据 |
| --- | --- | --- | --- |
| 启动或最小使用示例 | 发现问题 | **与实现不符**　全新目录无 ~/.claude/skills 时，个人安装步骤的 ln -s 返回 1（No such file or directory）。将完整仓库放进目标项目后，Claude Code 的项目发现路径下仍没有 SKILL.md。通用 Usage 的 Goal 示例还引用公开归档不存在的私有计划。 | README.md:86-112、README.zh-CN.md:84-110、.gitignore:51、https://code.claude.com/docs/en/skills#skills-locations |
| 必要配置 | 不适用 | Skill 包只依赖 Claude Code 的本地 Skill 安装位置和目录中的 Markdown；项目没有额外必填应用配置，安装目录已纳入 usage。 | skills/promptify/SKILL.md:1-23、README.md:84-97、docs/adr/0001-markdown-first-single-entry.md:21-35 |
| API 说明 | 不适用 | 项目交付物为单个 Claude Code Skill。对外输入和输出通过 Skill 的自然语言示例说明，目录内没有供调用者单独接入的 API、库、事件或运行协议。 | README.md:99-112、skills/promptify/SKILL.md:1-8、docs/adr/0001-markdown-first-single-entry.md:21-27 |
| Claude Code 项目指引 | 范围内未发现 | 仓库历史记录 Claude Code 参与维护。根目录 CLAUDE.md 明确工作目录、术语、规则归属、模式与验证；公开跟踪入口未发现嵌套指引。 | b54f4fb 的 Co-Authored-By 提交记录、CLAUDE.md:3-68、https://code.claude.com/docs/en/memory |
| Codex 项目指引 | 范围内未发现 | 本次用户提供了在目标仓库生效的 Codex 项目指引。根 AGENTS.md 有范围、维护与验证规则，跟踪文件中无嵌套 AGENTS 或 override。开发工具指引与产品的 Claude Code 分发范围是两回事。 | 本次会话用户提供的仓库级指引、AGENTS.md:3-68、https://learn.chatgpt.com/docs/agent-configuration/agents-md |
| WorkBuddy 项目指引 | 不适用 | 公开开发指引和配置检索未发现该工具用于本项目的记录。 | git ls-files -- .codebuddy CODEBUDDY.md 无结果、git grep -ni -e workbuddy -e codebuddy HEAD 无结果、AGENTS.md:3-27、CLAUDE.md:3-26 |

#### 架构文档

| 内容 | 状态 | 当前结论 | 核对依据 |
| --- | --- | --- | --- |
| 模块职责与依赖 | 范围内未发现 | 单 Skill 入口依赖同目录的共享 Markdown 规则和模板；维护者能从入口找到路由、生成、安全、编排和设计门禁的源文件。仓库目录说明与指引足以定位修改。 | README.md:37-84、README.zh-CN.md:35-82、AGENTS.md:12-38、skills/promptify/SKILL.md:10-42 |
| 架构决策记录（ADR） | 范围内未发现 | 六份 ADR 说明 Markdown-first 单入口、brief 原则、宿主生成编排、会话交接、头脑风暴和原生 Goal 边界的动机与后果。可从这些记录判断分发和维护范围。ADR 0004 的兼容写法可随使用说明补一句它是意图提示。 | docs/adr/0001-markdown-first-single-entry.md:7-35、docs/adr/0002-karpathy-principles-as-brief-default.md:7-43、docs/adr/0003-host-generated-orchestration.md:7-41、docs/adr/0004-add-handoff-task-type.md:7-23、docs/adr/0005-add-brainstorm-task-type.md:7-28、docs/adr/0006-goal-prompt-host-boundary.md:7-25 |

#### 测试文档

| 内容 | 状态 | 当前结论 | 核对依据 |
| --- | --- | --- | --- |
| 验证改动的方法 | 发现问题 | **内容不完整**　现有 QA 有命令和部分预期，但核心模板及 PRD 扫描用 OR。临时副本删除 bugfix 的要求区块和 PRD 的补充说明区块后，两条扫描各自仍返回 0。检查单还提及仓库现已淘汰的 adapter 行为与文件。 | skills/promptify/shared/test-plan.md:7-46、README.md:508-520、README.zh-CN.md:506-518、AGENTS.md:50-62、CLAUDE.md:56-68、docs/adr/0001-markdown-first-single-entry.md:21-27 |

#### 部署文档

| 内容 | 状态 | 当前结论 | 核对依据 |
| --- | --- | --- | --- |
| 部署说明 | 不适用 | 当前交付形态为手动安装的本地 Claude Code Skill，无独立服务部署或运维工作。安装步骤在 usage 核对。 | docs/adr/0001-markdown-first-single-entry.md:21-35、README.md:86-99、README.md:522-527 |

### 文档冗余

| 状态 | 对照内容与维护影响 | 核对依据 | 合并建议 |
| --- | --- | --- | --- |
| 发现问题 | 标准 QA 的五条命令各自维护于测试计划、双语 README 与两份工具指引。AGENTS.md:23 已定位 test-plan 为 QA 清单源。 测试规则或命令变化需要修改五份 Markdown，漏改时维护者能读到不同版本的 QA 步骤。双语使用示例和工具特定规则仍有各自的读者。 | skills/promptify/shared/test-plan.md:35-46、README.md:508-520、README.zh-CN.md:506-518、AGENTS.md:50-62、CLAUDE.md:56-68 | 保留 skills/promptify/shared/test-plan.md:35-46。双语 README 和工具指引引用标准命令及预期结果，保留各自语言的运行时机和对实际改动相关性、安全边界的独有说明。 |

### 建议补写

#### 技术文档

- **启动或最小使用示例**　首次安装者会卡在建链接或打开目标项目后找不到 Skill。使用随仓示例的人拿不到示例要求的输入文件。 **补写位置**　双语 README 的安装和使用章节。列出个人及项目级目录和 mkdir -p 步骤，把完整 skills/promptify 目录链接或复制到明确的加载位点，保留 shared/。用已跟踪 ADR 或自足任务作 Goal 示例，写明在 Claude Code 中确认发现 Skill并用安全的只生成 brief 请求验证。

#### 测试文档

- **验证改动的方法**　接手者可能把找到了任意标题误读为每个必填区块都存在。查 README 的维护者也缺少直接通往分变更类型清单和手工 Goal 用例的链接。 **补写位置**　在现有 test-plan.md 集中维护 QA，保留现有 Goal 用例和不同改动类型。逐模板逐必填标签核验，定义成功及失败的输出和退出码，更新 adapter 残留用语，四个入口引用该段。

### 专项核对

本轮选定 1 项检查范围，完整核对 1 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 必要文档 | Promptify 单一 Skill | 已查 |  |

## 架构图

**检查结果**　不适用。本轮范围内无需交接模块关系，依据见适用性说明。

**资料完整性**　已核对本轮相关资料

**适用性**　不适用。单个 Markdown 入口按顺序读取 shared 规则再选模板，技能正文已经列出依赖、分支和执行门禁。README 指明宿主承担实际读写与验证，evolve 契约和 Goal 边界各有可追溯的独立说明。这一范围用现有步骤和职责表即可交接（README.md:27、README.md:84、skills/promptify/SKILL.md:25、skills/promptify/shared/evolution-loop.md:11、docs/adr/0006-goal-prompt-host-boundary.md:13）

### 已查范围

- HEAD 96022f4 的 42 个 Git 跟踪文件。盘点 README、CLAUDE.md、docs/adr/、docs/out-of-scope/ 和 skills/promptify/ 的图件、内嵌标记及引用，公开范围内无架构图
- 顺查 skills/promptify/SKILL.md 的默认流程和模式、shared/task-routing.md 的模板映射，以及默认执行、evolve 和 Goal 的宿主边界
- 按 git check-ignore 核对 .claude/settings.local.json、docs/superpowers/ 和 sync-to-user.sh 的本地边界

### 专项核对

本轮选定 1 项检查范围，完整核对 1 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 架构图 | 单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 | 已查 |  |

## 架构依赖检查

**检查结果**　发现问题

### 已查范围

- HEAD 96022f4 中 26 个打包文件。核对唯一 SKILL.md、入口 14 个 shared 引用模式、路由 15 个不同模板引用，全部有跟踪目标
- 追踪 Claude Code 的实际加载边界、共享内容选择、确认后生成目标项目产物，以及 Goal 输出交由用户另行提交；仅对照静态契约与官方注册机制

### 模块层面关联诊断

- **架构漂移 · Skill 与 shared 资源依赖及 Goal 边界**　范围内未发现。SKILL.md 是唯一打包入口，所有入口规则和路由模板都在包内。Goal 由模板生成文本，用户另行提交，原生 Goal 交由宿主。brainstorm 中唯一包外 ADR 路径为背景出处，流程正文已表明产品边界，执行步骤不依赖读取该文件（docs/adr/0001-markdown-first-single-entry.md:21、skills/promptify/SKILL.md:12、skills/promptify/shared/brainstorm.md:93、docs/adr/0006-goal-prompt-host-boundary.md:13、skills/promptify/shared/templates/goal.md:3）
- **架构漂移 · Evolve 顺序回退的宿主依赖在模板和复跑说明中变为必需**　发现问题。ADR 允许无 Workflow 时顺序运行，运行契约也定义了该分支；evolve 模板和两份 README 的确认提示却直接承诺生成 .claude/workflows/ 脚本，模板与编排契约将复跑或续跑绑定到脚本或 Workflow 恢复机制（分层约定 docs/adr/0003-host-generated-orchestration.md:22、实际调用 skills/promptify/shared/templates/evolve.md:12、skills/promptify/shared/templates/evolve.md:18、skills/promptify/shared/evolution-loop.md:129、skills/promptify/shared/evolution-loop.md:147、README.md:253、README.zh-CN.md:251）
  - 维护影响　没有 Workflow 能力时，用户在确认前收到与实际执行分支不符的产物承诺，完成时也缺少该分支的复跑和续跑入口说明
  - 建议　同步模板、编排契约和双语示例的宿主能力分支，明确各分支的产物、成本提示与复跑信息，保留目标项目和用户确认边界
- **架构漂移 · 路由示例把未注册的冒号拼写呈现为裸输入**　发现问题。单独安装的包只有 promptify 一个目录名和 frontmatter 名。Claude Code 按这个名称发现 /promptify，包未提供四个冒号名称的独立入口。路由表将这些拼写列为裸输入，其中 :goal 的共享规范另行明确它是兼容意图提示。普通对话中对已加载 Skill 可继续保留上述意图（分层约定 docs/adr/0001-markdown-first-single-entry.md:23、实际调用 skills/promptify/shared/task-routing.md:45、skills/promptify/shared/task-routing.md:50、skills/promptify/shared/task-routing.md:57、skills/promptify/SKILL.md:2、skills/promptify/shared/brief-standard.md:81、skills/promptify/shared/brief-standard.md:118、skills/promptify/shared/brief-standard.md:131、https://code.claude.com/docs/en/skills#name-and-namespace）
  - 维护影响　用户把示例原样作为斜杠入口输入时，Claude Code 无法从已安装包找到对应名称。共享路由例子表达的是 Skill 加载后的语义，容易被误当作宿主注册承诺
  - 建议　给出单 Skill 内可复验的模式表达，标清仍受理的旧文本提示，仅在宿主支持的真实入口展示斜杠调用

### 专项核对

本轮选定 1 项检查范围，完整核对 1 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| architecture_drift | 单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 | 已查 |  |

## 目录结构

**检查结果**　发现问题

### 已查范围

- 基线 96022f4。核对 Git 跟踪的 skills/promptify/、双语 README、AGENTS.md、CLAUDE.md 与相关 ADR。
- 按 .gitignore:48、.gitignore:51、.gitignore:77 核对本地同步脚本、私有会话材料和本地配置的边界。本轮取证使用 Git 归档的公开跟踪文件。
- 在 /private/tmp 独立复现个人和项目目录布局、链接和引用解析。以平台官方文档核对发现规则。覆盖文件系统及静态内容，Claude Code 会话中的实际生成另行验证。

### 路径对照

| 实际路径 | 预期归属 | 结论 | 对照说明 | 核对依据 |
| --- | --- | --- | --- | --- |
| skills/promptify/SKILL.md | skills/promptify/SKILL.md | 符合约定 | 明确约定。同版 Git 交付树只有一个 Skill 入口，入口声明 name: promptify。随包 Markdown 共 26 个，其中有 15 个任务模板。 | AGENTS.md:14、docs/adr/0001-markdown-first-single-entry.md:23、skills/promptify/SKILL.md:2 |
| skills/promptify/shared/ 和 skills/promptify/shared/templates/ | 随 skills/promptify/SKILL.md 一同交付且可用 Skill 根目录下的 shared/ 相对路径解析 | 符合约定 | 明确约定。从 Git 归档重建安装目录，15 个唯一的反引号引用路径或通配式均可解析。正确建立链接后，26 个 Markdown 与 Git 归档逐字节相同。 | AGENTS.md:32、AGENTS.md:33、skills/promptify/SKILL.md:12、skills/promptify/SKILL.md:27 |
| README.md 与 README.zh-CN.md 的个人安装示例 | 创建 ~/.claude/skills/ 后，将 skills/promptify 链接至 ~/.claude/skills/promptify | 偏离约定 | 明确约定。按 Claude Code 的个人 Skill 发现路径安装。已有 .claude 但没有 skills/ 的临时用户目录中，示例 ln -s 返回 1 并且未创建链接。 | README.md:94、README.zh-CN.md:92、https://code.claude.com/docs/en/skills |
| README.md 与 README.zh-CN.md 的项目级安装说明 | 将完整 skills/promptify/ 复制或链接到项目的 .claude/skills/promptify/ | 偏离约定 | 明确约定。归档解到目标项目的 promptify/ 内后，文件实际位于 promptify/skills/promptify/SKILL.md。Claude Code 的项目发现位置仍不存在。补建项目级链接后，官方位置可读入口和模板。 | README.md:97、README.zh-CN.md:95、https://code.claude.com/docs/en/skills |
| README.md 与 README.zh-CN.md 的交付目录树 | 在两份 README 的 shared/ 子树中列出 shared/principles.md | 偏离约定 | 明确约定。实际交付目录与 README 目录树的文件名对照发现一个遗漏。Skill 将 principles.md 列为默认行为必读文件，ADR 记载它承载每份简报统一的原则。 | README.md:56、README.zh-CN.md:54、skills/promptify/SKILL.md:16、skills/promptify/SKILL.md:27、docs/adr/0002-karpathy-principles-as-brief-default.md:24 |
| skills/promptify/shared/test-plan.md | skills/promptify/shared/test-plan.md | 符合约定 | 明确约定。AGENTS.md 明确该处是手工 QA 清单源。Skill 的运行资料列表没有读取该清单。清单、双语 README、AGENTS.md、CLAUDE.md 中的五组 shell 命令当前一致，命令从仓库根目录运行。 | AGENTS.md:23、skills/promptify/SKILL.md:10、skills/promptify/shared/test-plan.md:14、skills/promptify/shared/test-plan.md:35、README.md:508、README.zh-CN.md:506、CLAUDE.md:58 |

### 建议调整

- **README.md 与 README.zh-CN.md 的个人安装示例 → 创建 ~/.claude/skills/ 后，将 skills/promptify 链接至 ~/.claude/skills/promptify**　首次安装者无法完成文档步骤。双语示例应创建父目录并从干净目录重放。
- **README.md 与 README.zh-CN.md 的项目级安装说明 → 将完整 skills/promptify/ 复制或链接到项目的 .claude/skills/promptify/**　按文字仅把仓库放进项目无法在默认项目路径发现 Promptify。双语说明应给出实际目标路径和保持 shared/ 同级的步骤。
- **README.md 与 README.zh-CN.md 的交付目录树 → 在两份 README 的 shared/ 子树中列出 shared/principles.md**　维护者依目录树定位简报原则时会漏掉其源文件。现有全部目录链接仍完整交付该文件。

### 修改源与生成产物同步

**不适用**

- 修改源　skills/promptify/ 的 Markdown
- 交付产物　README 指向待安装的同一份 Skill 目录
- 实际消费者　Claude Code
- 生成与核对操作　在临时目录从 96022f4 解出同版文件，按发现目录建立 symlink，然后比较 Markdown 和引用
- 预期内容　同一修改源可由已安装路径读取
- 实际观察　26 个 Markdown 逐字节相同，15 个唯一引用路径或通配式全部可解析
- 原因　公开交付是 Git 中维护的 Markdown。个人安装软链接直接指向源目录，项目级也可直接链接。未见生成的独立发布物、构建操作或注册清单。依判据将软链接列为路径归属核对。
- 核对依据　README.md:88、README.md:94、README.zh-CN.md:86、docs/adr/0001-markdown-first-single-entry.md:33、.gitignore:48

### 专项核对

本轮选定 1 项检查范围，完整核对 1 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 目录结构 | 单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属 | 已查 |  |

## 代码异味

**检查结果**　发现问题

### 已查范围

- 基线 96022f4。核对 Git 跟踪的 skills/promptify/SKILL.md、10 份 shared 规则和 QA 文件、15 份任务模板。
- 沿自然语言入口对照默认流程、模式、风险、上下文发现、选用模板及交付物停止点。仅核对 Markdown 指令的静态契约。

### 方法级检查

| 异味 | 状态 | 核对口径与结论 |
| --- | --- | --- |
| 长方法 | 不适用 | 范围内没有可执行源码或实际函数声明。 |
| 深层嵌套 | 不适用 | 范围内没有实际控制结构。 |
| 多段嵌套逻辑 | 不适用 | 范围内没有可执行方法路径。 |
| 复杂条件表达式 | 不适用 | 范围内仅有 Markdown 指令条件，已按模块层面核对。 |
| 复杂方法 | 不适用 | Workflow 片段是宿主生成流程示例，没有可执行函数可计量。 |

### 模块层面关联诊断

- **逻辑重复 · 同一执行边界在入口、模式和安全规则中反复定义**　发现问题。入口默认流程只为 PRD、handoff、goal 列明退出，随即统一输出 brief 并询问执行，与 prompt-only、plan-only 的明确停止要求和 review-only 的 findings-first 流程重叠。prompt-only 在简报规则禁止读文件或跑命令，上下文规则和术语表允许宿主明确许可的只读上下文，入口并未区分项目发现和加载技能规则。入口还无条件强制高风险走 analysis-first，而路由仅覆盖普通执行确认，goal 与 prompt-only 有高风险留给未来执行者的条款。已确认的是静态规则有两个相互冲突的分支，Claude Code 实际选择尚未运行验证。（skills/promptify/SKILL.md:27–41、skills/promptify/SKILL.md:46–55、skills/promptify/shared/brief-standard.md:80–100、skills/promptify/shared/brief-standard.md:120–128、skills/promptify/shared/context-discovery.md:124–128、skills/promptify/shared/glossary.md:18–19、skills/promptify/shared/task-routing.md:31–35、skills/promptify/shared/safety.md:40–42、skills/promptify/shared/templates/review.md:9–15）
  - 维护影响　更新一个模式要同步追踪入口、模板和 shared 重复的规则。同一句「只给上线迁移计划」可能按文字走到计划终点，也可能落入执行询问或分析流程。「只审查支付代码」也可能让一般风险规则抢占审查交付。限项目发现的授权判据在 Claude Code 上尚需复验。
  - 建议　统一各模式允许的项目发现、产物和停止点，入口只指向这份规则；按是否有执行请求应用安全确认，高风险文本产物继续按其契约保留风险或门禁。用仅生成 brief、风险计划、支付审查、高风险 goal 草稿和默认删除执行作正反例。
- **逻辑重复 · 原型模板用两种条件决定是否引入默认技术栈**　发现问题。上下文段规定「项目无既有技术栈或用户未指定」可启用默认 Next.js 栈，要求段却只对无既有栈开放默认栈。用户在现有 Vue 项目只要求设置页原型时，按前者可启用 Next.js，按同一模板其余段和发现规则必须复用 Vue。这是静态条件冲突，未运行宿主验证生成效果。（skills/promptify/shared/templates/prototype.md:14–18、skills/promptify/shared/context-discovery.md:43–54）
  - 维护影响　维护原型模板时需要同步两处优先级，随意采用上下文段的条件可能把简单页面原型写成框架切换并扩大依赖范围。
  - 建议　把已有栈复用及默认栈回退条件归入同一条。验证已有 Vue 栈且未指定、空项目且用户明确指定、空项目且未指定三种输入可得到各自一致的结果。

### 专项核对

本轮选定 1 项检查范围，完整核对 1 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 代码异味 | SKILL.md、shared 规则与任务模板 | 已查 |  |

## 行为验证

**检查结果**　发现问题

**入口**　Claude Code 安装与结构化输出入口

**选取依据**　README 的安装与用法为主要产品使用路径，抽查默认开发意图、goal 输出草稿，以及结构化输出维护者使用的模板检查。

### 最小运行可复现

**待确认**（已实跑）

- 操作与环境　Claude Code 2.1.326，Git 归档 96022f4 的临时项目，临时配置目录链接完整 skill 包；运行 `claude -p --output-format stream-json --verbose --no-session-persistence --tools ''`，用合成凭据，模型端点仅为 127.0.0.1:1。另用项目级 `.claude/skills/promptify` 链接交叉验证初始化。
- 输入　`/promptify goal: Draft a goal prompt for synthetic PLAN.md`；项目级链接另运行自然语言 `promptify goal: Draft a goal prompt for synthetic PLAN.md`。
- 预期　宿主启动时发现唯一的 `promptify` skill，再由模型生成第一个业务输出。
- 预期出处　README.md:86-112；README.zh-CN.md:84-110；docs/adr/0001-markdown-first-single-entry.md:21-33。
- 观察　在可发现的用户级安装和项目级链接布局下，主 Agent 与项目级对照均观察到 `init.skills` 和 `init.slash_commands` 各只列出一个 Promptify 条目 `promptify`。主进程进入模型调用后返回错误并退出 1，无业务输出。
- 核对依据　README.md:94、README.md:97、README.zh-CN.md:92、README.zh-CN.md:95、skills/promptify/SKILL.md:1、docs/adr/0001-markdown-first-single-entry.md:23
- 原因　本地测试模型端点故意不可用。宿主发现已实跑，最小业务输出仍待确认。

### 业务行为符合约定

**待确认**（已实跑）

- 操作与环境　Claude Code 2.1.326，Git 归档 96022f4 的临时项目，按上节项目级正确布局或主 Agent 的用户级链接配置运行 `claude -p --output-format stream-json --verbose`。模型端点仅 127.0.0.1:1，工具关闭。
- 输入　`promptify goal: Draft a goal prompt for synthetic PLAN.md`；主 Agent 另比较 `/promptify goal: Draft a goal prompt for synthetic PLAN.md` 与 `/promptify:goal Draft a goal prompt for synthetic PLAN.md`。
- 预期　goal 只返回一个含 `/goal`、`Scope`、`Constraints`、`Done when`、`Stop if` 的提示词并停止。对照普通 bugfix 为四块紧凑 brief 后询问是否执行；prompt-only 输出 brief 后停止，review-only findings first，plan-only 与 prd-only 输出各自文档后停止，handoff 只输出交接提示词，brainstorm 先过设计门禁。有高风险的实际执行进入 analysis-first，高风险 goal 草稿仍只输出且把确认条件交给未来执行者。
- 预期出处　skills/promptify/SKILL.md:25-55；skills/promptify/shared/brief-standard.md:62-137；skills/promptify/shared/templates/goal.md:19-52；skills/promptify/shared/test-plan.md:50-75；docs/adr/0006-goal-prompt-host-boundary.md:11-17。
- 观察　安装布局正确时仅观察到宿主发现单一 skill 的初始化结果。模式基线可由这些规则与验证样例静态定位，普通模式和 Goal/Handoff/PRD 输出没有模型结果，语言、边界、是否询问执行或是否遵守安全门禁也无可检查的会话证据。
- 核对依据　skills/promptify/SKILL.md:33、skills/promptify/SKILL.md:48、skills/promptify/shared/brief-standard.md:117、skills/promptify/shared/templates/goal.md:19、skills/promptify/shared/test-plan.md:54
- 原因　模型端点为故意不可用的本地地址，工具关闭，未接入真实模型，未到达分类、上下文发现或生成输出。

### 回归验证有效

**发现问题**（已实跑）

- 操作与环境　在仓库根读取 96022f4 的模板，将模板复制到 /private/tmp/promptify-qa-review-* 后分别删除一行，前后重放 README 手工 QA 的两个 `rg -n` 交替扫描，同时对照逐文件精确标题。
- 输入　删除 `bugfix.md` 的 `要求：` 一行，删除 `prd.md` 的 `补充说明：` 一行，各自保留其余标题。
- 预期　每份非 PRD 模板都有四个核心块，PRD 有七节；检查应能指出单一漏项。
- 预期出处　skills/promptify/shared/template-authoring.md:5-17；skills/promptify/shared/test-plan.md:21-27；README.md:508-520。
- 观察　当前 14 份非 PRD 模板与 1 份 PRD 的标题逐文件核对齐全。对临时变体，紧凑扫描命中 56→55 行且退出码仍为 0，PRD 扫描命中 7→6 行且退出码仍为 0。OR 搜索输出需要人工逐项核对。现有 Goal 手工用例是有用的基线，但未发现自动断言宿主注册或结构化输出的套件。
- 关联用例或检索范围　README.md、README.zh-CN.md、CLAUDE.md、AGENTS.md 与 `shared/test-plan.md` 的标准检查及 Goal 手工用例；Git 已跟踪文件没有测试运行器或 CI 工作流。
- 维护影响　只看标准命令成功状态时，一项必需标题缺失仍会通过；现有完整性由额外逐项核对确认。
- 核对依据　README.md:513、README.md:514、README.zh-CN.md:511、AGENTS.md:55、skills/promptify/shared/test-plan.md:38、skills/promptify/shared/test-plan.md:54、skills/promptify/shared/templates/bugfix.md:14、skills/promptify/shared/templates/prd.md:23

### 契约兼容

**待确认**（已实跑）

- 操作与环境　主 Agent 在 Git 归档 96022f4 的临时项目和用户级 config skills 链接中，用 Claude Code 2.1.326 的 stream-json 模式分别发出两个输入；模型端点 127.0.0.1:1。
- 输入　`/promptify goal: Draft a goal prompt for synthetic PLAN.md` 与 `/promptify:goal Draft a goal prompt for synthetic PLAN.md`。
- 预期　仓库只交付 `promptify` skill。`/promptify:goal` 如作为 legacy intent cue 被模型接收，预期沿 goal 草稿路径；文档没有承诺注册该独立命令。
- 观察　两个 init 结果在 Promptify 相关的 `skills` 与 `slash_commands` 中均只列出 `promptify`。同套规则仍把 `/promptify:generate` 标为 compatibility alias，并列举 review/handoff 变体，读者可能将这些写法当作宿主命令。
- 核对依据　skills/promptify/shared/brief-standard.md:81、skills/promptify/shared/brief-standard.md:118、skills/promptify/shared/brief-standard.md:131、skills/promptify/shared/task-routing.md:44、skills/promptify/shared/task-routing.md:57、docs/adr/0001-markdown-first-single-entry.md:21
- 原因　模型端点故意不可用。已确认宿主仅注册 promptify，斜杠写法传入后模型的语义路由仍待确认。


### 专项核对

本轮选定 1 项检查范围，完整核对 0 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 行为验证 | Claude Code 安装与结构化输出入口 | 部分已查 | 最小运行可复现：本地测试模型端点故意不可用。宿主发现已实跑，最小业务输出仍待确认。、业务行为符合约定：模型端点为故意不可用的本地地址，工具关闭，未接入真实模型，未到达分类、上下文发现或生成输出。、契约兼容：模型端点故意不可用。已确认宿主仅注册 promptify，斜杠写法传入后模型的语义路由仍待确认。 |

## 治理计划

本轮选定 6 项检查范围，完整核对 5 项。

| 检查项 | 模块或入口 | 核对情况 | 原因 |
| --- | --- | --- | --- |
| 必要文档 | Promptify 单一 Skill | 已查 |  |
| 架构图 | 单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 | 已查 |  |
| architecture_drift | 单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界 | 已查 |  |
| 目录结构 | 单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属 | 已查 |  |
| 代码异味 | SKILL.md、shared 规则与任务模板 | 已查 |  |
| 行为验证 | Claude Code 安装与结构化输出入口 | 部分已查 | 最小运行可复现：本地测试模型端点故意不可用。宿主发现已实跑，最小业务输出仍待确认。、业务行为符合约定：模型端点为故意不可用的本地地址，工具关闭，未接入真实模型，未到达分类、上下文发现或生成输出。、契约兼容：模型端点故意不可用。已确认宿主仅注册 promptify，斜杠写法传入后模型的语义路由仍待确认。 |

本轮按以下顺序执行 5 项。

### 1. 修复双语安装和入门示例

- **优先理由**　这组问题阻碍从干净克隆开始的首次使用。
- **维护影响**　缺少父目录时个人安装失败，普通项目内克隆无法被发现，入门示例还依赖未发布的文件。冒号拼写作为裸命令输入时不在 Claude Code 的注册列表。
- **核对依据**　README.md:56、README.md:93–109、README.zh-CN.md:54、README.zh-CN.md:91–107、.gitignore:51、skills/promptify/SKILL.md:27、skills/promptify/shared/task-routing.md:44–59、skills/promptify/shared/brief-standard.md:118、CLAUDE.md:36
- **目标与范围**　双语 README 的目录、安装与入门示例，路由表的输入示例及直接涉及的根指引表述。保留单 Skill 和既有兼容意图。
- **改前基线**　在 96022f4 临时副本中，未创建 skills 的 ln -s 返回 1，项目内普通克隆未形成 .claude/skills/promptify/SKILL.md。入门所指文件不在 git archive；安装完整包后，Claude Code 2.1.326 初始化只发现 promptify。 独立项目级探针显示，整仓直接摆放时发现列表为空，仅增加规范位置链接后出现 promptify。
- **执行步骤**　补齐两种发现路径和创建父目录步骤，使用随仓库公开的入门资料，说明 Claude Code 提供 /promptify，旧拼写可作为意图提示。补齐目录树中必读的 principles.md。
- **验收方法**　从临时的全新个人和项目目录逐条运行两种安装方案，分别核对 Claude Code 能发现 /promptify 和全部 15 个模板。入门样例只需公开跟踪内容或清楚声明的样本。
- **回退办法**　逐段撤回此次 README、路由示例和根指引编辑，按改前副本检查两个 README 及相关示例。临时安装与真实用户配置隔离。

### 2. 统一 prompt-only、plan-only 和 review-only 的分支与安全门禁

- **优先理由**　授权边界是 Skill 的核心契约，问题可从相互冲突的 Markdown 指令独立确认。Claude 模型实际输出仍需实跑。
- **维护影响**　同一输入可能被通用流程要求读项目文件或询问执行，同时被专用模式要求只交付结果；高风险词会遇到两种优先级表述。
- **核对依据**　skills/promptify/SKILL.md:27–41、skills/promptify/SKILL.md:48–55、skills/promptify/shared/brief-standard.md:80–100、skills/promptify/shared/brief-standard.md:117–128、skills/promptify/shared/context-discovery.md:124–128、skills/promptify/shared/task-routing.md:31–36、skills/promptify/shared/safety.md:40–42、skills/promptify/shared/glossary.md:18–19
- **目标与范围**　SKILL.md 的分流和停止点，shared 的路由、brief、上下文与术语。保留 Goal、Handoff、PRD 的现有输出约定和真实执行安全门禁。
- **改前基线**　静态重放显式 prompt-only 删除样例、plan-only 迁移样例与 review-only 支付样例，发现通用流程没有这三个模式的明确退出分支，高风险无条件升级与输出契约冲突。prompt-only 的项目读取规则也一处无条件禁止、一处允许宿主例外。
- **执行步骤**　先按显式模式决定允许的上下文和停止点，将高风险门禁应用于真实执行。Prompt-only 默认跳过目标项目发现，保留已载于上下文规则与术语表的宿主明确允许只读发现的例外，用户明确禁止时仍不发现。规则定义区分加载 Skill 自身与读取目标项目。
- **验收方法**　静态复查显式三种模式、高风险 Goal 草拟和默认高风险执行五个固定输入：只读或输出请求停在各自结果，用户要求仅生成时不启动执行，真实高风险执行仍先分析并取得确认。若有可用 Claude 会话，补跑同一矩阵并核对输出和工具调用。
- **回退办法**　仅撤回本项模式分流和上下文规则对应的编辑，核对原输出和确认步骤的文件状态。

### 3. 修正原型模板的默认技术栈条件

- **优先理由**　有可区分两条规则的合法输入，且已有上下文与双语文档都支持复用已建立的技术栈。
- **维护影响**　在已有 Vue 等框架的项目里，用户未显式指定技术栈就同时触发复用和默认 Next.js 两条互斥指令。
- **核对依据**　skills/promptify/shared/templates/prototype.md:14–18、skills/promptify/shared/context-discovery.md:43–54、README.md:201–205、README.zh-CN.md:199–203
- **目标与范围**　原型模板的技术栈条件，必要时补同一测试计划的手工样例。默认栈清单、原型交互与产品边界不变。
- **改前基线**　以现有 Vue 项目和未指明技术栈的设置页原型请求核对模板两处条件；上下文允许 Next.js，要求与 README 要复用 Vue。
- **执行步骤**　以同一条件表达优先复用既有技术栈，新项目有明确选择时沿用用户的选择，新项目未选择时采用默认偏好。
- **验收方法**　用已有 Vue 项目未指定栈、空项目明确指定栈、空项目未指定栈三种输入核对，只有第三种走默认技术栈。
- **回退办法**　恢复原型模板对应两段，并检查既有例子与改前副本。

### 4. 对齐 Evolve 模板、顺序回退和复跑说明

- **优先理由**　已采纳的 ADR 明确支持回退，当前执行说明缺少相应的产物和复跑路径。
- **维护影响**　缺少 Workflow 的宿主只能走主会话顺序回退，但确认话术和交付复跑方式仍依赖 Workflow 脚本。
- **核对依据**　docs/adr/0003-host-generated-orchestration.md:22–31、skills/promptify/shared/evolution-loop.md:129–131、skills/promptify/shared/evolution-loop.md:145–150、skills/promptify/shared/templates/evolve.md:11–18、README.md:252–259、README.zh-CN.md:250–257
- **目标与范围**　Evolve 模板、代际契约和双语 Evolve 示例。沿用评分、预算、成本确认和原件回写门禁。
- **改前基线**　固定 90% 分类评分输入、宿主无 Workflow，流程选主会话顺序回退，模板仍无条件承诺创建脚本，最终报告只说明借脚本或宿主恢复。
- **执行步骤**　两种宿主能力分别写清开跑前的成本与产物、记录位置和复跑入口，核对同一评估和停止约束。
- **验收方法**　以同一评分样例核对有、无 Workflow 的两条契约，两者均含基线和授权。无 Workflow 分支给出可依赖的顺序回退复跑路径，只有有 Workflow 分支承诺脚本。
- **回退办法**　撤回本项双语示例和两个 Evolve Markdown 文件中的分支说明，复核代际定义与原状态一致。

### 5. 集中手工 QA 并让必填标题检查报错

- **优先理由**　两个独立负例都已复现，手工 QA 有明确权威归属。
- **维护影响**　漏掉一个必填标题时扫描仍可能以成功状态退出，同一检查改动还需同步五个位置。
- **核对依据**　skills/promptify/shared/test-plan.md:35–46、skills/promptify/shared/template-authoring.md:5–17、README.md:508–520、README.zh-CN.md:506–518、AGENTS.md:50–62、CLAUDE.md:57–69
- **目标与范围**　在现有 Markdown 测试计划内收敛检查正文和预期结果，其余入口引用它。更新过时的 adapter 表述。
- **改前基线**　逐标题核对，当前 14 个非 PRD 模板和 PRD 均完整。临时删除 bugfix 的 要求：与 PRD 的 补充说明：，分别执行现有扫描，两个均退出 0。
- **执行步骤**　对每个文件逐项检查所有必填标题并报告具体缺失的文件与标题，保留现有适用的模式、占位标记和差异检查。
- **验收方法**　现有 15 个模板通过。仅删一项 compact 模板的必填标题，或仅删一个 PRD 段名时，检查分别报错且退出非零。
- **回退办法**　撤回 QA 检查正文和引用的相关编辑，从改前文件比对五处检查入口。

### 未纳入本轮执行

| 发现 | 状态 | 原因 | 维护影响 | 核对依据 |
| --- | --- | --- | --- | --- |
| 真实模型的输出与工具副作用仍待验证 | 待验证 | 本轮隔离的 Claude Code 2.1.326 实跑未接入模型，未取得业务响应。静态契约和本地发现结果仍可独立复核。 | 离线试验可以确认发现与注册，实际输出、话术及工具调用依赖模型响应。 | skills/promptify/shared/test-plan.md:50–64、docs/adr/0006-goal-prompt-host-boundary.md:13–25 |

## 执行复核

### 1. 修复双语安装和入门示例

**结果**　通过

**实际改动**　双语 README 补齐个人和项目级安装、可自足的 Goal 入门输入及目录树。AGENTS、CLAUDE 和路由表明确唯一 Skill 入口及旧意图写法。

**改前已有差异**　个人安装因父目录缺失失败，项目级仅摆放整仓时发现列表为空。公开归档缺少旧 Goal 用例依赖的文件。

| 验收 | 实际操作 | 预期 | 观察结果 | 结论 |
| --- | --- | --- | --- | --- |
| 交接 | 从干净临时目录执行双语 README 的个人与项目两套命令，用本地仓库作为克隆来源，比较配置的公开 URL 与实际文档，并用隔离的 Claude Code 2.1.326 检查初始化列表。 | 四种安装都发现 /promptify，完整 Skill 可读，入门示例可以独立使用。 | 四次初始化均只注册 /promptify，所有 15 个模板及共享文件可读；入门示例仅以自身描述为输入。探针未连接模型。 | 通过 |

### 2. 统一 prompt-only、plan-only 和 review-only 的分支与安全门禁

**结果**　通过

**实际改动**　SKILL 先分流，再按共享规则确认读取范围和停止点。共享安全规则约束真实执行，双语用法、Claude 指引与手工 QA 按同一契约更新。

**改前已有差异**　三种专用模式没有统一退出分支，项目读取例外与高风险词的优先级互相冲突。

| 验收 | 实际操作 | 预期 | 观察结果 | 结论 |
| --- | --- | --- | --- | --- |
| 结构 | 沿 Workflow、brief-standard、context-discovery、task-routing 和 safety 对照显式模式及执行分支。 | 通用入口在模式确定后才发现项目，专用模式决定停止点，执行分支保留确认。 | 默认执行确认只位于 prompt-first。Prompt-only 默认只用请求和会话，在宿主明确允许且用户许可时保留只读例外。 | 通过 |
| 行为 | 静态重放三种显式模式、高风险 Goal 草拟、安全 bugfix 和默认删除六个固定输入。 | 交付各自输出，普通任务先展示 brief，真正高风险执行先分析并明确确认。 | 六个输入的路由、上下文边界、输出和安全确认在受影响规则中一致。未获取 Claude 模型实际输出。 | 通过 |

### 3. 修正原型模板的默认技术栈条件

**结果**　通过

**实际改动**　原型模板只在新项目没有既有栈且用户未指定时启用偏好栈，双语示例使用同一顺序。

**改前已有差异**　现有 Vue/Vite 且未指定时，模板上下文允许默认 Next.js，要求段却必须复用 Vue/Vite。

| 验收 | 实际操作 | 预期 | 观察结果 | 结论 |
| --- | --- | --- | --- | --- |
| 结构 | 对照原型模板上下文段、要求段、共享发现规则和双语原型示例。 | 已有栈复用与默认栈回退使用相容条件。 | 只在一个位置确定默认栈条件，要求段引用选定的栈，双语示例一致。 | 通过 |
| 行为 | 静态重放现有 Vue/Vite 未指定、空项目明确选 SvelteKit、空项目未指定三种输入。 | 依次选择 Vue/Vite、SvelteKit 和默认栈。 | 三种输入各有唯一适用的栈，只有第三种使用默认 Next.js。未运行模型生成。 | 通过 |

### 4. 对齐 Evolve 模板、顺序回退和复跑说明

**结果**　通过

**实际改动**　代际契约区分两种编排，统一记录评估契约、基线和检查点。Evolve 模板及双语示例说明对应的复跑与续跑。

**改前已有差异**　无 Workflow 时契约要求顺序回退，模板和报告却仍承诺脚本式续跑。

| 验收 | 实际操作 | 预期 | 观察结果 | 结论 |
| --- | --- | --- | --- | --- |
| 结构 | 核对模板、角色、运行目录、Workflow 和顺序回退章节、双语示例。 | 脚本只属于有 Workflow 分支，两分支共用评估、预算、成本和原件写回门禁。 | 两个分支对产物和门禁的说明一致，脚本示意标为全新运行。 | 通过 |
| 行为 | 用相同分类准确率 90% 的请求静态追踪两种宿主能力和一个中断场景。 | 有 Workflow 时给脚本参数，无 Workflow 时从历史和最后有效代继续。 | 新运行用新 ID，续跑用已有运行目录。两分支均有复跑和预算内续跑入口，原文件写回需要明确确认。未启动外部 Workflow。 | 通过 |

### 5. 集中手工 QA 并让必填标题检查报错

**结果**　通过

**实际改动**　将 QA 命令集中到既有测试计划，双语 README 与两份根指引直接引用。逐文件逐标题检查替代任选匹配。

**改前已有差异**　当模板只缺一个必填标题时，旧的正则选择匹配仍退出 0。

| 验收 | 实际操作 | 预期 | 观察结果 | 结论 |
| --- | --- | --- | --- | --- |
| 交接 | 从 Markdown 取命令在仓库根运行，再在两个临时副本分别移除 bugfix 的要求标题和 PRD 的补充说明标题。 | 完整的 15 个模板退出 0，两个缺单标题负例分别报文件名和标题并退出 1。四个入口链接同一测试计划。 | 15 个模板退出 0。两个负例各自准确报缺并退出 1。模式扫描有结果，未完成标记无输出，git diff --check HEAD 通过。 | 通过 |

## 维护导读

### 调整安装或入门示例

- **当前入口**　README.md#Installation
- **受影响的调用方**　中文 README 的安装章节和 Claude Code 的个人与项目级发现路径。
- **核对依据**　README.md:89、README.zh-CN.md:87、skills/promptify/SKILL.md:14–26

自查步骤

1. 在临时个人目录和临时项目分别重放 README，Claude Code 初始化应只发现 /promptify，15 个模板均可读。

### 调整输出模式或上下文发现的边界

- **当前入口**　skills/promptify/SKILL.md#Workflow
- **受影响的调用方**　共享路由、brief 规则、上下文发现、风险规则和双语使用说明。
- **核对依据**　skills/promptify/SKILL.md:28–34、skills/promptify/shared/brief-standard.md:62、skills/promptify/shared/test-plan.md:87

自查步骤

1. 重放 Mode And Safety Boundaries 与 Goal Routing And Output 的样例。记录模式、项目工具调用和停止位置。

### 调整 Evolve 的产物或续跑

- **当前入口**　skills/promptify/shared/evolution-loop.md#Rerun And Resume
- **受影响的调用方**　Evolve 模板和双语示例都依赖运行目录与记录的评估契约。
- **核对依据**　skills/promptify/shared/evolution-loop.md:139、skills/promptify/shared/templates/evolve.md:11–18、README.md:261

自查步骤

1. 以同一分类准确率案例核对有、无 Workflow 的两种产物和续跑操作。复跑使用新的运行 ID，续跑使用原运行目录。

### 调整模板 QA 断言

- **当前入口**　skills/promptify/shared/test-plan.md#Standard Verification Commands
- **受影响的调用方**　双语 README、AGENTS.md 和 CLAUDE.md 的手工检查入口。
- **核对依据**　skills/promptify/shared/test-plan.md:35、README.md:534、README.zh-CN.md:532、AGENTS.md:51、CLAUDE.md:58

自查步骤

1. 先运行完整模板检查。在临时副本单独删除一个必填标题，重跑命令，确认定位正确并退出 1。

**可见范围与待核实事项**　最终工作区保留了并行新增的 polish 规则及其配套编辑。复检覆盖其文件可达性与新路由优先级的衔接。模型输出及非本轮授权功能的端到端行为仍待验证。

## 本轮复检依据

初检工作区　sha256:3e70ad32db1393a4d05f652f8cdd47616875c769a07e60e3277181505348d7df

交付工作区　sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993

交付版本核对文件　.gitignore、AGENTS.md、CHANGELOG.md、CLAUDE.md、README.md、README.zh-CN.md、docs/adr/0001-markdown-first-single-entry.md、docs/adr/0002-karpathy-principles-as-brief-default.md、docs/adr/0003-host-generated-orchestration.md、docs/adr/0004-add-handoff-task-type.md、docs/adr/0005-add-brainstorm-task-type.md、docs/adr/0006-goal-prompt-host-boundary.md、docs/out-of-scope/codex-adapter.md、docs/out-of-scope/multi-skill-split.md、docs/out-of-scope/npm-cli-and-installer.md、docs/out-of-scope/web-ui-or-hosted-service.md、skills/promptify/SKILL.md、skills/promptify/shared/brainstorm.md、skills/promptify/shared/brief-standard.md、skills/promptify/shared/context-discovery.md、skills/promptify/shared/evolution-loop.md、skills/promptify/shared/glossary.md、skills/promptify/shared/polish.md、skills/promptify/shared/principles.md、skills/promptify/shared/safety.md、skills/promptify/shared/task-routing.md、skills/promptify/shared/template-authoring.md、skills/promptify/shared/templates/brainstorm.md、skills/promptify/shared/templates/bugfix.md、skills/promptify/shared/templates/data-analysis.md、skills/promptify/shared/templates/docs.md、skills/promptify/shared/templates/evolve.md、skills/promptify/shared/templates/feature.md、skills/promptify/shared/templates/goal.md、skills/promptify/shared/templates/handoff.md、skills/promptify/shared/templates/plan.md、skills/promptify/shared/templates/prd.md、skills/promptify/shared/templates/prototype.md、skills/promptify/shared/templates/refactor.md、skills/promptify/shared/templates/review.md、skills/promptify/shared/templates/task.md、skills/promptify/shared/templates/test.md、skills/promptify/shared/test-plan.md

**新用户可按双语 README 安装并通过唯一 Claude Code Skill 入口试用**　在 git archive 的临时副本内按双语 README 安装与试用。个人环境预先不创建 skills；项目环境把完整仓库普通克隆到其子目录；核对 Goal 入门示例路径。以补全发现目录与链接作为对照。

预期　两套步骤使 Claude Code 在官方路径发现完整 Skill，入门示例所需文件存在。

实测　双语 README 的两种安装各自从干净目录复验。四个实例的 Claude Code 2.1.326 初始化均发现 /promptify，入门样例不依赖缺失文件。

**已记录的个人和项目级发现路径能读取完整 Skill 包**　在 Git 归档中逐条运行 README 所述安装。Claude Code 2.1.326 分别在仅克隆、整个仓库置于目标项目中、构建规范的 .claude/skills/promptify 链接后生成 init。

预期　两种文档安装均能定位 SKILL.md、所有模板与共享资源，项目级初始化发现 /promptify。

实测　两种安装均读取最终工作区的 27 份 Skill Markdown，其中含 15 个模板和并行新增的规则文件。SKILL 的 12 个共享路径或通配位置与路由表的 15 个模板引用全部解析。

**显式输出模式先确定只读边界，安全门禁约束真实执行**　逐步追踪 prompt-only 删除缓存样本、plan-only REST 到 GraphQL 迁移、review-only 支付改动和默认删除旧模块的适用指令。

预期　明确的输出模式按专用约定收尾，真正执行高风险改动需分析和确认。

实测　静态重放六个代表请求。专用模式按共用规则终止，Prompt-only 默认不读项目，进入高风险执行前需要分析与明确确认。

**原型模板对已有项目栈、用户指定栈和默认栈有一致优先级**　把「已有 Vue + Vite 项目，请给设置页做原型」分别代入 prototype.md 上下文和要求段，对照 context-discovery 与双语 README。

预期　已有项目使用 Vue + Vite，不启用默认栈。

实测　现有 Vue/Vite、空项目指定 SvelteKit、空项目无指定分别匹配既有、显式、默认三个分支。双语示例一致。

**无 Workflow 的 Evolve 分支能交代产物与复跑入口**　对照 ADR、模板和流程，静态追踪宿主不提供 Workflow 的评分优化请求。

预期　顺序回退确认和复跑说明均可在不提供 Workflow 时遵照执行。

实测　静态重放两种宿主能力和中断情形。有 Workflow 时引用脚本参数，无 Workflow 时依据已有运行目录和验证过的检查点续跑；成本、预算、基线和回写确认仍适用。

**QA 能逐个识别缺失的模板必填标题**　执行逐标题阳性扫描。以 Git 归档临时副本分别删掉 bugfix.md 的 要求：和 prd.md 的 补充说明：，各自运行当前 rg 扫描。

预期　真实模板完整通过，任一缺项负例触发失败。

实测　15 个真实模板退出 0；临时移除 bugfix 的要求及 PRD 的补充说明时，检查各自报告确切缺项并退出 1。

**Claude Code 真正生成单块 Goal prompt 的端到端验证**　在临时目录启动 Claude Code 2.1.326，读取 stream-json 初始化事件。用 /promptify goal: Draft a goal prompt for synthetic PLAN.md；同时对照 /promptify:goal 拼写，本地 API 指向 127.0.0.1:1。

预期　正常注册 /promptify 并返回且只返回一个 Goal prompt 块。

实测　隔离探针确认命令注册和安装资源。该探针没有连接模型，输出块、旧意图路由和工具调用仍缺实跑证据。

<!-- project-architect-recheck-v1 {"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993","initial_workspace":"sha256:3e70ad32db1393a4d05f652f8cdd47616875c769a07e60e3277181505348d7df","coverage":{"selected":[{"check":"必要文档","unit":"Promptify 单一 Skill"},{"check":"架构图","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界"},{"check":"architecture_drift","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界"},{"check":"目录结构","unit":"单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属"},{"check":"代码异味","unit":"SKILL.md、shared 规则与任务模板"},{"check":"行为验证","unit":"Claude Code 安装与结构化输出入口"}],"results":[{"check":"必要文档","unit":"Promptify 单一 Skill","status":"已查","verdict":"通过"},{"check":"架构图","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界","status":"已查","verdict":"不适用"},{"check":"architecture_drift","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界","status":"已查","verdict":"通过"},{"check":"目录结构","unit":"单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属","status":"已查","verdict":"通过"},{"check":"代码异味","unit":"SKILL.md、shared 规则与任务模板","status":"已查","verdict":"通过"},{"check":"行为验证","unit":"Claude Code 安装与结构化输出入口","status":"部分已查","verdict":"待确认","reason":"最小运行可复现：本地测试模型端点故意不可用。宿主发现已实跑，最小业务输出仍待确认。、业务行为符合约定：模型端点为故意不可用的本地地址，工具关闭，未接入真实模型，未到达分类、上下文发现或生成输出。、契约兼容：模型端点故意不可用。已确认宿主仅注册 promptify，斜杠写法传入后模型的语义路由仍待确认。"}]},"cases":[{"target":"新用户可按双语 README 安装并通过唯一 Claude Code Skill 入口试用","check":"必要文档","unit":"Promptify 单一 Skill","operation":"在 git archive 的临时副本内按双语 README 安装与试用。个人环境预先不创建 skills；项目环境把完整仓库普通克隆到其子目录；核对 Goal 入门示例路径。以补全发现目录与链接作为对照。","expected":"两套步骤使 Claude Code 在官方路径发现完整 Skill，入门示例所需文件存在。","result":"通过","observed":"双语 README 的两种安装各自从干净目录复验。四个实例的 Claude Code 2.1.326 初始化均发现 /promptify，入门样例不依赖缺失文件。","decision":"已修复","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"已记录的个人和项目级发现路径能读取完整 Skill 包","check":"目录结构","unit":"单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属","operation":"在 Git 归档中逐条运行 README 所述安装。Claude Code 2.1.326 分别在仅克隆、整个仓库置于目标项目中、构建规范的 .claude/skills/promptify 链接后生成 init。","expected":"两种文档安装均能定位 SKILL.md、所有模板与共享资源，项目级初始化发现 /promptify。","result":"通过","observed":"两种安装均读取最终工作区的 27 份 Skill Markdown，其中含 15 个模板和并行新增的规则文件。SKILL 的 12 个共享路径或通配位置与路由表的 15 个模板引用全部解析。","decision":"通过","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"显式输出模式先确定只读边界，安全门禁约束真实执行","check":"代码异味","unit":"SKILL.md、shared 规则与任务模板","operation":"逐步追踪 prompt-only 删除缓存样本、plan-only REST 到 GraphQL 迁移、review-only 支付改动和默认删除旧模块的适用指令。","expected":"明确的输出模式按专用约定收尾，真正执行高风险改动需分析和确认。","result":"通过","observed":"静态重放六个代表请求。专用模式按共用规则终止，Prompt-only 默认不读项目，进入高风险执行前需要分析与明确确认。","decision":"已修复","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"原型模板对已有项目栈、用户指定栈和默认栈有一致优先级","check":"代码异味","unit":"SKILL.md、shared 规则与任务模板","operation":"把「已有 Vue + Vite 项目，请给设置页做原型」分别代入 prototype.md 上下文和要求段，对照 context-discovery 与双语 README。","expected":"已有项目使用 Vue + Vite，不启用默认栈。","result":"通过","observed":"现有 Vue/Vite、空项目指定 SvelteKit、空项目无指定分别匹配既有、显式、默认三个分支。双语示例一致。","decision":"已修复","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"无 Workflow 的 Evolve 分支能交代产物与复跑入口","check":"architecture_drift","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界","operation":"对照 ADR、模板和流程，静态追踪宿主不提供 Workflow 的评分优化请求。","expected":"顺序回退确认和复跑说明均可在不提供 Workflow 时遵照执行。","result":"通过","observed":"静态重放两种宿主能力和中断情形。有 Workflow 时引用脚本参数，无 Workflow 时依据已有运行目录和验证过的检查点续跑；成本、预算、基线和回写确认仍适用。","decision":"已修复","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"QA 能逐个识别缺失的模板必填标题","check":"行为验证","unit":"Claude Code 安装与结构化输出入口","operation":"执行逐标题阳性扫描。以 Git 归档临时副本分别删掉 bugfix.md 的 要求：和 prd.md 的 补充说明：，各自运行当前 rg 扫描。","expected":"真实模板完整通过，任一缺项负例触发失败。","result":"通过","observed":"15 个真实模板退出 0；临时移除 bugfix 的要求及 PRD 的补充说明时，检查各自报告确切缺项并退出 1。","decision":"已修复","fixed":true,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"},{"target":"Claude Code 真正生成单块 Goal prompt 的端到端验证","check":"行为验证","unit":"Claude Code 安装与结构化输出入口","operation":"在临时目录启动 Claude Code 2.1.326，读取 stream-json 初始化事件。用 /promptify goal: Draft a goal prompt for synthetic PLAN.md；同时对照 /promptify:goal 拼写，本地 API 指向 127.0.0.1:1。","expected":"正常注册 /promptify 并返回且只返回一个 Goal prompt 块。","result":"待验证","observed":"隔离探针确认命令注册和安装资源。该探针没有连接模型，输出块、旧意图路由和工具调用仍缺实跑证据。","decision":"待验证","fixed":false,"workspace":"sha256:dbb6f58b40baab9dad19ea4e48eb6958d94d3be0921fbf112e8290ebd6e0b993"}],"files":[".gitignore","AGENTS.md","CHANGELOG.md","CLAUDE.md","README.md","README.zh-CN.md","docs/adr/0001-markdown-first-single-entry.md","docs/adr/0002-karpathy-principles-as-brief-default.md","docs/adr/0003-host-generated-orchestration.md","docs/adr/0004-add-handoff-task-type.md","docs/adr/0005-add-brainstorm-task-type.md","docs/adr/0006-goal-prompt-host-boundary.md","docs/out-of-scope/codex-adapter.md","docs/out-of-scope/multi-skill-split.md","docs/out-of-scope/npm-cli-and-installer.md","docs/out-of-scope/web-ui-or-hosted-service.md","skills/promptify/SKILL.md","skills/promptify/shared/brainstorm.md","skills/promptify/shared/brief-standard.md","skills/promptify/shared/context-discovery.md","skills/promptify/shared/evolution-loop.md","skills/promptify/shared/glossary.md","skills/promptify/shared/polish.md","skills/promptify/shared/principles.md","skills/promptify/shared/safety.md","skills/promptify/shared/task-routing.md","skills/promptify/shared/template-authoring.md","skills/promptify/shared/templates/brainstorm.md","skills/promptify/shared/templates/bugfix.md","skills/promptify/shared/templates/data-analysis.md","skills/promptify/shared/templates/docs.md","skills/promptify/shared/templates/evolve.md","skills/promptify/shared/templates/feature.md","skills/promptify/shared/templates/goal.md","skills/promptify/shared/templates/handoff.md","skills/promptify/shared/templates/plan.md","skills/promptify/shared/templates/prd.md","skills/promptify/shared/templates/prototype.md","skills/promptify/shared/templates/refactor.md","skills/promptify/shared/templates/review.md","skills/promptify/shared/templates/task.md","skills/promptify/shared/templates/test.md","skills/promptify/shared/test-plan.md"],"initial_files":[".gitignore","AGENTS.md","CHANGELOG.md","CLAUDE.md","README.md","README.zh-CN.md","docs/adr/0001-markdown-first-single-entry.md","docs/adr/0002-karpathy-principles-as-brief-default.md","docs/adr/0003-host-generated-orchestration.md","docs/adr/0004-add-handoff-task-type.md","docs/adr/0005-add-brainstorm-task-type.md","docs/adr/0006-goal-prompt-host-boundary.md","docs/out-of-scope/codex-adapter.md","docs/out-of-scope/multi-skill-split.md","docs/out-of-scope/npm-cli-and-installer.md","docs/out-of-scope/web-ui-or-hosted-service.md","skills/promptify/SKILL.md","skills/promptify/shared/brainstorm.md","skills/promptify/shared/brief-standard.md","skills/promptify/shared/context-discovery.md","skills/promptify/shared/evolution-loop.md","skills/promptify/shared/glossary.md","skills/promptify/shared/principles.md","skills/promptify/shared/safety.md","skills/promptify/shared/task-routing.md","skills/promptify/shared/template-authoring.md","skills/promptify/shared/templates/brainstorm.md","skills/promptify/shared/templates/bugfix.md","skills/promptify/shared/templates/data-analysis.md","skills/promptify/shared/templates/docs.md","skills/promptify/shared/templates/evolve.md","skills/promptify/shared/templates/feature.md","skills/promptify/shared/templates/goal.md","skills/promptify/shared/templates/handoff.md","skills/promptify/shared/templates/plan.md","skills/promptify/shared/templates/prd.md","skills/promptify/shared/templates/prototype.md","skills/promptify/shared/templates/refactor.md","skills/promptify/shared/templates/review.md","skills/promptify/shared/templates/task.md","skills/promptify/shared/templates/test.md","skills/promptify/shared/test-plan.md"],"initial_coverage":{"selected":[{"check":"必要文档","unit":"Promptify 单一 Skill"},{"check":"架构图","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界"},{"check":"architecture_drift","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界"},{"check":"目录结构","unit":"单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属"},{"check":"代码异味","unit":"SKILL.md、shared 规则与任务模板"},{"check":"行为验证","unit":"Claude Code 安装与结构化输出入口"}],"results":[{"check":"必要文档","unit":"Promptify 单一 Skill","status":"已查","verdict":"未通过"},{"check":"架构图","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界","status":"已查","verdict":"不适用"},{"check":"architecture_drift","unit":"单 Skill 入口 → shared 规则、模板 → Claude Code 宿主边界","status":"已查","verdict":"未通过"},{"check":"目录结构","unit":"单 Skill 交付目录、README 安装路径与 shared 规则/模板、手工 QA 归属","status":"已查","verdict":"未通过"},{"check":"代码异味","unit":"SKILL.md、shared 规则与任务模板","status":"已查","verdict":"未通过"},{"check":"行为验证","unit":"Claude Code 安装与结构化输出入口","status":"部分已查","verdict":"未通过","reason":"最小运行可复现：本地测试模型端点故意不可用。宿主发现已实跑，最小业务输出仍待确认。、业务行为符合约定：模型端点为故意不可用的本地地址，工具关闭，未接入真实模型，未到达分类、上下文发现或生成输出。、契约兼容：模型端点故意不可用。已确认宿主仅注册 promptify，斜杠写法传入后模型的语义路由仍待确认。"}]}} -->
