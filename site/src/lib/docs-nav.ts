import { GITHUB_URL } from '@/lib/site-data'

export type DocLink = {
  title: string
  href: string
  description: string
  headings?: { id: string; title: string }[]
}

export type DocGroup = { title: string; items: DocLink[] }

export const docsNav: DocGroup[] = [
  {
    title: 'Get started',
    items: [
      {
        title: 'Introduction',
        href: '/docs',
        description: 'What Blender Skills is, how the director routes work, and what ships in the pack.',
        headings: [
          { id: 'what-it-is', title: 'What it is' },
          { id: 'how-it-works', title: 'How it works' },
          { id: 'whats-included', title: "What's included" },
          { id: 'supported-agents', title: 'Supported agents' },
        ],
      },
      {
        title: 'Installation',
        href: '/docs/installation',
        description: 'Install the skill pack in Claude Code, Cursor, Kiro, Codex, Muse, or Antigravity.',
        headings: [
          { id: 'requirements', title: 'Requirements' },
          { id: 'one-command', title: 'One command' },
          { id: 'lite-pack', title: 'Lite pack' },
          { id: 'release-zips', title: 'Release zips' },
          { id: 'claude-code', title: 'Claude Code' },
          { id: 'cursor', title: 'Cursor' },
          { id: 'muse-antigravity', title: 'Muse & Antigravity' },
          { id: 'kiro-codex', title: 'Kiro & Codex' },
          { id: 'verify', title: 'Verify the install' },
        ],
      },
      {
        title: 'Blender MCP',
        href: '/docs/blender-mcp',
        description: 'Connect your agent to a live Blender session over the cross-platform uvx launcher.',
        headings: [
          { id: 'install-uv', title: 'Install uv' },
          { id: 'install-addon', title: 'Install the addon' },
          { id: 'configure-client', title: 'Configure your client' },
          { id: 'client-paths', title: 'Client paths' },
          { id: 'safety', title: 'Safety' },
        ],
      },
      {
        title: 'Quickstart',
        href: '/docs/quickstart',
        description: 'Your first production asset, what the agent does at each step, and prompts to try.',
        headings: [
          { id: 'first-prompt', title: 'First prompt' },
          { id: 'what-happens', title: 'What happens' },
          { id: 'reference-images', title: 'Reference images' },
          { id: 'example-prompts', title: 'Example prompts' },
        ],
      },
    ],
  },
  {
    title: 'Reference',
    items: [
      {
        title: 'Skill catalog',
        href: '/docs/skills',
        description: 'Search and filter all 95 specialist skills by category.',
      },
      {
        title: 'Workflows',
        href: '/docs/workflows',
        description: 'Decision trees for picking skills and ready-made multi-skill pipelines.',
        headings: [
          { id: 'decision-trees', title: 'Decision trees' },
          { id: 'pipelines', title: 'Pipelines' },
          { id: 'packs', title: 'How packs work' },
        ],
      },
      {
        title: 'Conventions',
        href: '/docs/conventions',
        description: 'Naming prefixes, budgets, and the anti-patterns the skills are designed to prevent.',
        headings: [
          { id: 'naming', title: 'Naming' },
          { id: 'validation', title: 'Validation' },
          { id: 'anti-patterns', title: 'Anti-patterns' },
        ],
      },
    ],
  },
  {
    title: 'Help',
    items: [
      {
        title: 'Troubleshooting',
        href: '/docs/troubleshooting',
        description: 'Fixes for skills not loading, MCP connection errors, and agents narrating instead of executing.',
        headings: [
          { id: 'skills-not-loading', title: 'Skills not loading' },
          { id: 'mcp-not-connecting', title: 'MCP not connecting' },
          { id: 'narrating', title: 'Agent narrates UI steps' },
          { id: 'get-help', title: 'Get help' },
        ],
      },
    ],
  },
]

export const docsExternal = [
  { title: 'Changelog', href: `${GITHUB_URL}/blob/main/CHANGELOG.md` },
  { title: 'Security', href: `${GITHUB_URL}/blob/main/SECURITY.md` },
  { title: 'Contributing', href: `${GITHUB_URL}/blob/main/CONTRIBUTING.md` },
]

export const flatDocs = docsNav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })))

export function docContext(href: string) {
  const index = flatDocs.findIndex((d) => d.href === href)
  return {
    doc: flatDocs[index],
    prev: index > 0 ? flatDocs[index - 1] : undefined,
    next: index >= 0 && index < flatDocs.length - 1 ? flatDocs[index + 1] : undefined,
  }
}

export const editUrl = (file: string) => `${GITHUB_URL}/edit/main/site/src/app/docs/${file}`
