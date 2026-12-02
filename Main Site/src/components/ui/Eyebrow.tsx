import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface EyebrowProps {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

/** Small label that introduces each section. */
export function Eyebrow({ children, tone = 'light', className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-2 text-eyebrow font-medium tracking-wide',
        tone === 'dark' ? 'text-brand-200' : 'text-muted',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-aqua-500" />
      {children}
    </p>
  )
}
