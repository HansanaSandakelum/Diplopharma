import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Distance in px the element travels up while fading in */
  y?: number
  amount?: number
}

/** Fade + rise into place the first time the element scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 24, amount }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={amount ? { once: true, amount } : VIEWPORT_ONCE}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
