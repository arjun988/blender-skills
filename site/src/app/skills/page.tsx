import type { Metadata } from 'next'
import { Redirect } from '@/components/redirect'

export const metadata: Metadata = {
  title: 'Skills',
  robots: { index: false },
  alternates: { canonical: '/docs/skills/' },
}

export default function SkillsRedirect() {
  return <Redirect to="/docs/skills" />
}
