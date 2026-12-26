'use client'

import { useEffect, useState } from 'react'
import { GITHUB_REPO, REPO_SNAPSHOT, formatCount } from '@/lib/site-data'

type Stats = { stars: number; forks: number }

let request: Promise<Stats | null> | null = null

function loadStats() {
  request ??= fetch(`https://api.github.com/repos/${GITHUB_REPO}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d && typeof d.stargazers_count === 'number' ? { stars: d.stargazers_count, forks: d.forks_count } : null))
    .catch(() => null)
  return request
}

export function useRepoStats(): Stats {
  const [stats, setStats] = useState<Stats>({ stars: REPO_SNAPSHOT.stars, forks: REPO_SNAPSHOT.forks })

  useEffect(() => {
    let alive = true
    loadStats().then((s) => {
      if (alive && s) setStats(s)
    })
    return () => {
      alive = false
    }
  }, [])

  return stats
}

export function StarCount({ className }: { className?: string }) {
  const { stars } = useRepoStats()
  return <span className={className}>{formatCount(stars)}</span>
}

export function RepoStatValue({ kind }: { kind: 'stars' | 'forks' }) {
  const stats = useRepoStats()
  return <>{formatCount(stats[kind])}</>
}
