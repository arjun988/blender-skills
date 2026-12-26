'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { docsExternal, docsNav } from '@/lib/docs-nav'
import { SearchTrigger } from '@/components/search'
import { SITE_VERSION } from '@/lib/skills-data'

export function DocsSidebar() {
  const pathname = usePathname().replace(/\/$/, '') || '/'

  return (
    <aside className="sticky top-[4.5rem] hidden h-[calc(100vh-4.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border py-8 pr-6 lg:block">
      <SearchTrigger className="mb-8 w-full" />
      <nav className="space-y-8 text-sm">
        {docsNav.map((group) => (
          <div key={group.title}>
            <p className="mb-2 text-xs font-medium text-foreground">{group.title}</p>
            <ul className="space-y-px border-l border-border">
              {group.items.map((item) => {
                const active = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        '-ml-px block border-l py-1.5 pl-3.5 transition-colors',
                        active ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:border-white/30 hover:text-foreground'
                      )}
                    >
                      {item.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-2 text-xs font-medium text-foreground">Project</p>
          <ul className="space-y-px">
            {docsExternal.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.title} <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <p className="mt-10 font-mono text-[11px] text-muted-foreground">v{SITE_VERSION}</p>
    </aside>
  )
}
