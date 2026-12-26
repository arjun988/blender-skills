import Link from 'next/link'
import { SITE_VERSION } from '@/lib/skills-data'
import { GITHUB_URL } from '@/lib/site-data'

const columns = [
  {
    title: 'Docs',
    links: [
      { label: 'Introduction', href: '/docs' },
      { label: 'Installation', href: '/docs/installation' },
      { label: 'Blender MCP', href: '/docs/blender-mcp' },
      { label: 'Quickstart', href: '/docs/quickstart' },
    ],
  },
  {
    title: 'Reference',
    links: [
      { label: 'Skill catalog', href: '/docs/skills' },
      { label: 'Workflows', href: '/docs/workflows' },
      { label: 'Conventions', href: '/docs/conventions' },
      { label: 'Troubleshooting', href: '/docs/troubleshooting' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: GITHUB_URL, external: true },
      { label: 'Changelog', href: `${GITHUB_URL}/blob/main/CHANGELOG.md`, external: true },
      { label: 'Security', href: `${GITHUB_URL}/blob/main/SECURITY.md`, external: true },
      { label: 'Privacy', href: '/privacy' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-xs space-y-4">
          <p className="text-[15px] font-medium text-foreground">The technical art team your agent was missing.</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Free and open source under MIT. Community project, not affiliated with the Blender Foundation.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="label-mono mb-4">{col.title}</p>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    target={'external' in l ? '_blank' : undefined}
                    rel={'external' in l ? 'noopener noreferrer' : undefined}
                    className="text-foreground/70 transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap font-display text-[clamp(2rem,8.4vw,6.9rem)] leading-[0.82] tracking-[-0.04em] text-primary"
        >
          BLENDER SKILLS.
        </p>
      </div>

      <div className="container-page flex flex-col justify-between gap-2 border-t border-border py-6 font-mono text-[11px] text-muted-foreground md:flex-row">
        <span>© 2026 arjun988 · MIT · v{SITE_VERSION}</span>
        <span>Blender® is a registered trademark of the Blender Foundation.</span>
      </div>
    </footer>
  )
}
