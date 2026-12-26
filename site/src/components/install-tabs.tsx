'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SKILL_COUNT } from '@/lib/skills-data'
import { CopyButton } from '@/components/docs/mdx'

const tabs = [
  {
    id: 'claude',
    label: 'Claude Code',
    lines: ['/plugin marketplace add arjun988/blender-skills', '/plugin install blender-skills@blender-skills'],
  },
  {
    id: 'cursor',
    label: 'Cursor',
    lines: ['git clone https://github.com/arjun988/blender-skills.git', 'cp -r blender-skills/.claude/skills/* .cursor/skills/'],
  },
  {
    id: 'agents',
    label: 'Muse · Antigravity',
    lines: ['git clone https://github.com/arjun988/blender-skills.git', 'cp -r blender-skills/.claude/skills/* .agents/skills/'],
  },
  {
    id: 'mcp',
    label: 'Blender MCP',
    lines: ['claude mcp add blender -- uvx --python 3.11 blender-mcp'],
  },
]

export function InstallTabs() {
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#0d0d0d]">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-2" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              '-mb-px whitespace-nowrap border-b-2 px-3 py-3 text-[13px] transition-colors',
              t.id === active ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {t.label}
          </button>
        ))}
        <CopyButton value={tab.lines.join('\n')} className="ml-auto" />
      </div>
      <div className="space-y-1 p-6 font-mono text-[13px] leading-7">
        {tab.lines.map((l) => (
          <p key={l} className="break-all">
            <span className="select-none text-muted-foreground">$ </span>
            <span className="text-foreground/90">{l}</span>
          </p>
        ))}
        <p className="pt-3 text-muted-foreground">
          <span className="text-emerald-400">✓</span>{' '}
          {tab.id === 'mcp' ? 'blender MCP server registered' : `${SKILL_COUNT} skills installed · blender-director available`}
        </p>
      </div>
    </div>
  )
}
