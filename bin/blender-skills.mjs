#!/usr/bin/env node
/**
 * Copy Blender Skills into an agent skills directory.
 * Works from a git clone, a GitHub Release zip, or:
 *   npx --yes github:arjun988/blender-skills -- --agent cursor
 */

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SKILLS_SRC = join(ROOT, '.claude', 'skills')
const LITE_FILE = join(ROOT, 'packs', 'lite.json')
const VERSION_FILE = join(ROOT, 'version.json')

const AGENTS = {
  cursor: { project: ['.cursor', 'skills'], global: ['.cursor', 'skills'] },
  claude: { project: ['.claude', 'skills'], global: ['.claude', 'skills'] },
  muse: { project: ['.agents', 'skills'], global: ['.config', 'muse', 'skills'] },
  antigravity: { project: ['.agents', 'skills'], global: ['.gemini', 'config', 'skills'] },
  kiro: { project: ['.kiro', 'skills'], global: null },
  codex: { project: ['.codex', 'skills'], global: ['.codex', 'skills'] },
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function skillNames(root = SKILLS_SRC) {
  if (!existsSync(root)) return []
  return readdirSync(root)
    .filter((name) => name !== 'references' && statSync(join(root, name)).isDirectory())
    .filter((name) => existsSync(join(root, name, 'SKILL.md')))
    .sort()
}

function parseArgs(argv) {
  const opts = {
    agents: [],
    pack: 'full',
    skills: [],
    dir: process.cwd(),
    target: null,
    global: false,
    clean: false,
    dryRun: false,
    list: false,
    help: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    const next = () => {
      const value = argv[i + 1]
      if (!value || value.startsWith('-')) throw new Error(`Missing value for ${arg}`)
      i += 1
      return value
    }

    if (arg === '--') continue // npx passes the separator through
    else if (arg === '-h' || arg === '--help') opts.help = true
    else if (arg === '--list') opts.list = true
    else if (arg === '--dry-run') opts.dryRun = true
    else if (arg === '--global') opts.global = true
    else if (arg === '--clean') opts.clean = true
    else if (arg === '--lite') opts.pack = 'lite'
    else if (arg === '--full') opts.pack = 'full'
    else if (arg === '--agent' || arg === '-a') opts.agents.push(...next().split(',').map((item) => item.trim()).filter(Boolean))
    else if (arg === '--pack') opts.pack = next()
    else if (arg === '--skills') opts.skills.push(...next().split(',').map((item) => item.trim()).filter(Boolean))
    else if (arg === '--dir') opts.dir = resolve(next())
    else if (arg === '--target') opts.target = resolve(next())
    else throw new Error(`Unknown argument: ${arg}`)
  }

  return opts
}

function helpText() {
  const version = existsSync(VERSION_FILE) ? readJson(VERSION_FILE).version : 'unknown'
  return `Blender Skills installer v${version}

Usage:
  npx --yes github:arjun988/blender-skills -- --agent cursor
  node bin/blender-skills.mjs --agent cursor --pack lite

Options:
  --agent, -a <name>   cursor, claude, muse, antigravity, kiro, codex, or all
  --pack <full|lite>   Install every skill, or the lite production set
  --lite               Same as --pack lite
  --skills <list>      Comma-separated skill names. Always keeps blender-director
  --dir <path>         Project root (default: current directory)
  --target <path>      Exact skills directory. Overrides --agent paths
  --global             Install into the user skills folder instead of the project
  --clean              Remove previously installed Blender Skills folders first
  --dry-run            Print what would be copied
  --list               List skills in this pack
  --help, -h           Show this help

The shared references/ folder is always copied. Restart the agent after install.
`
}

function detectAgents(dir) {
  const found = []
  if (existsSync(join(dir, '.cursor'))) found.push('cursor')
  if (existsSync(join(dir, '.claude'))) found.push('claude')
  if (existsSync(join(dir, '.agents'))) found.push('muse')
  if (existsSync(join(dir, '.kiro'))) found.push('kiro')
  if (existsSync(join(dir, '.codex'))) found.push('codex')
  return found
}

function resolveAgents(opts) {
  if (opts.target) return ['custom']
  let agents = opts.agents.flatMap((name) => (name === 'all' ? Object.keys(AGENTS) : [name]))
  if (agents.length === 0) {
    const detected = detectAgents(opts.dir)
    if (detected.length === 1) agents = detected
  }
  if (agents.length === 0) {
    throw new Error('Pass --agent cursor|claude|muse|antigravity|kiro|codex|all, or --target <dir>')
  }
  for (const agent of agents) {
    if (!AGENTS[agent]) throw new Error(`Unknown agent: ${agent}`)
    if (opts.global && !AGENTS[agent].global) {
      throw new Error(`${agent} has no documented global skills path. Use --target <dir>.`)
    }
  }
  return [...new Set(agents)]
}

function destinationFor(agent, opts) {
  if (agent === 'custom') return opts.target
  const parts = opts.global ? AGENTS[agent].global : AGENTS[agent].project
  const base = opts.global ? homedir() : opts.dir
  return join(base, ...parts)
}

function selectedSkills(opts, available) {
  const availableSet = new Set(available)
  let names

  if (opts.skills.length > 0) {
    names = opts.skills
  } else if (opts.pack === 'lite') {
    names = readJson(LITE_FILE).skills
  } else if (opts.pack === 'full') {
    names = available
  } else {
    throw new Error(`Unknown pack: ${opts.pack}. Use full or lite.`)
  }

  if (!names.includes('blender-director') && availableSet.has('blender-director')) {
    names = ['blender-director', ...names]
  }

  const missing = names.filter((name) => !availableSet.has(name))
  if (missing.length > 0) {
    throw new Error(`Unknown or unavailable skills: ${missing.join(', ')}`)
  }

  return [...new Set(names)]
}

function copyDir(src, dest, dryRun) {
  if (dryRun) return
  mkdirSync(dirname(dest), { recursive: true })
  cpSync(src, dest, { recursive: true })
}

function cleanDest(dest, available, dryRun) {
  if (!existsSync(dest)) return
  for (const name of [...available, 'references']) {
    const path = join(dest, name)
    if (!existsSync(path)) continue
    if (dryRun) continue
    rmSync(path, { recursive: true, force: true })
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2))
  if (opts.help) {
    process.stdout.write(helpText())
    return
  }

  const available = skillNames()
  if (available.length === 0) {
    throw new Error(`No skills found in ${SKILLS_SRC}`)
  }

  if (opts.list) {
    const lite = new Set(readJson(LITE_FILE).skills)
    for (const name of available) {
      process.stdout.write(`${lite.has(name) ? '*' : ' '} ${name}\n`)
    }
    process.stdout.write(`\n${available.length} skills. * = included in --pack lite\n`)
    return
  }

  const agents = resolveAgents(opts)
  const skills = selectedSkills(opts, available)
  const destinations = [...new Set(agents.map((agent) => destinationFor(agent, opts)))]

  process.stdout.write(`Installing ${skills.length} skills (${opts.skills.length ? 'custom' : opts.pack})\n`)

  for (const dest of destinations) {
    if (resolve(dest) === resolve(SKILLS_SRC)) {
      throw new Error('Refusing to install onto the pack source directory. Run this from your project.')
    }
    process.stdout.write(`→ ${dest}\n`)
    if (opts.clean) cleanDest(dest, available, opts.dryRun)
    if (!opts.dryRun) mkdirSync(dest, { recursive: true })
    for (const name of skills) {
      copyDir(join(SKILLS_SRC, name), join(dest, name), opts.dryRun)
    }
    copyDir(join(SKILLS_SRC, 'references'), join(dest, 'references'), opts.dryRun)
  }

  if (opts.dryRun) process.stdout.write('Dry run only. Nothing was copied.\n')
  else process.stdout.write('Done. Restart your agent, then connect Blender MCP.\n')
}

try {
  main()
} catch (error) {
  process.stderr.write(`${error.message}\n`)
  process.exit(1)
}
