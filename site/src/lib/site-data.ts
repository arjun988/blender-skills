export const SITE_URL = 'https://blender-skills.vercel.app'
export const GITHUB_REPO = 'arjun988/blender-skills'
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`

/** Fallback snapshot shown before the live GitHub API response arrives (or if it is rate-limited). */
export const REPO_SNAPSHOT = {
  stars: 9763,
  forks: 805,
  asOf: 'Dec 2026',
}

export const AGENT_COUNT = 6

export type PressItem = {
  source: string
  author?: string
  date: string
  kind: string
  quote: string
  href: string
  accent: string
}

/** Independent third-party coverage. Quotes are verbatim from each article. */
export const press: PressItem[] = [
  {
    source: 'Thaki Cloud Tech Blog',
    date: 'Oct 27, 2026',
    kind: 'Repository audit',
    quote:
      'The README numbers are exact. A repo whose marketing number matches the actual directory count is rare.',
    href: 'https://thakicloud.com/tech-blog/en/agentops/blender-skills-agent/',
    accent: 'socket-geometry',
  },
  {
    source: 'codigoagente',
    date: 'Dec 7, 2026',
    kind: 'Hands-on test · Blender 5.3',
    quote: 'This shows the rules are coherent and runnable with bpy.',
    href: 'https://codigoagente.blog/en/blender-skills-claude-code-blender-mcp-setup',
    accent: 'socket-shader',
  },
  {
    source: 'HoangYell',
    author: 'Hoang Yell',
    date: 'Dec 13, 2026',
    kind: '19-min explainer',
    quote:
      'Blender Skills exists because a general agent knows the word “retopology” but not your budget. It is the difference between an assistant and a pipeline.',
    href: 'https://hoangyell.com/blender-skills-explained/',
    accent: 'socket-string',
  },
  {
    source: 'ReviewRamble',
    date: 'Dec 25, 2026',
    kind: 'Independent review · 3.3 / 5',
    quote:
      'The useful ones deal with chores that agents tend to skip, such as polygon budgets, collision shapes and naming for game engines.',
    href: 'https://www.reviewramble.com/github-repos/blender-skills',
    accent: 'socket-color',
  },
  {
    source: 'Thaki Cloud Tech Blog',
    date: 'Oct 27, 2026',
    kind: 'Architecture take',
    quote:
      'The skill-pack + MCP-bridge pattern ports cleanly into non-code territory, into DCC tools like Blender, and the structure holds.',
    href: 'https://thakicloud.com/tech-blog/en/agentops/blender-skills-agent/',
    accent: 'socket-vector',
  },
  {
    source: 'codigoagente',
    date: 'Dec 7, 2026',
    kind: 'Conclusion',
    quote:
      'Blender Skills brings order where an agent usually improvises: names, budget, style and validation.',
    href: 'https://codigoagente.blog/en/blender-skills-claude-code-blender-mcp-setup',
    accent: 'socket-object',
  },
]

export const alsoCoveredBy = [
  { name: 'Slop Scout', href: 'https://slopscoutai.com/t/blenderskills' },
  { name: 'ReviewRamble', href: 'https://www.reviewramble.com/github-repos/blender-skills' },
  { name: 'HoangYell', href: 'https://hoangyell.com/blender-skills-explained/' },
  { name: 'codigoagente', href: 'https://codigoagente.blog/en/blender-skills-claude-code-blender-mcp-setup' },
  { name: 'Thaki Cloud', href: 'https://thakicloud.com/tech-blog/en/agentops/blender-skills-agent/' },
  { name: 'r/ClaudeCode launch', href: 'https://www.reddit.com/r/ClaudeCode/comments/1up4mln/i_couldnt_find_a_good_blender_skills_package_for/' },
]

/** Issues raised publicly by reviewers and how each was resolved. */
export const reviewerFixes: { flagged: string; by: string; fix: string; version: string; open?: boolean }[] = [
  {
    flagged: 'MCP config launched through Windows-only cmd /c, so macOS and Linux could not connect.',
    by: 'ReviewRamble · Thaki Cloud · codigoagente',
    fix: 'Cross-platform uvx --python 3.11 launcher in both MCP configs, checked in CI.',
    version: 'v2.0.0',
  },
  {
    flagged: 'blender-director declared role twice, so Claude.ai refused to load it.',
    by: 'ReviewRamble · Thaki Cloud',
    fix: 'Single role: orchestrator, enforced by the schema validator.',
    version: 'v2.0.0',
  },
  {
    flagged: 'Plugin install command looked inherited from a template.',
    by: 'codigoagente',
    fix: 'Quick Start now documents /plugin install blender-skills@blender-skills from the repo marketplace.',
    version: 'v2.0.0',
  },
  {
    flagged: 'execute_blender_code runs arbitrary Python inside your open scene.',
    by: 'HoangYell · codigoagente',
    fix: 'SECURITY.md with save-first guidance and private vulnerability reporting.',
    version: 'v2.0.0',
  },
  {
    flagged: 'A 3.5-month gap with no pushes and no guard on the skill mirrors.',
    by: 'Thaki Cloud',
    fix: 'Validator + GitHub Actions on every push and PR; v2.0 and v2.1 shipped in December.',
    version: 'v2.1.0',
  },
  {
    flagged: 'No before-and-after examples showing how much the pack helps.',
    by: 'ReviewRamble',
    fix: 'On the roadmap: side-by-side renders with and without the skills.',
    version: 'Next',
    open: true,
  },
]

/** Category accent colors map to Blender node-socket colors. */
export const categoryAccent: Record<string, string> = {
  orchestration: 'hsl(var(--blender-orange))',
  modeling: 'hsl(var(--socket-geometry))',
  workflow: 'hsl(var(--socket-shader))',
  technical: 'hsl(var(--socket-vector))',
  pipeline: 'hsl(var(--socket-string))',
  'style-core': 'hsl(var(--socket-color))',
  'style-extended': '#ff6fae',
  'horror-packs': '#ff5a5a',
  worlds: '#38d0ff',
  moods: '#c792ff',
  genres: 'hsl(var(--socket-object))',
  eras: 'hsl(var(--socket-float))',
}

export function formatCount(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n)
}
