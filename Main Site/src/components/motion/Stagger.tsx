import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp, staggerParent } from '@/lib/motion'

interface StaggerProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'ul' | 'ol'
  stagger?: number
  delay?: number
  amount?: number
}

const parents = { div: motion.div, ul: motion.ul, ol: motion.ol }
const items = { div: motion.div, li: motion.li }

/** Reveals its <StaggerItem> children one after another when scrolled into view. */
export function Stagger({
  children,
  className,
  as = 'div',
  stagger = 0.07,
  delay = 0,
  amount = 0.2,
}: StaggerProps) {
  const Component = parents[as]
  return (
    <Component
      className={className}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </Component>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'li'
}

export function StaggerItem({ children, className, as = 'div' }: StaggerItemProps) {
  const Component = items[as]
  return (
    <Component className={className} variants={fadeUp}>
      {children}
    </Component>
  )
}
