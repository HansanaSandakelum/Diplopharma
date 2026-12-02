import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

interface MegaWordProps {
  text: string
  className?: string
  delay?: number
  /** Animate on mount rather than on scroll into view */
  immediate?: boolean
}

/** Giant display word that rises in letter by letter. */
export function MegaWord({ text, className, delay = 0, immediate }: MegaWordProps) {
  const trigger = immediate
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once: true, amount: 0.5 } }

  return (
    <motion.span
      aria-label={text}
      role="img"
      className={cn('inline-flex overflow-hidden pb-[0.06em] font-display font-medium', className)}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.045, delayChildren: delay } },
      }}
    >
      {Array.from(text).map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block whitespace-pre"
          variants={{
            hidden: { y: '105%', opacity: 0 },
            visible: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } },
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}
