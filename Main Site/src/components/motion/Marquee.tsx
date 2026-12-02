import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Seconds for one full loop */
  duration?: number
}

/** Endless horizontal ticker. Content is duplicated; the copy is hidden from assistive tech. */
export function Marquee({ children, className, duration = 40 }: MarqueeProps) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={cn('flex flex-wrap justify-center gap-4', className)}>{children}</div>
  }
  return (
    <div
      className={cn(
        'overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
    >
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        <div className="flex gap-4">{children}</div>
        <div className="flex gap-4" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
