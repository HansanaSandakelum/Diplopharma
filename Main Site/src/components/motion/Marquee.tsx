import { motion } from 'motion/react'
import { Fragment, type ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Seconds for one full loop */
  duration?: number
  /** How many times the items repeat inside each half, so short lists still fill wide screens */
  repeat?: number
}

/** Endless horizontal ticker. Content is duplicated; the copy is hidden from assistive tech. */
export function Marquee({ children, className, duration = 40, repeat = 1 }: MarqueeProps) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={cn('flex flex-wrap justify-center gap-4', className)}>{children}</div>
  }

  // Each half ends with its own trailing gap (pr-4), so shifting by exactly -50% lands
  // the second half where the first began: a seamless loop with no jump.
  const half = (hidden: boolean) => (
    <div className="flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {Array.from({ length: repeat }, (_, i) =>
        i === 0 ? (
          <Fragment key={i}>{children}</Fragment>
        ) : (
          // Repeats are visual filler only: keep screen readers on the first set
          <div key={i} className="contents" aria-hidden="true">
            {children}
          </div>
        ),
      )}
    </div>
  )

  return (
    <div
      className={cn(
        'overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]',
        className,
      )}
    >
      <motion.div
        className="flex w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration, ease: 'linear', repeat: Infinity }}
      >
        {half(false)}
        {half(true)}
      </motion.div>
    </div>
  )
}
