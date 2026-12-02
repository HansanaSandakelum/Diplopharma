import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Lift and deepen the shadow on hover (use on clickable cards) */
  interactive?: boolean
}

export const cardClasses = 'rounded-[var(--radius-card)] border border-line bg-surface shadow-card'

export const interactiveCardClasses =
  'transition-[transform,box-shadow,border-color] duration-300 ease-out-quint hover:-translate-y-1 hover:shadow-card-hover hover:border-brand-200'

export function Card({ children, interactive, className, ...rest }: CardProps) {
  return (
    <div className={cn(cardClasses, interactive && interactiveCardClasses, className)} {...rest}>
      {children}
    </div>
  )
}
