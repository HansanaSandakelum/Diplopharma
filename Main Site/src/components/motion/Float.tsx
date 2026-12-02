import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface FloatProps {
  children: ReactNode
  className?: string
  /** Vertical travel in px */
  distance?: number
  duration?: number
  delay?: number
  rotate?: number
}

/** A slow, endless hover for glass objects. Static when reduced motion is on. */
export function Float({
  children,
  className,
  distance = 8,
  duration = 7,
  delay = 0,
  rotate = 2,
}: FloatProps) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -distance, 0, distance * 0.5, 0],
        rotate: [0, rotate, 0, -rotate * 0.5, 0],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}
