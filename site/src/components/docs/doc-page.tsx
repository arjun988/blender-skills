import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronRight, Pencil } from 'lucide-react'
import { docContext, editUrl } from '@/lib/docs-nav'
import { DocsToc } from '@/components/docs/toc'

type Props = {
  href: string
  file: string
  children: React.ReactNode
  toc?: { id: string; title: string }[]
  wide?: boolean
}

export function DocPage({ href, file, children, toc, wide }: Props) {
  const { doc, prev, next } = docContext(href)
  const headings = toc ?? doc?.headings ?? []

  return (
    <div className="flex gap-12">
      <article className={`min-w-0 flex-1 ${wide ? '' : 'max-w-[760px]'}`}>
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
          <span>{doc?.group}</span>
          {doc?.href !== '/docs' && (
            <>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
              <span className="text-foreground">{doc?.title}</span>
            </>
          )}
        </nav>

        <header className="mb-10 border-b border-border pb-8">
          <h1 className="text-[2.5rem] font-semibold leading-tight tracking-[-0.03em] text-foreground">{doc?.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{doc?.description}</p>
        </header>

        <div className="docs-prose">{children}</div>

        <footer className="mt-16 space-y-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link href={prev.href} className="group rounded-xl border border-border p-4 transition-colors hover:border-white/20">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous
                </span>
                <span className="mt-1 block font-medium text-foreground group-hover:text-primary">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={next.href}
                className="group rounded-xl border border-border p-4 text-right transition-colors hover:border-white/20"
              >
                <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 block font-medium text-foreground group-hover:text-primary">{next.title}</span>
              </Link>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-[13px] text-muted-foreground">
            <a href={editUrl(file)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Pencil className="h-3.5 w-3.5" /> Edit this page on GitHub
            </a>
            <span>MIT License · Community project, not affiliated with the Blender Foundation</span>
          </div>
        </footer>
      </article>

      {headings.length > 0 && (
        <aside className="sticky top-24 hidden h-fit w-52 shrink-0 xl:block">
          <DocsToc headings={headings} />
        </aside>
      )}
    </div>
  )
}
