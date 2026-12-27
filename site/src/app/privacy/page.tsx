import type { Metadata } from 'next'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy',
}

export default function PrivacyPage() {
  return (
    <>
    <div className="max-w-2xl mx-auto px-6 pt-36 pb-24 space-y-8 text-sm text-muted-foreground leading-relaxed">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">Privacy Policy</h1>
        <p>Last updated: December 27, 2026</p>
      </div>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">Overview</h2>
        <p>
          Blender Skills is an open-source skill pack for Cursor, Claude Code, Kiro, Codex, Muse, and Antigravity. The
          skills are local Markdown files and do not collect, store, or transmit personal data.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">Data Collection</h2>
        <p>
          The skill pack collects <strong className="text-foreground">no data</strong>. There is no backend, no
          telemetry, and no user accounts.
        </p>
        <p>
          This website uses Vercel Web Analytics to count page views and visitors. Vercel states that this does not use
          cookies and does not store personal identifiers. To show current star and fork counts, your browser also
          requests public repository data from <code>api.github.com</code>, which is subject to GitHub&apos;s privacy
          policy. The homepage also loads a Trendshift badge image from <code>trendshift.io</code>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">Third-Party Services</h2>
        <p>Depending on how you use the pack, these services may be involved:</p>
        <ul className="list-disc list-inside space-y-1 pl-2">
          <li>
            <strong className="text-foreground">Blender MCP</strong> — runs locally and connects your agent to Blender
            on <code>localhost</code>.
          </li>
          <li>
            <strong className="text-foreground">Your AI agent</strong> — prompts, scene details, and viewport
            screenshots are processed by your agent&apos;s provider under its own privacy policy.
          </li>
          <li>
            <strong className="text-foreground">Meshy (optional)</strong> — the <code>meshy-3d</code> skill sends your
            prompts or images to Meshy when you choose to generate or retexture a model.
          </li>
          <li>
            <strong className="text-foreground">Asset libraries (optional)</strong> — Blender MCP can download assets
            from services such as Poly Haven and Sketchfab when you ask it to.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">Open Source</h2>
        <p>
          The full source code is available at{' '}
          <a
            href="https://github.com/arjun988/blender-skills"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            github.com/arjun988/blender-skills
          </a>
          . You can audit exactly what the pack does.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">Contact</h2>
        <p>
          Questions? Open an issue on{' '}
          <a
            href="https://github.com/arjun988/blender-skills/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub Issues
          </a>
          .
        </p>
      </section>
    </div>
      <Footer />
    </>
  )
}
