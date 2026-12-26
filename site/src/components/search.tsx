'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CornerDownLeft, FileText, Hash, Search, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { flatDocs } from '@/lib/docs-nav'
import { skillCategories } from '@/lib/skills-data'

type Result = { kind: 'page' | 'section' | 'skill'; title: string; subtitle: string; href: string }

const OPEN_EVENT = 'bs:open-search'

const index: Result[] = [
  ...flatDocs.map((d) => ({ kind: 'page' as const, title: d.title, subtitle: d.description, href: d.href })),
  ...flatDocs.flatMap((d) =>
    (d.headings ?? []).map((h) => ({ kind: 'section' as const, title: h.title, subtitle: d.title, href: `${d.href}#${h.id}` }))
  ),
  ...skillCategories.flatMap((c) =>
    c.skills.map((s) => ({ kind: 'skill' as const, title: s.name, subtitle: s.desc, href: `/docs/skills#${s.name}` }))
  ),
]

const icons = { page: FileText, section: Hash, skill: Sparkles }

export function SearchTrigger({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={cn(
        'flex items-center gap-2 rounded-lg border border-border bg-white/[0.02] px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground',
        className
      )}
    >
      <Search className="h-3.5 w-3.5" />
      <span className="flex-1 text-left">Search docs</span>
      <kbd className="rounded border border-border bg-white/[0.04] px-1.5 font-mono text-[10px]">⌘K</kbd>
    </button>
  )
}

export function SearchDialog() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_EVENT, onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return index.filter((r) => r.kind === 'page')
    const terms = q.split(/\s+/)
    return index
      .map((r) => {
        const hay = `${r.title} ${r.subtitle}`.toLowerCase()
        if (!terms.every((t) => hay.includes(t))) return null
        const score = (r.title.toLowerCase().startsWith(q) ? 0 : r.title.toLowerCase().includes(q) ? 1 : 2) + (r.kind === 'page' ? 0 : 0.5)
        return { r, score }
      })
      .filter((x): x is { r: Result; score: number } => !!x)
      .sort((a, b) => a.score - b.score)
      .slice(0, 12)
      .map((x) => x.r)
  }, [query])

  function go(r: Result | undefined) {
    if (!r) return
    setOpen(false)
    router.push(r.href)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-label="Search documentation"
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCursor(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setCursor((c) => Math.min(c + 1, results.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setCursor((c) => Math.max(c - 1, 0))
              } else if (e.key === 'Enter') {
                go(results[cursor])
              }
            }}
            placeholder="Search pages, sections and 95 skills…"
            className="h-14 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border px-1.5 font-mono text-[10px] text-muted-foreground">ESC</kbd>
        </div>
        <ul className="max-h-[min(60vh,420px)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted-foreground">No results for “{query}”</li>}
          {results.map((r, i) => {
            const Icon = icons[r.kind]
            return (
              <li key={`${r.kind}-${r.href}`}>
                <button
                  type="button"
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => go(r)}
                  className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left', i === cursor && 'bg-white/[0.06]')}
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1">
                    <span className={cn('block truncate text-sm text-foreground', r.kind === 'skill' && 'font-mono')}>{r.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{r.subtitle}</span>
                  </span>
                  {i === cursor && <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground" />}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-border px-4 py-2 font-mono text-[10px] text-muted-foreground">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span className="ml-auto">{index.length} entries</span>
        </div>
      </div>
    </div>
  )
}
