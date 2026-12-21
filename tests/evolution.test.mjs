import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync('skills/promptify/shared/evolution-loop.md', 'utf8')
const example = source.replaceAll('\r\n', '\n').split('```js\n')[1].split('\n```')[0]
const evolve = runInNewContext(example + '\nevolve')

async function simulate(config, records, candidate = { artifact: 'sample', notes: 'why' }) {
  const calls = []
  const result = await evolve(config, async n => {
    calls.push('generate ' + n)
    return candidate
  }, async n => {
    calls.push('score ' + n)
    const record = records.shift()
    if (record instanceof Error) throw record
    return record
  })
  return { ...result, curve: [...result.curve], calls }
}

test('sequential Evolve needs no host definitions or workflow API', () => {
  const template = readFileSync('skills/promptify/shared/templates/evolve.md', 'utf8')
  for (const body of [source, template]) {
    assert.doesNotMatch(body, /\.(?:claude|codex)\/|\bagent\(|\bagentType\b|\bWorkflow\b|evolve-(?:meta|feedback)/)
  }
})

test('Claude Code keeps both candidate authors read-only', () => {
  const guide = readFileSync('skills/promptify/shared/claude-evolve.md', 'utf8').replaceAll('\r\n', '\n')
  const roles = [...guide.matchAll(/^name: (.+)\ndescription: .+\ntools: (.+)$/gm)]
  assert.deepEqual(roles.map(([, name, tools]) => [name, tools]), [
    ['evolve-meta', 'Read'], ['evolve-feedback', 'Read'],
  ])
})

test('gen 0 already meets the target', async () => {
  assert.deepEqual(await simulate({ target: 0.90 }, [{ score: 0.92 }]), {
    reason: 'target reached', curve: [0.92], best: 0, calls: ['score 0'],
  })
})

test('minimize keeps raw units, includes equality and resumes without rescoring', async () => {
  const config = { direction: 'minimize', target: 100 }
  const curve = [250, 150, 100]
  for (let count = 0; count <= curve.length; count++) {
    const result = await simulate({ ...config, scores: curve.slice(0, count) },
      curve.slice(count).map(score => ({ score })))
    assert.equal(result.reason, 'target reached')
    assert.equal(result.best, 2)
    assert.deepEqual(result.curve, curve)
    assert.deepEqual(result.calls, ['score 0', 'generate 1', 'score 1', 'generate 2', 'score 2']
      .slice(count === 0 ? 0 : 2 * count - 1))
  }
  assert.deepEqual((await simulate(config, [{ score: 90 }])).calls, ['score 0'])
  await assert.rejects(simulate({ ...config, scores: [90, 80] }, []), /Checkpoint/)
})

test('minimize retains the first tied best and rejects unknown directions', async () => {
  const scores = [250, 120, 120, 160]
  const run = await simulate({ direction: 'minimize', maxGen: 4, scores }, [])
  assert.equal(run.best, 1)
  assert.equal(run.reason, 'no improvement')
  assert.deepEqual(run.calls, [])
  for (const direction of ['lower', null, '']) await assert.rejects(simulate({ direction }, []), /Invalid/)
})

test('no candidate is scored after failed generation', async () => {
  for (const value of [null, {}, { artifact: 'partial' }]) {
    const result = await simulate({ scores: [0.1] }, [], value)
    assert.equal(result.reason, 'generation interrupted')
    assert.deepEqual(result.calls, ['generate 1'])
    assert.deepEqual(result.curve, [0.1])
  }
})

test('failed or invalid evaluation never produces a score', async () => {
  for (const record of [null, {}, { score: '1' }, { score: NaN }, { score: Infinity }, new Error('offline')]) {
    const first = await simulate({}, [record])
    assert.deepEqual(first.calls, ['score 0'])
    assert.equal(first.best, null)
    const later = await simulate({ scores: [0] }, [record])
    assert.deepEqual(later.curve, [0])
    assert.equal(later.best, 0)
    assert.match(later.reason, /interrupted/)
  }
})

test('target, budget and stagnation stop before another call, including on resume', async () => {
  for (const [scores, config, best, reason] of [
    [[0.4, 0.9], { target: 0.9 }, 1, 'target reached'],
    [[0.4, 0.5, 0.5, 0.3], { maxGen: 4 }, 1, 'no improvement'],
    [[0.4, 0.5, 0.6, 0.7], {}, 3, 'budget exhausted'],
    [[0.4], { maxGen: 0 }, 0, 'budget exhausted'],
  ]) {
    for (let count = 0; count <= scores.length; count++) {
      const result = await simulate({ ...config, scores: scores.slice(0, count) },
        scores.slice(count).map(score => ({ score })))
      assert.equal(result.reason, reason)
      assert.equal(result.best, best)
      assert.deepEqual(result.curve, scores)
      assert.deepEqual(result.calls, scores.flatMap((_, n) => n < count ? []
        : n ? ['generate ' + n, 'score ' + n] : ['score 0']))
    }
  }
})

test('reject inconsistent checkpoints and invalid limits', async () => {
  for (const config of [{ target: null }, { maxGen: -1 }, { scores: [null] },
    { scores: [1, 2], maxGen: 0 }, { scores: [0.9, 1], target: 0.8 }]) {
    await assert.rejects(simulate(config, []), /Invalid|Checkpoint/)
  }
})
