import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { Callout, CodeBlock } from '@/components/docs/mdx'

export const metadata: Metadata = { title: 'Quickstart' }

const examples = [
  ['Reference match', 'Match this reference photo — industrial spaceship. Analyze it first, then build in Blender.'],
  ['Liminal space', 'Build a liminal Backrooms lobby — fluorescent hum, stained carpet, endless doors.'],
  ['Cyberpunk prop', 'Cyberpunk street vendor stall, neon-retrofuturism, Unreal export with UCX collision.'],
  ['Soulslike interior', 'Soulslike chapel interior, dark fantasy, fog gate landmark.'],
  ['HD-2D scene', 'HD-2D forest clearing with pixel party characters and theatrical depth of field.'],
  ['Vehicle', 'Model a game-ready sedan for Unreal with LODs and UCX collision.'],
  ['Procedural', 'Scatter rocks on this cliff using geometry nodes, then bake for export.'],
  ['Audit', 'Query the open scene over MCP without changing anything and list what breaks SM_/MAT_/COL_ conventions.'],
]

export default function QuickstartPage() {
  return (
    <DocPage href="/docs/quickstart" file="quickstart/page.tsx">
      <Callout type="note" title="Before you start">
        Install the pack and connect Blender MCP. Open Blender, start the BlenderMCP bridge, and save your file.
      </Callout>

      <h2 id="first-prompt">First prompt</h2>
      <p>Start complex work by naming the director, and give it a budget, a style, and an export target.</p>
      <CodeBlock
        title="Prompt"
        lang="text"
        code="Use blender-director. Create a game-ready sci-fi crate for Unity — 1,500 tris, realistic PBR, export to FBX. Write the production brief before touching Blender."
      />

      <h2 id="what-happens">What happens</h2>
      <table>
        <thead>
          <tr>
            <th>Step</th>
            <th>Skill</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Brief', 'blender-director', 'Tier, 1,500-tri budget, texture size, FBX target, skills to use'],
            ['Model', 'hard-surface', 'Blockout, bevels and panel lines inside the budget'],
            ['Style', 'realistic-style', 'Real-world scale and PBR rules'],
            ['Surface', 'uv-workflow · materials', 'Unwrapped at consistent texel density, MAT_ materials'],
            ['Check', 'asset-optimization · qa-review', 'Naming, transforms, polycount and a ship verdict'],
            ['Deliver', 'unity-export', 'FBX with correct axis, scale and pivot'],
          ].map(([a, b, c]) => (
            <tr key={a}>
              <td className="font-medium text-foreground">{a}</td>
              <td>
                <code>{b}</code>
              </td>
              <td className="text-muted-foreground">{c}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Callout type="tip" title="Review the brief">
        Ask the agent to stop after the brief so you can adjust the budget or style before it builds.
      </Callout>

      <h2 id="reference-images">Reference images</h2>
      <p>
        Attach a photo or concept art and the director switches to reference matching: it writes an analysis of the image,
        matches the camera, builds in levels of detail, and compares viewport screenshots against the reference until
        they line up.
      </p>

      <h2 id="example-prompts">Example prompts</h2>
      <div className="not-prose divide-y divide-border overflow-hidden rounded-xl border border-border">
        {examples.map(([label, prompt]) => (
          <div key={label} className="grid gap-1 px-4 py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground sm:pt-0.5">{label}</span>
            <span className="text-sm text-foreground/85">{prompt}</span>
          </div>
        ))}
      </div>
    </DocPage>
  )
}
