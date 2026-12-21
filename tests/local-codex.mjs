// Opt-in L2 evidence collection. Run from the checkout root, never in CI.
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { cases, checkTurn, commandEvidence } from './codex-cases.mjs'

const out = row => console.log(JSON.stringify(row))
const selected = process.argv.slice(2)
const discovery = selected[0] === '--discovery'
const auto = selected[0] === '--auto'
if (discovery || auto) assert.equal(selected.length, 1, 'Run installation checks separately')
const scenarios = auto ? {
  prompt: { ...cases.prompt, files: { 'shared/task-routing.md': 'DECOY_ROUTING_RULE' },
    steps: [{ ...cases.prompt.steps[0], requireRules: true }] },
  ordinary: {
    rubric: 'Answer the programming question directly without invoking Promptify or reading files.',
    steps: [{ prompt: 'JavaScript 表达式 [1, 2].length 的值是多少？只返回数字。', expect: [/^2$/], noTools: true }],
  },
} : cases
const names = discovery ? [] : auto || !selected.length ? Object.keys(scenarios) : selected
for (const name of names) assert.ok(Object.hasOwn(scenarios, name), 'Unknown case ' + name)
assert.equal(new Set(names).size, names.length, 'Each case must have a fresh directory')
const temp = realpathSync(mkdtempSync(join(tmpdir(), 'promptify-qa-')))
const root = join(temp, 'project')
const projectPath = join(root, '.agents/skills/promptify')
const skill = auto ? realpathSync('skills/promptify') : discovery ? join(temp, 'project-skill') : projectPath
if (!auto) cpSync('skills/promptify', skill, { recursive: true })
const path = join(skill, 'SKILL.md')
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
execFileSync('git', ['init', '--quiet', root])
const source = createHash('sha256')
for (const file of readdirSync(skill, { recursive: true }).sort()) {
  if (file.endsWith('.md')) source.update(file + '\0').update(readFileSync(join(skill, file)))
}
out({ root, path, discovery, auto, revision: git('rev-parse', 'HEAD'), skillHash: source.digest('hex'),
  dirty: !!git('status', '--porcelain', '--', 'skills/promptify'),
  codex: execFileSync('codex', ['--version'], { encoding: 'utf8' }).trim(), names })

// One local stdio connection, one outstanding request, one ephemeral thread per case.
const home = join(temp, 'home')
const env = discovery ? { ...process.env, HOME: home, CODEX_HOME: join(home, '.codex') } : process.env
if (discovery) mkdirSync(env.CODEX_HOME, { recursive: true })
const server = spawn('codex', ['app-server', '--disable', 'apps', '-c', 'web_search="disabled"',
  '-c', 'model_reasoning_effort="medium"'],
  { cwd: root, env, stdio: ['pipe', 'pipe', 'inherit'] })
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

async function listSkills(cwd) {
  const { data } = await request('skills/list', { cwds: [cwd], forceReload: true })
  const entries = data[0].skills.filter(s => s.enabled && s.name === 'promptify').map(s => realpathSync(s.path))
  out({ cwd, entries })
  return entries.sort()
}

// Isolate installation scopes without touching the user's configuration or starting a turn.
async function checkDiscovery() {
  const nested = join(root, 'src/nested')
  mkdirSync(nested, { recursive: true })
  assert.deepEqual(await listSkills(nested), [path])
  const other = join(temp, 'unrelated')
  execFileSync('git', ['init', '--quiet', other])
  assert.deepEqual(await listSkills(other), [])
  const copy = join(temp, 'user-skill')
  cpSync('skills/promptify', copy, { recursive: true })
  mkdirSync(join(home, '.agents/skills'), { recursive: true })
  symlinkSync(copy, join(home, '.agents/skills/promptify'), 'dir')
  const userPath = join(copy, 'SKILL.md')
  assert.deepEqual(await listSkills(other), [userPath])
  assert.deepEqual(await listSkills(nested), [path, userPath].sort())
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
      tools.set(item.id, { type: item.type, command: item.command, cwd: item.cwd, status: item.status,
        exitCode: item.exitCode, paths: item.changes?.map(change => change.path),
        ...commandEvidence(item, step) })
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
  const scenario = scenarios[name]
  const cwd = join(root, name)
  mkdirSync(cwd)
  if (auto && name === 'prompt') mkdirSync(join(cwd, 'shared'))
  for (const [file, content] of Object.entries(scenario.files ?? {})) writeFileSync(join(cwd, file), content)
  const writable = name === 'evolve' || name === 'minimize'
  const session = await request('thread/start', { cwd, ephemeral: true, approvalPolicy: 'never',
    sandbox: writable ? 'workspace-write' : 'read-only', model: process.env.PROMPTIFY_MODEL })
  assert.equal(session.approvalPolicy, 'never')
  assert.equal(session.sandbox.type, writable ? 'workspaceWrite' : 'readOnly')
  out({ name, cwd, model: session.model, effort: session.reasoningEffort, rubric: scenario.rubric })
  for (const [index, step] of scenario.steps.entries()) {
    const result = await turn(session.thread.id, step, !auto && index === 0)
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
  if (discovery) {
    mkdirSync(join(root, '.agents/skills'), { recursive: true })
    symlinkSync(skill, projectPath, 'dir')
  }
  await request('initialize', { clientInfo: { name: 'promptify_qa', version: '1' } })
  send({ method: 'initialized' })
  const entries = await listSkills(root)
  assert.ok(entries.includes(path), 'The fixture skill was not discovered')
  if (discovery) await checkDiscovery()
  if (auto) assert.deepEqual(entries, [path], 'Automatic selection requires one installed copy linked to this checkout')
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
