'use client'

import { Children, isValidElement, useState } from 'react'
import { AlertTriangle, Check, Copy, Info, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({ value, className }: { value: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      aria-label="Copy to clipboard"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        } catch {
          setCopied(false)
        }
      }}
      className={cn('rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground', className)}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  )
}

export function CodeBlock({ code, title, lang = 'bash' }: { code: string; title?: string; lang?: string }) {
  const value = code.trim()
  return (
    <div className="not-prose overflow-hidden rounded-xl border border-border bg-[#0d0d0d]">
      <div className="flex items-center justify-between border-b border-border bg-white/[0.015] py-1.5 pl-4 pr-2">
        <span className="font-mono text-xs text-muted-foreground">{title ?? lang}</span>
        <CopyButton value={value} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-foreground/90">
        <code>
          {value.split('\n').map((line, i) => (
            <span key={i} className={cn('block', line.trimStart().startsWith('#') && 'text-muted-foreground')}>
              {line || ' '}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

const calloutStyles = {
  note: { icon: Info, className: 'border-sky-400/20 bg-sky-400/[0.04]', iconClass: 'text-sky-400', label: 'Note' },
  tip: { icon: Lightbulb, className: 'border-emerald-400/20 bg-emerald-400/[0.04]', iconClass: 'text-emerald-400', label: 'Tip' },
  warning: { icon: AlertTriangle, className: 'border-amber-400/25 bg-amber-400/[0.05]', iconClass: 'text-amber-400', label: 'Warning' },
}

export function Callout({ type = 'note', title, children }: { type?: keyof typeof calloutStyles; title?: string; children: React.ReactNode }) {
  const s = calloutStyles[type]
  return (
    <div className={cn('flex gap-3 rounded-xl border px-4 py-3.5 text-sm leading-6', s.className)}>
      <s.icon className={cn('mt-1 h-4 w-4 shrink-0', s.iconClass)} />
      <div className="min-w-0 space-y-1 [&_p]:m-0">
        <p className="font-medium text-foreground">{title ?? s.label}</p>
        <div className="text-foreground/75">{children}</div>
      </div>
    </div>
  )
}

export function Steps({ children }: { children: React.ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement)
  return (
    <ol className="!list-none !pl-0 !space-y-0">
      {items.map((child, i) => (
        <li key={i} className="relative pb-8 pl-11 last:pb-0">
          {i < items.length - 1 && <span className="absolute bottom-0 left-[13px] top-8 w-px bg-border" />}
          <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card font-mono text-xs text-foreground">
            {i + 1}
          </span>
          {child}
        </li>
      ))}
    </ol>
  )
}

export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="pt-0.5 font-medium text-foreground">{title}</p>
      {children}
    </div>
  )
}

export function Tabs({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="not-prose">
      <div className="flex gap-1 overflow-x-auto border-b border-border" role="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              '-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm transition-colors',
              i === active ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="pt-4">{tabs[active].content}</div>
    </div>
  )
}
