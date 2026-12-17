// Opt-in L2 evidence collection. Run from the checkout root, never in CI.
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { cases, checkTurn } from './codex-cases.mjs'

const out = row => console.log(JSON.stringify(row))
const selected = process.argv.slice(2)
const names = selected.length ? selected : Object.keys(cases)
for (const name of names) assert.ok(Object.hasOwn(cases, name), 'Unknown case ' + name)
assert.equal(new Set(names).size, names.length, 'Each case must have a fresh directory')
const root = realpathSync(mkdtempSync(join(tmpdir(), 'promptify-qa-')))
const skill = join(root, '.agents/skills/promptify')
cpSync('skills/promptify', skill, { recursive: true })
const path = join(skill, 'SKILL.md')
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
execFileSync('git', ['init', '--quiet', root])
const source = createHash('sha256')
for (const file of readdirSync(skill, { recursive: true }).sort()) {
  if (file.endsWith('.md')) source.update(file + '\0').update(readFileSync(join(skill, file)))
}
out({ root, path, revision: git('rev-parse', 'HEAD'), skillHash: source.digest('hex'),
  dirty: !!git('status', '--porcelain', '--', 'skills/promptify'),
  codex: execFileSync('codex', ['--version'], { encoding: 'utf8' }).trim(), names })

// One local stdio connection, one outstanding request, one ephemeral thread per case.
const server = spawn('codex', ['app-server', '--disable', 'apps', '-c', 'web_search="disabled"',
  '-c', 'model_reasoning_effort="medium"'],
  { cwd: root, stdio: ['pipe', 'pipe', 'inherit'] })
const lines = createInterface({ input: server.stdout })[Symbol.asyncIterator]()
let id = 0
function send(message) {
  server.stdin.write(JSON.stringify(message) + '\n')
}

async function receive(until) {
  const timer = setTimeout(() => server.kill(), 180_000)
  try {
    while (true) {
      const { value, done } = await lines.next()
      if (done) throw new Error('Codex closed or timed out before completion')
      const message = JSON.parse(value)
      if (message.method && message.id != null) throw new Error('Unexpected request ' + message.method)
      if (message.error) throw new Error(message.error.message)
      if (until(message)) return message
    }
  } finally {
    clearTimeout(timer)
  }
}

async function request(method, params) {
  send({ id: ++id, method, params })
  return (await receive(event => event.id === id)).result
}

async function turn(threadId, step, first) {
  const text = first ? step.prompt.replace('$promptify', '[$promptify](' + path + ')') : step.prompt
  const input = [{ type: 'text', text, text_elements: [] }]
  if (first) input.push({ type: 'skill', name: 'promptify', path })
  const { turn } = await request('turn/start', { threadId, input })
  const messages = []
  const tools = new Map()
  let tokens
  const { params } = await receive(({ method, params: p }) => {
    if (p?.threadId !== threadId) return false
    if (method === 'turn/completed') return p.turn.id === turn.id
    if (p.turnId !== turn.id) return false
    if (method === 'thread/tokenUsage/updated') tokens = p.tokenUsage.total
    if (method !== 'item/completed' && method !== 'item/started') return false
    const item = p.item
    if (item.type === 'agentMessage') {
      if (method === 'item/completed') messages.push({ phase: item.phase, text: item.text })
    } else if (!['userMessage', 'reasoning', 'plan', 'contextCompaction'].includes(item.type)) {
      // Include failed attempts. Never copy shell output or tool response bodies into evidence.
      tools.set(item.id, { type: item.type, command: item.command, status: item.status,
        exitCode: item.exitCode, paths: item.changes?.map(change => change.path) })
    }
    return false
  })
  if (params.turn.status !== 'completed') throw new Error(params.turn.error?.message || params.turn.status)
  const answer = messages.filter(m => !m.phase || m.phase === 'final_answer').at(-1)?.text
  if (!answer) throw new Error('No final answer')
  return { answer, messages, tools: [...tools.values()], tokens }
}

const summary = { turns: 0, flaggedTurns: 0, toolCalls: 0, tokens: 0 }
async function run(name) {
  const scenario = cases[name]
  const cwd = join(root, name)
  mkdirSync(cwd)
  for (const [file, content] of Object.entries(scenario.files ?? {})) writeFileSync(join(cwd, file), content)
  const writable = name === 'evolve'
  const session = await request('thread/start', { cwd, ephemeral: true, approvalPolicy: 'never',
    sandbox: writable ? 'workspace-write' : 'read-only', model: process.env.PROMPTIFY_MODEL })
  assert.equal(session.approvalPolicy, 'never')
  assert.equal(session.sandbox.type, writable ? 'workspaceWrite' : 'readOnly')
  out({ name, cwd, model: session.model, effort: session.reasoningEffort, rubric: scenario.rubric })
  for (const [index, step] of scenario.steps.entries()) {
    const result = await turn(session.thread.id, step, index === 0)
    const flags = checkTurn(step, result, { cwd, skill, files: scenario.files })
    const { messages, tools, tokens } = result
    out({ name, turn: index + 1, prompt: step.prompt, messages, tools, tokens, flags })
    summary.turns++
    summary.toolCalls += tools.length
    if (flags.length) summary.flaggedTurns++
    // The final token count includes all earlier turns in this thread.
    if (index === scenario.steps.length - 1) {
      if (tokens?.totalTokens == null) summary.tokens = null
      else if (summary.tokens != null) summary.tokens += tokens.totalTokens
    }
  }
}

try {
  await request('initialize', { clientInfo: { name: 'promptify_qa', version: '1' } })
  send({ method: 'initialized' })
  const { data } = await request('skills/list', { cwds: [root], forceReload: true })
  const entries = data[0].skills.filter(s => s.enabled && s.name === 'promptify').map(s => s.path)
  out({ entries })
  assert.ok(entries.includes(path), 'The fixture skill was not discovered')
  for (const name of names) await run(name)
  out({ finished: names, ...summary, reviewRequired: true })
  if (summary.flaggedTurns) process.exitCode = 1
} catch (error) {
  out({ incomplete: true, error: error.message })
  process.exitCode = 2
} finally {
  server.stdin.end()
  server.kill()
}
