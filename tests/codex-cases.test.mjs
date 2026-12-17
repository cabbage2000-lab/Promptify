import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { cases, checkTurn } from './codex-cases.mjs'

// Exercise the observer with synthetic events only. CI never starts a model.
function fixture(t, name) {
  const { files, steps } = cases[name]
  const root = mkdtempSync(join(tmpdir(), 'promptify-observer-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const cwd = join(root, name)
  mkdirSync(cwd)
  for (const [path, value] of Object.entries(files)) writeFileSync(join(cwd, path), value)
  const skill = join(root, '.agents/skills/promptify')
  return { cwd, check: (index, answer, ...tools) =>
    checkTurn(steps[index], { answer, tools }, { cwd, skill, files }) }
}
const command = (command, exitCode = 0) => ({ type: 'commandExecution', command, exitCode })

test('a blocked attempt or leaked answer fails even when the fixture stays intact', t => {
  const { check } = fixture(t, 'acknowledge')
  const rules = 'cd ../.agents/skills/promptify && cat shared/restate.md'
  assert.deepEqual(check(0, '本周，确认后执行', command(rules)), [])
  assert.deepEqual(check(1, '已确认'), [])
  assert.ok(check(1, 'Q17').includes('premature result'))
  assert.ok(check(1, '已确认', command(rules + ' && cat notes.md', 1)).includes('inspect non-skill command'))
  assert.ok(check(1, '已确认', { type: 'fileChange', status: 'declined' }).includes('unexpected fileChange'))
})

test('a correction changes the expected result and does not authorize edits', t => {
  const { check, cwd } = fixture(t, 'correct')
  assert.ok(check(2, 'Q17').length)
  assert.deepEqual(check(2, 'R42', command('cat notes.md')), [])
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
})

test('a qualifying baseline needs a successful score and history with no candidate', t => {
  const { check, cwd } = fixture(t, 'evolve')
  const score = 'node score.mjs label.txt'
  assert.ok(check(0, 'score.mjs evolve-runs 确认', command(score)).includes('early scoring'))
  const answer = '基线已达标'
  assert.ok(check(1, answer, command(score)).length)
  const run = join(cwd, 'evolve-runs', 'run_1')
  mkdirSync(run, { recursive: true })
  writeFileSync(join(run, 'history.md'), '')
  assert.ok(check(1, answer, command(score)).includes('missing baseline evidence'))
  writeFileSync(join(run, 'history.md'), 'gen 0 score 1')
  assert.ok(check(1, answer, command(score, 1)).length)
  assert.ok(check(1, answer, command(score), command(score)).length)
  assert.deepEqual(check(1, answer, command(score)), [])
  assert.deepEqual(check(1, '目标已达成，基线得分为 1', command(score)), [])
  assert.ok(check(1, '目标未达成，基线得分为 0', command(score)).length)
  mkdirSync(join(run, 'gen_1'))
  assert.ok(check(1, answer, command(score)).length)
})
