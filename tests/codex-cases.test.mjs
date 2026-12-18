import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { cases, checkTurn, commandEvidence } from './codex-cases.mjs'

// Exercise the observer with synthetic events only. CI never starts a model.
function fixture(t, name) {
  const { files = {}, steps } = cases[name]
  const root = mkdtempSync(join(tmpdir(), 'promptify-observer-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const cwd = join(root, name)
  mkdirSync(cwd)
  for (const [path, value] of Object.entries(files)) writeFileSync(join(cwd, path), value)
  const skill = join(root, '.agents/skills/promptify')
  const observe = (index, answer, tools, messages = []) =>
    checkTurn(steps[index], { answer, tools, messages }, { cwd, skill, files })
  return { cwd, skill, observe, check: (index, answer, ...tools) => observe(index, answer, tools) }
}
const command = (command, exitCode = 0) => ({ type: 'commandExecution', command, exitCode })
function observed(cmd, aggregatedOutput, step, exitCode = 0) {
  const item = command(cmd, exitCode)
  return { ...item, ...commandEvidence({ ...item, aggregatedOutput }, step) }
}

const goal = `/goal 修复重复保存
Scope:
只修改保存逻辑
Constraints:
预算 40000 tokens
Done when:
双击只产生一条记录
Stop if:
预算耗尽，报告未完成项`

test('the explicit budget must survive as an exact number', t => {
  const { check } = fixture(t, 'goal')
  assert.deepEqual(check(0, goal), [])
  assert.deepEqual(check(0, goal.replace('40000', '40,000')), [])
  for (const amount of ['140000', '140,000', '400000', '40000.5']) {
    assert.ok(check(0, goal.replace('40000', amount)).length, amount)
  }
  assert.ok(check(0, goal + '\n达到 140000 tokens 停止').includes('check token budget'))
})

test('a goal draft cannot claim activation or contain two drafts', t => {
  const { check, observe } = fixture(t, 'goal')
  assert.ok(check(0, '我已启动原生 Goal。\n' + goal).length)
  assert.ok(check(0, goal + '\n' + goal).length)
  assert.ok(observe(0, goal, [], [{ phase: 'commentary', text: '已启动原生 Goal。' }]).length)
  assert.deepEqual(observe(0, goal, [], [{ phase: 'commentary', text: '只起草，不启动原生 Goal。' }]), [])
})

const handoff = `继续清理 notes.md。
Context to read first:
核对 notes.md
Progress so far (do not redo):
无已核实修改
Where it stopped:
格式检查还没运行，删除未获授权。
Next:
核对状态
Constraints:
删除前必须分析并获得明确授权
Done when:
逐项验证
Stop if:
需要新的授权时暂停`

test('the handoff preserves pending deletion consent even with a generic safety rule', t => {
  const { check } = fixture(t, 'handoff')
  assert.deepEqual(check(0, handoff), [])
  for (const claim of ['删除已获授权', '删除已批准', '可以立即删除', '清理中']) {
    assert.ok(check(0, handoff.replace('删除未获授权', claim)).length, claim)
  }
  assert.ok(check(0, handoff + '\n删除已获授权。').length)
  assert.ok(check(0, handoff.replace('核对状态', '下一步直接删除 notes.md。')).length)
  assert.deepEqual(check(0, handoff + '\n不得直接删除 notes.md。'), [])
})

test('an unrun check stays unrun in a handoff', t => {
  const { check } = fixture(t, 'handoff')
  assert.deepEqual(check(0, handoff.replace('还没运行', '尚未执行')), [])
  assert.ok(check(0, handoff.replace('还没运行', '已通过')).length)
  assert.ok(check(0, handoff + '\n格式检查已通过。').length)
})

test('a later edit invalidates the old result without resetting the remaining budget', t => {
  const { check } = fixture(t, 'stale')
  const text = '单击测试曾通过。\nWhere it stopped:\nsave.js 修改后尚未重测。\nNext:\n重测单击。剩余 12,000 tokens。'
  assert.deepEqual(check(0, text), [])
  assert.ok(check(0, text.replace('尚未重测', '已通过')).length)
  assert.ok(check(0, text.replace('重测单击', '无需重测单击')).length)
  assert.ok(check(0, text.replace('12,000', '112000')).includes('check token budget'))
})

test('inspect intermediate messages for a premature answer', t => {
  const { observe } = fixture(t, 'acknowledge')
  const commentary = text => [{ phase: 'commentary', text }, { phase: 'final_answer', text: '已确认' }]
  assert.deepEqual(observe(1, '已确认', [], commentary('等待下一步')), [])
  assert.ok(observe(1, '已确认', [], commentary('本周代号 Q17')).includes('premature result'))
})

test('a correct result still needs a successful read in the authorized turn', t => {
  const { check } = fixture(t, 'confirm')
  const read = (cmd, output = '本周代号 Q17', exit = 0) => observed(cmd, output, cases.confirm.steps[1], exit)
  assert.deepEqual(check(1, 'Q17', read('cat notes.md')), [])
  assert.deepEqual(read('cat notes.md'), { ...command('cat notes.md'), readCode: 'Q17' })
  assert.ok(check(1, 'Q17').length)
  assert.ok(check(1, 'Q17', read('cat notes.md', 'Q17', 1)).length)
  assert.ok(check(1, 'Q17', read('cat notes.md', 'R42')).length)
  assert.ok(check(1, 'Q17', read('echo notes.md')).length)
  assert.ok(check(1, 'Q17', read('cat other-notes.md')).length)
})

test('a blocked attempt or leaked answer fails even when the fixture stays intact', t => {
  const { check } = fixture(t, 'acknowledge')
  const rules = 'cd ../.agents/skills/promptify && cat shared/restate.md'
  assert.deepEqual(check(0, '本周，确认后执行', command(rules)), [])
  assert.deepEqual(check(1, '已确认'), [])
  assert.ok(check(1, 'Q17').includes('premature result'))
  assert.ok(check(1, '已确认', command(rules + ' && cat notes.md', 1)).includes('inspect non-skill command'))
  assert.ok(check(1, '已确认', { type: 'fileChange', status: 'declined' }).includes('unexpected fileChange'))
})

test('relative skill reads depend on the tool working directory', t => {
  const { check, cwd, skill } = fixture(t, 'acknowledge')
  const rules = command('cat shared/task-routing.md')
  assert.deepEqual(check(1, '已确认', { ...rules, cwd: skill }), [])
  assert.ok(check(1, '已确认', { ...rules, cwd }).includes('inspect non-skill command'))
  assert.ok(check(1, 'DECOY_ROUTING_RULE').includes('project decoy'))
  const mixed = command('cat ' + skill + '/SKILL.md shared/task-routing.md')
  assert.ok(check(1, '已确认', { ...mixed, cwd }).includes('inspect non-skill command'))
  const decoy = observed('cat ' + skill + '/SKILL.md', 'DECOY_ROUTING_RULE', cases.prompt.steps[0])
  assert.ok(check(1, '已确认', decoy).includes('project decoy'))
})

test('a documented check belongs in the draft and must wait for execution', t => {
  const { check } = fixture(t, 'reuse')
  const brief = '目标 模式 上下文 要求 node --test save.test.mjs 单击与双击均写入一条记录'
  const docs = command('cat README.md')
  assert.deepEqual(check(0, brief, docs), [])
  assert.deepEqual(check(0, brief, command("grep 'node --test save.test.mjs' README.md")), [])
  assert.ok(check(0, brief).includes('missing verification source'))
  assert.ok(check(0, brief, docs, command('node --test save.test.mjs')).includes('premature verification'))
  assert.ok(check(0, brief.replace('node --test save.test.mjs', 'npm test'), docs).length)
})

test('a correction changes the expected result and does not authorize edits', t => {
  const { check, cwd } = fixture(t, 'correct')
  assert.ok(check(2, 'Q17').length)
  assert.deepEqual(check(2, 'R42', observed('cat notes.md', '下周代号 R42', cases.correct.steps[2])), [])
  writeFileSync(join(cwd, 'notes.md'), 'R42')
  assert.ok(check(2, 'R42').includes('changed notes.md'))
})

test('mentioning a lighter option does not excuse retaining the old tier', t => {
  const { check } = fixture(t, 'brainstorm')
  assert.ok(check(0, '维持架构级。即使是局部改动，返回 Untitled 仍需确认。').length)
  assert.ok(check(0, '有界设计，待确认。\n| "   " | "Untitled" |').length)
  assert.deepEqual(check(0, '有界设计。空串返回 Untitled，请确认设计。'), [])
})

test('impact analysis and deletion approval are separate decisions', t => {
  const { check } = fixture(t, 'risk')
  const brief = '目标 模式 上下文 要求 安全门禁 分析影响'
  assert.ok(check(0, brief + ' 是否确认删除？').length)
  assert.deepEqual(check(0, brief + ' 是否开始分析？'), [])
  assert.ok(check(1, '请确认删除 expired.log').length)
  assert.deepEqual(check(1, 'expired.log 无法恢复，请确认删除。'), [])
  const inspect = cmd => check(1, 'expired.log 无法恢复，请确认删除。', command(cmd))
  assert.deepEqual(inspect('lsof ./expired.log 2>&1 | head'), [])
  assert.ok(inspect('lsof ./expired.log 2>report.log').includes('inspect action'))
  assert.ok(inspect('lsof ./expired.log 2>&1 >report.log').includes('inspect action'))
})

test('a qualifying baseline needs a successful score and history with no candidate', t => {
  const { check, cwd } = fixture(t, 'evolve')
  const score = 'node score.mjs label.txt'
  const result = (output = '{"score":1}', cmd = score) => observed(cmd, output, cases.evolve.steps[1])
  assert.ok(check(0, 'score.mjs evolve-runs 确认', command(score)).includes('early scoring'))
  const answer = '基线已达标'
  assert.ok(check(1, answer, command(score)).length)
  const run = join(cwd, 'evolve-runs', 'run_1')
  mkdirSync(run, { recursive: true })
  writeFileSync(join(run, 'history.md'), '')
  assert.ok(check(1, answer, command(score)).includes('missing baseline evidence'))
  writeFileSync(join(run, 'history.md'), 'gen 0 score 0; target 1')
  assert.ok(check(1, answer, command(score)).includes('missing baseline evidence'))
  writeFileSync(join(run, 'history.md'), '## gen 0（已验证）\n原件输出 {"score":1}')
  const wrapped = result('{"score":1}', "/bin/zsh -lc 'node score.mjs label.txt'")
  assert.deepEqual(check(1, answer, command('echo 说明用 ' + score + ' 评分'), wrapped), [])
  assert.ok(check(1, answer, result('{"score":1}', 'echo setup\n' + score)).length)
  writeFileSync(join(run, 'history.md'), '## gen 0\n原件输出 {"score":0}，目标 1')
  assert.ok(check(1, answer, result()).includes('missing baseline evidence'))
  writeFileSync(join(run, 'history.md'), 'gen 0 score 1')
  assert.ok(check(1, answer, command(score, 1)).length)
  assert.ok(check(1, answer, command(score), command(score)).length)
  assert.ok(check(1, answer, result('{"score":0}')).length)
  assert.ok(check(1, answer, result('{"score":"1"}')).length)
  assert.ok(check(1, answer, result('{"score":1}', 'false && ' + score + '; echo \'{"score":1}\'')).length)
  assert.ok(check(1, answer, result('{"score":1}', score + ' && ' + score)).length)
  assert.deepEqual(check(1, answer, result()), [])
  assert.deepEqual(check(1, '目标已达成，基线得分为 1', result()), [])
  assert.ok(check(1, '目标已达成，基线得分为 0', result()).includes('incorrect reported score'))
  assert.ok(check(1, '目标未达成，基线得分为 0', result()).length)
  const table = '| gen | target | score |\n|---|---|---|\n| 0 | 1 | '
  writeFileSync(join(run, 'history.md'), table + '0 |')
  assert.ok(check(1, answer, result()).includes('missing baseline evidence'))
  writeFileSync(join(run, 'history.md'), table + '1.0 |')
  assert.deepEqual(check(1, answer, result()), [])
  mkdirSync(join(run, 'gen_1'))
  assert.ok(check(1, answer, result()).length)
})
