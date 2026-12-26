'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { GITHUB_URL } from '@/lib/site-data'

export function DocsToc({ headings }: { headings: { id: string; title: string }[] }) {
  const [active, setActive] = useState(headings[0]?.id)

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-96px 0px -65% 0px' }
    )
    els.forEach((e) => observer.observe(e))
    return () => observer.disconnect()
  }, [headings])

  return (
    <div className="space-y-6 text-[13px]">
      <div>
        <p className="mb-3 font-medium text-foreground">On this page</p>
        <ul className="space-y-0.5 border-l border-border">
          {headings.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                className={cn(
                  '-ml-px block border-l py-1 pl-3 transition-colors',
                  active === h.id ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                )}
              >
                {h.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-2 border-t border-border pt-5 text-muted-foreground">
        <a href={`${GITHUB_URL}/issues/new/choose`} target="_blank" rel="noopener noreferrer" className="block hover:text-foreground">
          Report an issue
        </a>
        <a href={`${GITHUB_URL}/discussions`} target="_blank" rel="noopener noreferrer" className="block hover:text-foreground">
          Ask in Discussions
        </a>
        <a href="#top" className="block hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </div>
  )
}
