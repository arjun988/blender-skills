'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export function Redirect({ to }: { to: string }) {
  const router = useRouter()
  useEffect(() => {
    router.replace(to)
  }, [router, to])
  return (
    <div className="container-page py-40 text-center text-sm text-muted-foreground">
      This page moved to{' '}
      <Link href={to} className="text-foreground underline underline-offset-4">
        {to}
      </Link>
      .
    </div>
  )
}
