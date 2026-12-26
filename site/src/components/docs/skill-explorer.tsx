'use client'

import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { skillCategories } from '@/lib/skills-data'
import { categoryAccent } from '@/lib/site-data'

export function SkillExplorer() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return skillCategories
      .filter((c) => !category || c.id === category)
      .map((c) => ({
        ...c,
        skills: c.skills.filter((s) => !q || `${s.name} ${s.desc} ${s.tags.join(' ')}`.toLowerCase().includes(q)),
      }))
      .filter((c) => c.skills.length > 0)
  }, [query, category])

  const total = filtered.reduce((n, c) => n + c.skills.length, 0)

  return (
    <div className="not-prose">
      <div className="sticky top-[4.5rem] z-10 -mx-1 space-y-3 bg-background/90 px-1 pb-4 pt-1 backdrop-blur">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-white/[0.02] px-3 focus-within:border-white/25">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, tag or description…"
            className="h-10 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Filter skills"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear filter" className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
          <span className="font-mono text-xs text-muted-foreground">{total}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setCategory(null)}
            className={cn(
              'rounded-md border px-2.5 py-1 text-xs transition-colors',
              !category ? 'border-white/25 bg-white/[0.06] text-foreground' : 'border-border text-muted-foreground hover:text-foreground'
            )}
          >
            All
          </button>
          {skillCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(category === c.id ? null : c.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors',
                category === c.id ? 'border-white/25 bg-white/[0.06] text-foreground' : 'border-border text-muted-foreground hover:text-foreground'
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: categoryAccent[c.id] }} />
              {c.title}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="rounded-xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          No skills match “{query}”.
        </p>
      )}

      <div className="space-y-12">
        {filtered.map((c) => (
          <section key={c.id} id={`cat-${c.id}`} className="scroll-mt-44">
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <h2 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground">
                <span className="h-2 w-2 rounded-full" style={{ background: categoryAccent[c.id] }} />
                {c.title}
              </h2>
              <span className="font-mono text-xs text-muted-foreground">{c.skills.length}</span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">{c.description}</p>
            <div className="divide-y divide-border overflow-hidden rounded-xl border border-border">
              {c.skills.map((s) => (
                <div
                  key={s.name}
                  id={s.name}
                  className="grid scroll-mt-44 gap-2 px-4 py-4 transition-colors target:bg-primary/[0.07] hover:bg-white/[0.015] md:grid-cols-[15rem_1fr]"
                >
                  <code className="h-fit w-fit !border-0 !bg-transparent !p-0 text-[13px] font-medium !text-foreground">{s.name}</code>
                  <div>
                    <p className="text-sm leading-relaxed text-foreground/75">{s.desc}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span key={t} className="font-mono text-[11px] text-muted-foreground">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
