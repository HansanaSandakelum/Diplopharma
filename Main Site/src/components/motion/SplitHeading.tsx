import { motion, type Variants } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

type Level = 'h1' | 'h2' | 'h3' | 'p'

interface SplitHeadingProps {
  /** Use "\n" to mark where lines break on wide screens. */
  text: string
  as?: Level
  className?: string
  delay?: number
  /** Animate on mount instead of when scrolled into view (hero headings). */
  immediate?: boolean
}

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p }

const line: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: EASE_OUT } },
}

/** Heading whose lines slide up from behind a clipping mask, one after another. */
export function SplitHeading({
  text,
  as = 'h2',
  className,
  delay = 0,
  immediate,
}: SplitHeadingProps) {
  const Tag = tags[as]
  const lines = text.split('\n')
  const trigger = immediate
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once: true, amount: 0.4 } }

  return (
    <Tag
      className={cn(as === 'h1' ? 'text-h1' : as === 'h2' ? 'text-h2' : 'text-h3', className)}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: delay } },
      }}
    >
      {lines.map((text, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span className="block" variants={line}>
            {text}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
