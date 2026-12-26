'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/brand/logo'
import { StarCount } from '@/components/repo-stats'
import { SearchDialog, SearchTrigger } from '@/components/search'
import { GITHUB_URL } from '@/lib/site-data'
import { docsNav } from '@/lib/docs-nav'

const links = [
  { title: 'Docs', href: '/docs' },
  { title: 'Skills', href: '/docs/skills' },
  { title: 'Workflows', href: '/docs/workflows' },
  { title: 'Changelog', href: `${GITHUB_URL}/blob/main/CHANGELOG.md`, external: true },
]

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const isDocs = pathname.startsWith('/docs')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) => (href === '/docs' ? pathname.replace(/\/$/, '') === '/docs' : pathname.startsWith(href))

  const navLinks = (
    <>
      {links.map((l) =>
        l.external ? (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">
            {l.title}
          </a>
        ) : (
          <Link
            key={l.href}
            href={l.href}
            className={cn('px-3 py-1.5 transition-colors', isActive(l.href) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}
          >
            {l.title}
          </Link>
        )
      )}
    </>
  )

  const right = (
    <div className="flex items-center gap-2">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex"
        aria-label="Star on GitHub"
      >
        <Star className="h-3.5 w-3.5" />
        <StarCount />
      </a>
      <Link href="/docs/installation" className="btn-light hidden !py-1.5 sm:inline-flex">
        Get started
      </Link>
      <button className="rounded-md p-2 text-muted-foreground hover:text-foreground md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  )

  const mobile = open && (
    <div className="border-t border-border bg-background px-5 pb-6 pt-4 md:hidden">
      <SearchTrigger className="mb-4 w-full" />
      <nav className="flex flex-col text-sm [&>a]:px-0 [&>a]:py-2.5">{navLinks}</nav>
      {isDocs && (
        <div className="mt-4 space-y-4 border-t border-border pt-4 text-sm">
          {docsNav.map((g) => (
            <div key={g.title}>
              <p className="mb-1 text-xs font-medium text-foreground">{g.title}</p>
              {g.items.map((i) => (
                <Link key={i.href} href={i.href} className="block py-1.5 text-muted-foreground hover:text-foreground">
                  {i.title}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <>
      <SearchDialog />
      {isDocs ? (
        <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
          <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center gap-6 px-5 md:px-8">
            <Link href="/" className="shrink-0">
              <Logo />
            </Link>
            <span className="hidden h-5 w-px bg-border md:block" />
            <Link href="/docs" className="hidden text-sm font-medium text-foreground md:block">
              Documentation
            </Link>
            <nav className="ml-auto hidden items-center text-sm md:flex">{navLinks}</nav>
            {right}
          </div>
          {mobile}
        </header>
      ) : (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
          <div
            className={cn(
              'mx-auto max-w-[1080px] rounded-2xl border transition-colors duration-300',
              scrolled || open ? 'border-white/10 bg-[#0e0e0e]/90 backdrop-blur-xl' : 'border-white/[0.06] bg-[#0e0e0e]/50 backdrop-blur-md'
            )}
          >
            <div className="flex h-14 items-center gap-6 pl-4 pr-2.5">
              <Link href="/" className="shrink-0">
                <Logo />
              </Link>
              <nav className="mx-auto hidden items-center text-sm md:flex">{navLinks}</nav>
              <div className="ml-auto md:ml-0">{right}</div>
            </div>
            {mobile}
          </div>
        </header>
      )}
    </>
  )
}
