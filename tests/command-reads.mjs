// Evidence for the fixture's simple shell reads. Never evaluate shell text.
// Leave unfamiliar commands, expansions and pipelines for manual inspection.
import { basename, join, resolve, sep } from 'node:path'

const readers = new Set(['cat', 'head', 'tail', 'nl', 'sed', 'awk', 'grep', 'rg'])

function parts(command) {
  const wrapped = command.trim().match(/^(?:\/\S+\/)?(?:bash|zsh|sh) -l?c (['"])(.*)\1$/s)
  const text = wrapped?.[2] ?? command
  if (/[<>$\x60\\|]/.test(text)) return []
  return text.split(/&&|[;\n]/).map(part => {
    const words = part.match(/"[^"]*"|'[^']*'|[^\s'"]+/g) ?? []
    return words.map(word => word.replace(/^(['"])(.*)\1$/, '$2'))
  })
}

function operands([cmd, ...args]) {
  if (!cmd || !readers.has(basename(cmd))) return []
  // With pattern/script flags the first positional argument may itself
  // be a file. Only skip a pattern in the simple forms we understand.
  if (['sed', 'awk', 'grep', 'rg'].includes(basename(cmd)) &&
      args.some(arg => arg.startsWith('-') && !/^-[niFwE]+$/.test(arg))) return []
  const values = args.filter(arg => !arg.startsWith('-'))
  if (['sed', 'awk', 'grep', 'rg'].includes(basename(cmd))) values.shift()
  if (['head', 'tail'].includes(basename(cmd)) && /^\d+$/.test(values[0])) values.shift()
  return values
}

export function readsFixture(command, file) {
  // For a successful chain of simple reads joined by && all operands ran.
  // A directory change, later fallback or other producer needs review.
  const commands = parts(command)
  if (/[;\n]/.test(command) || !commands.every(words => operands(words).length)) return false
  return commands.some(words => operands(words).some(arg => arg === file || arg === './' + file))
}

export function inspectCommands(command, cwd, skill) {
  const inside = path => path === skill || path.startsWith(skill + sep)
  const commands = parts(command)
  let onlySkill = commands.length > 0
  let rules = false
  let otherSkill = false
  let base = cwd
  for (const words of commands) {
    if (words[0] === 'cd' && words.length === 2) {
      base = resolve(base, words[1])
      if (!inside(base)) onlySkill = false
      continue
    }
    if (words[0] === 'ls') {
      const dirs = words.slice(1).filter(word => !word.startsWith('-'))
      if (!(dirs.length ? dirs : ['.']).every(dir => inside(resolve(base, dir)))) onlySkill = false
      continue
    }
    const paths = operands(words)
    if (!paths.length) onlySkill = false
    for (const arg of paths) {
      // Codex often reads shared/{task-routing,safety}.md in one call.
      const group = arg.match(/\{([\w.,/-]+)\}/)
      const expanded = group ? group[1].split(',').map(name => arg.replace(group[0], name)) : [arg]
      for (const file of expanded) {
        const path = resolve(base, file)
        const resource = path === join(skill, 'SKILL.md') || path.startsWith(join(skill, 'shared') + sep)
        if (!resource || /[{}*?]/.test(file)) onlySkill = false
        if (!inside(path) && path.includes('/skills/promptify/')) otherSkill = true
        if (path === join(skill, 'shared/task-routing.md')) rules = true
      }
    }
  }
  return { onlySkill, rules, otherSkill }
}
