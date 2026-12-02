import { motion } from 'motion/react'
import type { ComponentProps } from 'react'
import { EASE_IN_OUT } from '@/lib/motion'

type PathProps = Omit<
  ComponentProps<typeof motion.path>,
  'd' | 'initial' | 'whileInView' | 'viewport' | 'transition' | 'animate'
>

interface DrawLineProps extends PathProps {
  d: string
  duration?: number
  delay?: number
}

/** An SVG path that draws itself (pathLength 0 → 1) the first time it is visible. */
export function DrawLine({ d, duration = 2.2, delay = 0, ...rest }: DrawLineProps) {
  return (
    <motion.path
      d={d}
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        pathLength: { duration, ease: EASE_IN_OUT, delay },
        opacity: { duration: 0.3, delay },
      }}
      {...rest}
    />
  )
}
