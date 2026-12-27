import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Move3d } from 'lucide-react'
import { SKILL_COUNT, REF_COUNT, SITE_VERSION, platforms, skillCategories, workflows } from '@/lib/skills-data'
import { GITHUB_URL, alsoCoveredBy, press, reviewerFixes } from '@/lib/site-data'
import { HeroCanvas } from '@/components/three/hero-canvas'
import { NodeGraph } from '@/components/artifacts/node-graph'
import { InstallTabs } from '@/components/install-tabs'
import { RepoStatValue } from '@/components/repo-stats'
import { Footer } from '@/components/footer'

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-t border-border pt-5">
      <span className="font-mono text-[11px] text-primary">{index}</span>
      <span className="label-mono">{children}</span>
    </div>
  )
}

const steps = [
  {
    n: '01',
    title: 'Brief before geometry',
    body: 'blender-director fixes the asset tier, triangle and texture budget, style, and export target before a single vertex exists.',
  },
  {
    n: '02',
    title: 'Specialists execute',
    body: 'Hard-surface, UV, materials, lighting and more run as Python inside your open Blender session through MCP — no narrated clicks.',
  },
  {
    n: '03',
    title: 'Validate, then ship',
    body: 'qa-review and asset-optimization check naming, scale and budgets, then the engine skill writes a clean FBX or glTF.',
  },
]

export default function HomePage() {
  const [featured, ...quotes] = press

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] max-h-[980px] min-h-[680px] overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

        <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-5 pt-16 text-center">
          <Link
            href="/docs"
            className="pointer-events-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1 text-[13px] text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          >
            <span className="font-medium text-foreground">v{SITE_VERSION}</span>
            <span className="h-3 w-px bg-white/15" />
            Installer, lite pack, and release zips
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <h1 className="max-w-5xl text-[clamp(2.5rem,6.2vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-foreground [text-wrap:balance]">
            The technical art&nbsp;team
            <br />
            <span className="text-white/45">your AI agent was&nbsp;missing.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/60">
            {SKILL_COUNT} specialist skills that plan budgets, model, unwrap, shade, validate and export — executed live in
            Blender through MCP.
          </p>

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/docs/installation" className="btn-primary">
              Get started <span className="opacity-60">— it&apos;s free</span> <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/docs/skills" className="btn-secondary">
              Browse {SKILL_COUNT} skills
            </Link>
          </div>

          <p className="mt-6 font-mono text-[11px] text-white/35">
            v{SITE_VERSION} &nbsp;|&nbsp; MIT &nbsp;|&nbsp; Claude Code · Cursor · Muse · Antigravity · Kiro · Codex
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.04] px-4 py-2 text-xs text-white/45 backdrop-blur">
            <Move3d className="h-3.5 w-3.5" /> Press and drag to orbit
          </span>
        </div>
      </section>

      {/* Coverage strip */}
      <section className="border-y border-border">
        <div className="container-page flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:gap-10">
          <a
            href="https://trendshift.io/repositories/74897?utm_source=repository-badge&utm_medium=badge&utm_campaign=badge-repository-74897"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
          >
            <img
              src="https://trendshift.io/api/badge/repositories/74897"
              alt="arjun988/blender-skills | Trendshift"
              width={250}
              height={55}
            />
          </a>
          <p className="label-mono shrink-0">Covered independently by</p>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee flex w-max gap-14">
              {[...alsoCoveredBy, ...alsoCoveredBy].map((c, i) => (
                <a
                  key={`${c.name}-${i}`}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-[15px] font-medium text-white/40 transition-colors hover:text-foreground"
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="container-page py-28 md:py-36">
        <SectionLabel index="01">Why it exists</SectionLabel>
        <p className="mt-10 max-w-5xl text-[clamp(1.75rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.03em] text-white/35">
          Agents know Blender&apos;s vocabulary.{' '}
          <span className="text-foreground">They don&apos;t know your budget.</span> Blender Skills gives them {SKILL_COUNT}{' '}
          production playbooks, {REF_COUNT}+ references, and{' '}
          <span className="text-foreground">the discipline to validate before export.</span>
        </p>

        <dl className="mt-20 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {[
            { k: 'Specialist skills', v: String(SKILL_COUNT) },
            { k: 'Reference docs', v: `${REF_COUNT}+` },
            { k: 'GitHub stars', v: <RepoStatValue kind="stars" /> },
            { k: 'Forks', v: <RepoStatValue kind="forks" /> },
          ].map((s, i) => (
            <div key={s.k} className={`border-b border-border py-8 md:border-b-0 ${i % 2 ? 'pl-6' : ''} md:pl-6 md:first:pl-0 ${i ? 'md:border-l' : ''}`}>
              <dt className="label-mono">{s.k}</dt>
              <dd className="mt-3 text-5xl font-semibold tracking-[-0.04em] text-foreground">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section className="container-page pb-28 md:pb-36">
        <SectionLabel index="02">How it works</SectionLabel>
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">
            One prompt.
            <br />
            <span className="text-white/40">A routed pipeline.</span>
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n}>
                <p className="font-mono text-xs text-primary">{s.n}</p>
                <h3 className="mt-3 font-medium text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-[#0d0d0d]">
          <div className="flex items-center gap-3 border-b border-border px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            </span>
            <span>routing / soulslike-ruin-kit</span>
            <span className="ml-auto hidden sm:inline">{workflows.length} pipelines in the docs</span>
          </div>
          <div className="bg-dot-grid p-4 md:p-8">
            <NodeGraph />
          </div>
        </div>
      </section>

      {/* Skill index */}
      <section className="container-page pb-28 md:pb-36">
        <SectionLabel index="03">The pack</SectionLabel>
        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">
            Every discipline.
            <br />
            <span className="text-white/40">{skillCategories.length} categories.</span>
          </h2>
          <Link href="/docs/skills" className="btn-secondary self-start md:self-auto">
            Open skill catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ul className="mt-12 border-t border-border">
          {skillCategories.map((cat, i) => (
            <li key={cat.id}>
              <Link
                href={`/docs/skills#cat-${cat.id}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-border py-5 transition-colors hover:bg-white/[0.015] md:grid-cols-[3rem_16rem_1fr_4rem]"
              >
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">{cat.title}</span>
                <span className="hidden truncate font-mono text-xs text-muted-foreground md:block">
                  {cat.skills.map((s) => s.name).join('  ·  ')}
                </span>
                <span className="flex items-center justify-end gap-2 font-mono text-xs text-muted-foreground">
                  {cat.skills.length}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Press */}
      <section>
        <div className="container-page pb-28 md:pb-36">
          <SectionLabel index="04">What reviewers wrote</SectionLabel>

          <figure className="mt-12 max-w-4xl">
            <blockquote className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-medium leading-[1.18] tracking-[-0.025em] text-foreground">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <span className="font-medium text-foreground">{featured.source}</span>
              <span className="text-muted-foreground">
                {featured.kind} · {featured.date}
              </span>
              <a href={featured.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
                Read
              </a>
            </figcaption>
          </figure>

          <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {quotes.map((q, i) => (
              <a
                key={`${q.source}-${i}`}
                href={q.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-8 border-b border-r border-border p-7 transition-colors hover:bg-white/[0.02]"
              >
                <p className="text-[15px] leading-relaxed text-foreground/85">“{q.quote}”</p>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{q.source}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {q.kind} · {q.date}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>
              </a>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Quotes are verbatim and unedited. We don&apos;t write testimonials — every source is linked.
          </p>
        </div>
      </section>

      {/* Accountability */}
      <section className="container-page pb-28 md:pb-36">
        <SectionLabel index="05">Flagged in public, fixed in public</SectionLabel>
        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">
              Reviewers found
              <br />
              <span className="text-white/40">real problems.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Each one is listed with who raised it and what shipped. The open item stays on the list until it&apos;s done.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-white/[0.02] text-left">
                  <th className="label-mono px-4 py-3 font-normal">Issue</th>
                  <th className="label-mono hidden px-4 py-3 font-normal sm:table-cell">Raised by</th>
                  <th className="label-mono px-4 py-3 text-right font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {reviewerFixes.map((f) => (
                  <tr key={f.flagged} className="border-b border-border align-top last:border-0">
                    <td className="px-4 py-4">
                      <p className="text-foreground">{f.flagged}</p>
                      <p className="mt-1 text-muted-foreground">{f.fix}</p>
                    </td>
                    <td className="hidden px-4 py-4 text-xs text-muted-foreground sm:table-cell">{f.by}</td>
                    <td className="px-4 py-4 text-right">
                      <span className={`whitespace-nowrap font-mono text-xs ${f.open ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {f.open ? 'Open' : f.version}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Install */}
      <section className="container-page pb-28 md:pb-36">
        <SectionLabel index="06">Install</SectionLabel>
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-5xl">
              Sixty seconds
              <br />
              <span className="text-white/40">to your first brief.</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              The same {SKILL_COUNT} skills work in every supported agent. Install the pack, connect Blender MCP, and ask
              for an asset.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3">
              {platforms.map((p) => (
                <li key={p.name} className="flex items-center gap-2 text-foreground/80">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  {p.name}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/docs/installation" className="btn-primary">
                Read the install guide <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View on GitHub
              </a>
            </div>
          </div>
          <InstallTabs />
        </div>
      </section>

      <Footer />
    </>
  )
}
