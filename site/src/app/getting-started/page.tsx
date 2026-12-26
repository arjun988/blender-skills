import type { Metadata } from 'next'
import { Redirect } from '@/components/redirect'

export const metadata: Metadata = {
  title: 'Getting started',
  robots: { index: false },
  alternates: { canonical: '/docs/installation/' },
}

export default function GettingStartedRedirect() {
  return <Redirect to="/docs/installation" />
}
