'use client'

import dynamic from 'next/dynamic'

const HeroScene = dynamic(() => import('./hero-scene'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0a0a0a]" />,
})

export function HeroCanvas() {
  return <HeroScene />
}
