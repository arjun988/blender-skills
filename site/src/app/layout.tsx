import type { Metadata, Viewport } from 'next'
import { Inter_Tight, JetBrains_Mono, Archivo_Black } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { SITE_URL } from '@/lib/site-data'

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
const display = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--font-display' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Blender Skills — The technical art team for your AI agent',
    template: '%s · Blender Skills',
  },
  description:
    '95 specialist Blender skills for Cursor, Claude Code, Kiro, Codex, Muse, and Antigravity. MCP-first technical art pipelines — modeling, genre and style packs, VFX, QA, and engine export.',
  openGraph: {
    title: 'Blender Skills — 95 specialist skills for AI agents in Blender',
    description: '95 specialist Blender skills with 175+ references. Production pipelines executed live via Blender MCP.',
    images: ['/banner.png'],
    url: SITE_URL,
    siteName: 'Blender Skills',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blender Skills',
    description: '95 specialist Blender skills for AI coding agents, executed via Blender MCP.',
    images: ['/banner.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Analytics />
      </body>
    </html>
  )
}
