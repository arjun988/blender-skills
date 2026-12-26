import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { Callout } from '@/components/docs/mdx'
import { namingRef } from '@/lib/skills-data'

export const metadata: Metadata = { title: 'Conventions' }

const example = (prefix: string) =>
  prefix === 'UCX_' ? 'UCX_SM_Crate_01' : prefix === 'FX_' ? 'FX_Emit_Sparks' : `${prefix}Weapon_Rifle_A`

const antiPatterns = [
  ['Asking “how do I use Blender?”', 'Skills assume production context. Ask for an asset with a budget and target.'],
  ['Skipping blender-director on multi-step work', 'Without a brief, budgets and export targets get decided too late.'],
  ['Attaching a reference without asking for analysis', 'Ask the agent to analyze and match it, or it treats the image as loose inspiration.'],
  ['Mixing cyberpunk, steampunk and solarpunk by accident', 'Mashups need an intentional brief, or the style reads as noise.'],
  ['Greebles before silhouette', 'Lock the silhouette and panel breaks first; detail comes last.'],
  ['Keyframing emission on shared materials', 'It blows out to white in export. Use a separate emissive material.'],
  ['Manual UI steps while MCP is connected', 'The agent should execute, not narrate.'],
  ['Exporting without validation', 'Run asset-optimization and qa-review before every export.'],
]

export default function ConventionsPage() {
  return (
    <DocPage href="/docs/conventions" file="conventions/page.tsx">
      <h2 id="naming">Naming</h2>
      <p>Every skill writes names with these prefixes, so files open cleanly in Unity, Unreal and Godot.</p>
      <table>
        <thead>
          <tr>
            <th>Asset type</th>
            <th>Prefix</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          {namingRef.map((row) => (
            <tr key={row.type}>
              <td>{row.type}</td>
              <td>
                <code>{row.prefix}</code>
              </td>
              <td className="font-mono text-xs text-muted-foreground">{example(row.prefix)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="validation">Validation</h2>
      <p>Before export, the QA skills check each asset against the same list:</p>
      <ul>
        <li>Transforms applied, scale 1.0, real-world dimensions</li>
        <li>Pivot placed for the engine and use case</li>
        <li>Triangle count inside the brief&apos;s budget</li>
        <li>Consistent texel density and no overlapping UVs where unique</li>
        <li>Prefixes on every object, material, collection and collider</li>
        <li>Viewport screenshot reviewed before a ship verdict</li>
      </ul>
      <Callout type="tip" title="Budgets are defaults">
        Triangle and texture budgets in the skills are sensible starting points, not engine measurements. Override them in
        your prompt.
      </Callout>

      <h2 id="anti-patterns">Anti-patterns</h2>
      <table>
        <thead>
          <tr>
            <th>Avoid</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          {antiPatterns.map(([a, b]) => (
            <tr key={a}>
              <td className="text-foreground">{a}</td>
              <td className="text-muted-foreground">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DocPage>
  )
}
