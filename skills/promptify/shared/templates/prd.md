# PRD Template

Use `shared/context-discovery.md` to synthesize the current conversation and
minimal project evidence. Ask at most one focused question if a missing decision
would make the PRD misleading. Scale detail to the evidence. Keep proposed
defaults and open choices in the final section only. Before returning, check
that none of them has become a user story, requirement or acceptance test.
Return the seven sections in the user's language and stop. Do not publish, edit
files, or begin implementation.

## PRD

问题陈述：
从用户视角描述要解决的问题、当前痛点、影响对象和为什么现在需要解决。

解决方案：
描述期望能力、用户可见行为、关键流程和成功状态。保持产品语义清晰，不把实现步骤伪装成需求。

用户故事：
按已知角色、能力和收益列出核心故事及有依据的边界场景。未确认的角色或需求留在补充说明。

实现决策：
记录已明确的模块、接口、数据流、交互、约束和技术澄清。避免写死容易过期的文件路径；如果原型产出的状态机、schema 或类型片段比文字更准确，可以摘录决策相关部分并说明来源。

测试决策：
只验收用户要求或已有约定支持的可观察行为。让每条核心用户故事都能对应到具体输入、预期结果和观察方法。已有成功指标时沿用原口径。例如仅要求导出筛选结果时，验证命中和未命中的行，保留分页策略为待确认项。

非目标：
仅列已明确排除的范围、暂不处理的边界和不应顺手扩大的工作。尚待决定的事项只写入补充说明。

补充说明：
记录假设、待确认问题、后续拆分建议和任何会影响执行顺序的依赖。
