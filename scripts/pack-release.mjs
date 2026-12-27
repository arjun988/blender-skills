#!/usr/bin/env node
/**
 * Assemble full and lite release folders, then zip them when the platform allows.
 * Output: dist/blender-skills-<version>-full.zip and dist/blender-skills-<version>-lite.zip
 */

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const SKILLS_SRC = join(ROOT, '.claude', 'skills')

const ROOT_FILES = [
  'bin/blender-skills.mjs',
  'packs/lite.json',
  'package.json',
  'version.json',
  'README.md',
  'QUICKSTART.md',
  'LICENSE',
  'SECURITY.md',
  '.mcp.json',
  '.cursor/mcp.json',
  'docs/BLENDER_MCP_SETUP.md',
]

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function skillNames() {
  return readdirSync(SKILLS_SRC)
    .filter((name) => name !== 'references' && statSync(join(SKILLS_SRC, name)).isDirectory())
    .sort()
}

function copyPath(src, dest) {
  mkdirSync(dirname(dest), { recursive: true })
  cpSync(src, dest, { recursive: true })
}

function writePack(folder, skills) {
  rmSync(folder, { recursive: true, force: true })
  mkdirSync(folder, { recursive: true })

  for (const rel of ROOT_FILES) {
    const src = join(ROOT, rel)
    if (!existsSync(src)) throw new Error(`Missing ${rel}`)
    copyPath(src, join(folder, rel))
  }

  for (const name of skills) {
    copyPath(join(SKILLS_SRC, name), join(folder, '.claude', 'skills', name))
  }
  copyPath(join(SKILLS_SRC, 'references'), join(folder, '.claude', 'skills', 'references'))

  writeFileSync(
    join(folder, 'INSTALL.txt'),
    [
      'Blender Skills release pack',
      '',
      'From this folder:',
      '  node bin/blender-skills.mjs --agent cursor',
      '  node bin/blender-skills.mjs --agent cursor --pack lite',
      '',
      'Or copy .claude/skills into your agent skills directory and keep references/.',
      'Then follow docs/BLENDER_MCP_SETUP.md.',
      '',
    ].join('\n')
  )
}

function zipFolder(folder, zipPath) {
  rmSync(zipPath, { force: true })
  const base = zipPath.replace(/\.zip$/i, '')
  const pythons = process.platform === 'win32' ? ['py', 'python'] : ['python3', 'python']
  for (const command of pythons) {
    const result = spawnSync(
      command,
      ['-c', 'import shutil,sys; shutil.make_archive(sys.argv[1], "zip", sys.argv[2])', base, folder],
      { stdio: 'inherit' }
    )
    if (result.status === 0 && existsSync(zipPath)) return
  }
  throw new Error(`Failed to zip ${folder}. Python is required to build release archives.`)
}

function main() {
  const version = readJson(join(ROOT, 'version.json')).version
  const tag = process.env.GITHUB_REF_NAME
  if (process.env.GITHUB_REF_TYPE === 'tag' && tag !== `v${version}`) {
    throw new Error(`Tag ${tag} does not match version.json (${version})`)
  }

  const allSkills = skillNames()
  const liteSkills = readJson(join(ROOT, 'packs', 'lite.json')).skills
  const missingLite = liteSkills.filter((name) => !allSkills.includes(name))
  if (missingLite.length > 0) throw new Error(`Lite pack lists missing skills: ${missingLite.join(', ')}`)

  mkdirSync(DIST, { recursive: true })

  const packs = [
    { id: 'full', skills: allSkills },
    { id: 'lite', skills: liteSkills },
  ]

  for (const pack of packs) {
    const folder = join(DIST, `blender-skills-${version}-${pack.id}`)
    const zipPath = join(DIST, `blender-skills-${version}-${pack.id}.zip`)
    writePack(folder, pack.skills)
    zipFolder(folder, zipPath)
    process.stdout.write(`Wrote ${zipPath} (${pack.skills.length} skills)\n`)
  }
}

try {
  main()
} catch (error) {
  process.stderr.write(`${error.message}\n`)
  process.exit(1)
}
