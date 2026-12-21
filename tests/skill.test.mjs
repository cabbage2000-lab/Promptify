import { strict as assert } from 'node:assert'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

const skill = 'skills/promptify'
const shared = skill + '/shared'
const templates = shared + '/templates'
const readmes = ['README.md', 'README.zh-CN.md']
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
// Pin one representative cue per destination. The rest of the prose may change.
const routes = {
  brainstorm: 'brainstorm', bugfix: 'debug', 'data-analysis': 'EDA',
  docs: 'README', evolve: 'evolve', feature: '新增', goal: '生成长期目标提示词',
  handoff: '会话交接', prd: 'prd-only', prototype: '原型',
  refactor: '重构', task: 'generic or uncertain task', test: '补测试',
}
const templateNames = Object.keys(routes).sort()
const compact = ['目标：', '模式：', '上下文：', '要求：']
const prd = ['问题陈述：', '解决方案：', '用户故事：', '实现决策：', '测试决策：', '非目标：', '补充说明：']
const englishPrd = ['Problem Statement:', 'Solution:', 'User Stories:', 'Implementation Decisions:',
  'Testing Decisions:', 'Non-Goals:', 'Notes:']
const labels = {
  goal: ['Scope:', 'Constraints:', 'Done when:', 'Stop if:'],
  handoff: ['Context to read first:', 'Progress so far (do not redo):',
    'Where it stopped:', 'Next:', 'Constraints:', 'Done when:', 'Stop if:'],
}

function checkSections(path, body, required) {
  const lines = body.split('\n')
  let previous = -1
  for (const label of required) {
    const index = lines.indexOf(label)
    assert.ok(index >= 0, path + ' missing ' + label)
    assert.equal(index, lines.lastIndexOf(label), path + ' duplicate ' + label)
    assert.ok(index > previous, path + ' out of order ' + label)
    const first = lines.slice(index + 1).find(line => line.trim())
    assert.ok(first && !required.includes(first) && !first.startsWith('#'), path + ' empty ' + label)
    previous = index
  }
}

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name === '.DS_Store') return []
    const path = dir + '/' + entry.name
    if (entry.isDirectory()) return markdownFiles(path)
    assert.ok(entry.isFile() && path.endsWith('.md'), 'Unexpected Skill asset ' + path)
    return [path]
  })
}

test('one Markdown skill with resolvable shared references', () => {
  const files = markdownFiles('skills')
  assert.deepEqual(files.filter(path => path.endsWith('/SKILL.md')), [skill + '/SKILL.md'])
  const entry = read(skill + '/SKILL.md')
  assert.match(entry, /^---\nname: promptify\ndescription: .+\n---\n/)
  assert.doesNotMatch(entry, /templates\/\*|template-authoring\.md|test-plan\.md/)
  for (const ref of ['task-routing', 'safety', 'brief-standard', 'completion', 'context-discovery',
    'restate', 'polish', 'brainstorm', 'evolution-loop', 'claude-evolve']) {
    assert.ok(entry.includes('shared/' + ref + '.md'), 'Missing route to ' + ref)
  }
  for (const file of files) {
    const body = read(file)
    assert.ok(body.trim(), file + ' is empty')
    for (const [, ref] of body.matchAll(/`(?:skills\/promptify\/)?((?:shared\/|templates\/)[\w./-]+\.md)`/g)) {
      const path = (ref.startsWith('shared/') ? skill : shared) + '/' + ref
      assert.ok(files.includes(path), file + ' broken reference ' + ref)
    }
  }
})

function checkRoutes(body) {
  const rows = [...body.matchAll(/^\| ([^|]+) \| `templates\/([\w-]+)\.md` \|$/gm)]
  assert.equal(rows.length, templateNames.length, 'task-routing.md route count')
  for (const [name, cue] of Object.entries(routes)) {
    const matches = rows.filter(([, intent]) => intent.split(', ').includes(cue))
    assert.deepEqual(matches.map(([, , file]) => file), [name], 'task-routing.md cue ' + cue)
  }
}

// These are source contracts. The local Codex cases check what actually happens.
const boundaries = {
  safety: [/High-risk actions require analysis-first/i, /wait for explicit approval/i, /确认删除/,
    /revocation invalidates the affected offer or approval/i],
  completion: [/no matching cases/i, /missing assertions/i, /recheck affected behavior/i],
  'templates/handoff': [/omit incidental file contents/i, /pending or revoked actions/i],
  restate: [/`对` or `yes` acknowledges accuracy/i, /execution only on an explicit choice/i,
    /clear it when .*declines.*cancels.*new task/i],
  polish: [/expire the options on cancellation/i, /later bare number cannot reuse/i],
  brainstorm: [/confirmed scope reduction/i, /obtain approval for the revised design or probe/i],
  'brief-standard': [/asks whether to execute/i, /only whether to begin impact analysis/i,
    /omit the execution invitation/i],
  'task-routing': [/`review-only`/, /`plan-only`/, /return it directly and stop/i, /keep project access read-only/i],
  'context-discovery': [/inspect just the relevant code, test or documentation read-only/i,
    /skip project reads for wording-only/i, /unopened until execution/i, /不读项目/],
  'templates/prd': [/do not publish, edit files, or begin implementation/i],
}

function checkBoundaries(name, body) {
  for (const rule of boundaries[name]) {
    assert.match(body.replace(/\s+/g, ' '), rule, name + '.md missing ' + rule)
  }
}

test('route cues and confirmation boundaries survive independently of inventories', () => {
  checkRoutes(read(shared + '/task-routing.md'))
  for (const name of Object.keys(boundaries)) checkBoundaries(name, read(shared + '/' + name + '.md'))
})

test('reject swapped destinations, blank safety and missing authorization or context limits', () => {
  const routing = read(shared + '/task-routing.md')
  const swapped = routing.replace(/templates\/(feature|test)\.md/g,
    (_, name) => 'templates/' + (name === 'feature' ? 'test' : 'feature') + '.md')
  assert.throws(() => checkRoutes(swapped), /task-routing.md cue/)
  assert.throws(() => checkBoundaries('safety', ''), /safety.md/)
  const restate = read(shared + '/restate.md').replace(/^.*acknowledges accuracy.*$/mi, '')
  assert.throws(() => checkBoundaries('restate', restate), /restate.md/)
  const discovery = read(shared + '/context-discovery.md').replace('unopened until execution', 'available now')
  assert.throws(() => checkBoundaries('context-discovery', discovery), /context-discovery.md/)
  assert.throws(() => checkBoundaries('task-routing', routing.replace('plan-only', 'plan')), /task-routing.md/)
})

test('routing and both README inventories match the complete template set', () => {
  const expected = templateNames.map(name => name + '.md')
  assert.deepEqual(readdirSync(templates).filter(name => name.endsWith('.md')).sort(), expected)
  for (const file of [shared + '/task-routing.md', ...readmes]) {
    const names = new Set(Array.from(read(file).matchAll(/templates\/([\w-]+\.md)/g), m => m[1]))
    assert.deepEqual([...names].sort(), expected, file)
  }
})

for (const name of templateNames) {
  const path = templates + '/' + name + '.md'
  test('required sections in ' + path, () => {
    const body = read(path)
    if (name === 'prd') return checkSections(path, body, prd)
    const [brief, output] = body.split(/^## (?:Goal|Handoff) Prompt$/m)
    const hasAcceptance = ['data-analysis', 'prototype', 'evolve'].includes(name)
    checkSections(path, brief, hasAcceptance ? [...compact, '验收：'] : compact)
    assert.match(brief.split('上下文：')[1].split('要求：')[0], /shared\/context-discovery\.md/)
    if (labels[name]) {
      assert.ok(output, path + ' missing prompt block')
      const block = output.split('## Rendering Rules')[0]
      checkSections(path, block, labels[name])
      if (name === 'goal') assert.match(block.trim(), /^\/goal /)
      assert.match(body, /shared\/completion\.md/)
    }
  })
}

test('brief labels and localized examples agree on acceptance and risk', () => {
  const standard = read(shared + '/brief-standard.md')
  const blocks = [
    ['目标', 'Goal'], ['假设', 'Assumptions'], ['模式', 'Mode'], ['上下文', 'Context'],
    ['要求', 'Requirements'], ['验收', 'Acceptance'], ['安全门禁', 'Safety Gate'],
  ]
  for (const [zh, en] of blocks) {
    assert.ok(standard.includes('| ' + zh + ' | ' + en + ' |'), 'Missing block ' + en)
  }
  for (const file of readmes) {
    const examples = [...read(file).matchAll(/```text\n([\s\S]*?)\n```/g)].map(m => m[1])
    const chinese = file.endsWith('zh-CN.md')
    const label = index => blocks[index][chinese ? 0 : 1] + (chinese ? '：' : ':')
    const expected = [0, 2, 3, 4, 5].map(label)
    const csv = examples.find(example => example.startsWith(label(0)) && example.includes('CSV'))
    const risky = examples.find(example => example.includes(label(6)))
    assert.ok(csv && risky, file + ' lacks an acceptance or safety example')
    checkSections(file, csv, expected)
    const mode = csv.split(label(2))[1].split(label(3))[0]
    assert.match(mode, chinese ? /授权/ : /authoriz/i)
    assert.doesNotMatch(mode, /prompt-only|只生成|return the brief/i)
    checkSections(file, risky, [...expected, label(6)])
    for (const [name, headers] of Object.entries(labels)) {
      const example = examples.find(text => text.includes(headers[0] + '\n'))
      assert.ok(example, file + ' missing ' + name + ' example')
      checkSections(file, example, headers)
      if (name === 'goal') assert.match(example, /^\/goal /)
    }
  }
})

test('both guides describe a single rewrite, pending tests and raw optimization directions', () => {
  for (const file of readmes) {
    const body = read(file)
    for (const term of ['test.todo', 'maximize', 'minimize', '100 ms', '250 ms']) {
      assert.ok(body.includes(term), file + ' missing ' + term)
    }
    assert.match(body, file === 'README.md' ? /just the best version/ : /只给最佳版本/)
  }
})

test('both hosts select one skill and document equivalent modes', () => {
  const sources = [skill + '/SKILL.md', shared + '/task-routing.md', ...readmes]
  for (const path of sources) {
    const body = read(path)
    for (const term of ['Codex', '$promptify', 'Claude Code', '/promptify']) {
      assert.ok(body.includes(term), path + ' missing ' + term)
    }
  }
  for (const path of readmes) {
    const body = read(path)
    const examples = [...body.matchAll(/^\| `\$promptify([^`]*)` \| `\/promptify([^`]*)` \|/gm)]
    const modes = examples.map(([, codex, claude]) => {
      assert.equal(codex, claude, path + ' different mode arguments')
      return codex.trim().split(' ')[0]
    })
    const zh = path.endsWith('zh-CN.md')
    assert.deepEqual(modes, [zh ? '复述' : 'restate', zh ? '润色' : 'polish', zh ? '<任务>' : '<task>',
      'brainstorm', 'prd-only', 'goal', 'handoff', 'evolve'], path)
    for (const option of ['prompt-only', 'review-only', 'plan-only']) assert.ok(body.includes(option), path)
  }
})

test('PRD examples keep undecided storage and deployment in the final section', () => {
  for (const file of readmes) {
    const zh = file.endsWith('zh-CN.md')
    const headings = zh ? prd : englishPrd
    const topic = read(file).split('### PRD\n')[1]?.split('\n### ')[0]
    assert.ok(topic, file + ' missing PRD example')
    const [request, example] = [...topic.matchAll(/```text\n([\s\S]*?)\n```/g)].map(m => m[1])
    assert.ok(request && example, file + ' missing PRD request or output')
    checkSections(file, example, headings)
    const [decisions, notes] = example.split(headings.at(-1))
    for (const term of zh ? [/存储/, /部署/] : [/storage/i, /deployment/i]) {
      assert.match(request, term)
      assert.match(notes, term)
      assert.doesNotMatch(decisions, term)
    }
  }
})

test('both READMEs link the complete skill for user and project installs', () => {
  for (const path of readmes) {
    const blocks = [...read(path).matchAll(/```bash\n([\s\S]*?)\n```/g)].map(m => m[1])
    const smoke = blocks.find(command => command.startsWith('codex exec '))
    assert.ok(smoke?.includes('--sandbox read-only'), path + ' missing read-only Codex example')
    assert.match(smoke, / '\$promptify prompt-only[^']+'$/, path + ' shell must preserve $promptify')
    for (const dir of ['~/.agents/skills', '.agents/skills', '~/.claude/skills', '.claude/skills']) {
      const commands = 'mkdir -p ' + dir + '\nln -s ~/promptify/' + skill + ' ' + dir + '/promptify'
      assert.ok(blocks.includes(commands), path + ' missing whole-skill install under ' + dir)
    }
  }
})

test('public examples and contributor guidance', () => {
  for (const file of readmes) {
    const body = read(file)
    assert.match(body, /\/promptify (?:restate|复述)/)
    assert.doesNotMatch(body, /^### (Review|Plan)$/m)
    assert.match(body, /salesZone/, file + ' missing project context example')
    for (const [, ref] of body.matchAll(/`(skills\/promptify\/[\w./-]+\.md)`/g)) {
      assert.ok(existsSync(ref), file + ' broken reference ' + ref)
    }
  }
  for (const path of [...markdownFiles(skill), ...readmes, 'AGENTS.md', 'CLAUDE.md', 'REVIEW.md']) {
    const body = read(path)
    if (!path.startsWith(skill)) {
      for (const [, ref] of body.matchAll(/\]\((?!https?:\/\/)([^)#]+)\)/g)) {
        assert.ok(existsSync(ref), path + ' broken link ' + ref)
      }
    }
    assert.doesNotMatch(body, /T[B]D|T[O]DO|implement late[r]|fill in detail[s]/, path)
    assert.doesNotMatch(body, /[ \t]+$/m, path)
  }
})
