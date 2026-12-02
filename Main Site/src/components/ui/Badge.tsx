import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface BadgeProps {
  children: ReactNode
  tone?: 'brand' | 'neutral' | 'dark'
  className?: string
}

const tones = {
  brand: 'bg-brand-100 text-brand-800',
  neutral: 'bg-white text-ink-soft border border-line',
  dark: 'bg-white/10 text-brand-100',
}

export function Badge({ children, tone = 'brand', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
