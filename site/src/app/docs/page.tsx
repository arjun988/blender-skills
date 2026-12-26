import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { DocPage } from '@/components/docs/doc-page'
import { Callout } from '@/components/docs/mdx'
import { SKILL_COUNT, REF_COUNT, platforms, skillCategories } from '@/lib/skills-data'

export const metadata: Metadata = { title: 'Introduction' }

const cards = [
  { title: 'Installation', href: '/docs/installation', body: 'Add the pack to your agent in under a minute.' },
  { title: 'Blender MCP', href: '/docs/blender-mcp', body: 'Connect the agent to a live Blender session.' },
  { title: 'Quickstart', href: '/docs/quickstart', body: 'Build your first production asset end to end.' },
  { title: 'Skill catalog', href: '/docs/skills', body: `Search all ${SKILL_COUNT} skills by name or category.` },
]

export default function IntroductionPage() {
  return (
    <DocPage href="/docs" file="page.tsx">
      <div className="not-prose grid gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="group rounded-xl border border-border p-5 transition-colors hover:border-white/20 hover:bg-white/[0.015]">
            <span className="flex items-center justify-between font-medium text-foreground">
              {c.title}
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </span>
            <span className="mt-1.5 block text-sm text-muted-foreground">{c.body}</span>
          </Link>
        ))}
      </div>

      <h2 id="what-it-is">What it is</h2>
      <p>
        Blender Skills is an open-source pack of <strong>{SKILL_COUNT} specialist skills</strong> and{' '}
        <strong>{REF_COUNT}+ reference documents</strong> for AI coding agents. Each skill is a <code>SKILL.md</code> file
        that teaches the agent one discipline — hard-surface modeling, UV unwrapping, PBR materials, engine export — with
        the budgets, naming rules and validation steps a senior technical artist would apply.
      </p>
      <p>
        Without it, an agent asked for “a game-ready crate” usually writes a tutorial or a loose script with names like{' '}
        <code>Cube.001</code>. With it, the agent writes a production brief, builds inside Blender, and checks its own work
        before export.
      </p>

      <h2 id="how-it-works">How it works</h2>
      <ol>
        <li>
          <strong>Plan.</strong> <code>blender-director</code> reads your request and fixes the asset tier, polycount and
          texture budget, style, and export target.
        </li>
        <li>
          <strong>Route.</strong> It selects the specialist skills the job needs — for example <code>hard-surface</code>,{' '}
          <code>uv-workflow</code>, <code>materials</code> and <code>unreal-export</code>.
        </li>
        <li>
          <strong>Execute.</strong> Specialists run Python inside your open Blender session through Blender MCP instead of
          describing clicks.
        </li>
        <li>
          <strong>Validate.</strong> <code>qa-review</code> and <code>asset-optimization</code> check naming, scale,
          transforms and budgets before anything is exported.
        </li>
      </ol>
      <Callout type="note" title="Skills work without MCP, but execute with it">
        If Blender MCP isn&apos;t connected, the skills still guide the agent, but it can only give instructions. Connect MCP
        to let it build directly in Blender.
      </Callout>

      <h2 id="whats-included">What&apos;s included</h2>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Skills</th>
            <th>Covers</th>
          </tr>
        </thead>
        <tbody>
          {skillCategories.map((c) => (
            <tr key={c.id}>
              <td className="whitespace-nowrap">
                <Link href={`/docs/skills#cat-${c.id}`} className="not-prose text-foreground hover:text-primary">
                  {c.title}
                </Link>
              </td>
              <td className="font-mono text-xs">{c.skills.length}</td>
              <td className="text-muted-foreground">{c.description}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="supported-agents">Supported agents</h2>
      <p>The same skill folders work across every agent that reads Agent Skills. Only the install path differs.</p>
      <table>
        <thead>
          <tr>
            <th>Agent</th>
            <th>How it loads skills</th>
          </tr>
        </thead>
        <tbody>
          {platforms.map((p) => (
            <tr key={p.name}>
              <td className="whitespace-nowrap font-medium text-foreground">{p.name}</td>
              <td className="text-muted-foreground">
                {p.blurb.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocPage>
  )
}
