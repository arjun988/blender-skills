import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { Callout } from '@/components/docs/mdx'
import { workflows } from '@/lib/skills-data'

export const metadata: Metadata = { title: 'Workflows' }

const trees = [
  {
    title: 'What are you making?',
    rows: [
      ['Everyday prop', 'prop-artist'],
      ['Hard surface or weapon', 'hard-surface'],
      ['Vehicle or mech', 'vehicle-artist'],
      ['Environment', 'environment-artist'],
      ['Vegetation', 'vegetation-artist'],
      ['Character', 'character-artist'],
      ['Creature', 'creature-artist'],
      ['FX or destruction', 'vfx-fx · physics-sim'],
    ],
  },
  {
    title: 'Which style, mood or world?',
    rows: [
      ['Anime or cel', 'anime-style'],
      ['Pixel or HD-2D', 'pixel-art-style · hd-2d-style'],
      ['Liminal or Backrooms', 'liminal-space-style'],
      ['Cyberpunk or steampunk', 'sci-fi-punk-worlds'],
      ['Cozy, neon or gritty', 'mood skills'],
      ['PS1–PS5 or VHS', 'visual-console-eras'],
      ['Not sure', 'blender-director'],
    ],
  },
  {
    title: 'Which gameplay genre?',
    rows: [
      ['FPS, battle royale, extraction', 'genre-shooter'],
      ['RPG, JRPG, MMO', 'genre-rpg'],
      ['Soulslike', 'genre-soulslike'],
      ['Strategy or city sim', 'genre-strategy-sim'],
      ['Metroidvania or roguelike', 'genre-metroidvania-roguelike'],
      ['Open world', 'genre-open-world-sandbox'],
      ['Visual novel or walking sim', 'genre-narrative-vn'],
    ],
  },
]

export default function WorkflowsPage() {
  return (
    <DocPage href="/docs/workflows" file="workflows/page.tsx">
      <p>
        For anything that spans more than one discipline, start with <code>blender-director</code> and let it route. Use
        these tables when you want to call a specialist directly.
      </p>

      <h2 id="decision-trees">Decision trees</h2>
      {trees.map((t) => (
        <div key={t.title} className="space-y-3">
          <h3 id={t.title.toLowerCase().replace(/[^a-z]+/g, '-')}>{t.title}</h3>
          <table>
            <thead>
              <tr>
                <th>If you need</th>
                <th>Use</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([need, skill]) => (
                <tr key={need}>
                  <td>{need}</td>
                  <td>
                    <code>{skill}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <h2 id="pipelines">Pipelines</h2>
      <p>Proven skill sequences for common deliverables. The director builds these automatically; they&apos;re listed so you know what to expect.</p>
      <div className="not-prose space-y-3">
        {workflows.map((wf) => (
          <div key={wf.title} className="rounded-xl border border-border p-4">
            <p className="mb-3 text-sm font-medium text-foreground">{wf.title}</p>
            <ol className="flex flex-wrap items-center gap-y-2 font-mono text-xs">
              {wf.pipeline.map((step, i) => (
                <li key={i} className="flex items-center">
                  <span className={i === 0 ? 'text-primary' : 'text-foreground/75'}>{step}</span>
                  {i < wf.pipeline.length - 1 && <span className="px-2 text-white/20">→</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <h2 id="packs">How packs work</h2>
      <p>
        Long subtype lists — steampunk, Backrooms, JRPG, vaporwave, Silent Hill — are covered as pack skills with
        reference documents rather than hundreds of one-line skills.
      </p>
      <Callout type="note" title="Example">
        Ask for steampunk and the agent loads <code>sci-fi-punk-worlds</code>, then opens{' '}
        <code>references/steampunk.md</code>. Ask for Backrooms and it loads <code>liminal-space-style</code> with{' '}
        <code>references/backrooms.md</code>.
      </Callout>
    </DocPage>
  )
}
