import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { SkillExplorer } from '@/components/docs/skill-explorer'
import { skillCategories } from '@/lib/skills-data'

export const metadata: Metadata = { title: 'Skill catalog' }

export default function SkillCatalogPage() {
  return (
    <DocPage
      href="/docs/skills"
      file="skills/page.tsx"
      toc={skillCategories.map((c) => ({ id: `cat-${c.id}`, title: c.title }))}
      wide
    >
      <p>
        Every skill ships in both <code>.claude/skills/</code> and <code>.cursor/skills/</code>. Pack skills include
        deeper subtype documents in their own <code>references/</code> folder.
      </p>
      <SkillExplorer />
    </DocPage>
  )
}
