import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={cn('h-7 w-7', className)} aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="hsl(var(--primary))" />
      <path
        d="M14 6.5 20.5 10.25v7.5L14 21.5l-6.5-3.75v-7.5L14 6.5Zm0 0v7.5m0 0 6.5-3.75M14 14l-6.5-3.75"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight text-foreground">Blender Skills</span>
    </span>
  )
}
