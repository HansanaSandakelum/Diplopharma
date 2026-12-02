import { motion } from 'motion/react'
import { DrawLine } from '@/components/motion/DrawLine'
import { cn } from '@/lib/cn'

// One heartbeat complex (P wave, QRS spike, T wave) every 400 units.
function beat(x: number) {
  return [
    `L ${x} 100`,
    `L ${x + 18} 92`,
    `L ${x + 32} 100`,
    `L ${x + 52} 100`,
    `L ${x + 62} 112`,
    `L ${x + 76} 28`,
    `L ${x + 90} 168`,
    `L ${x + 102} 100`,
    `L ${x + 130} 100`,
    `L ${x + 152} 84`,
    `L ${x + 176} 100`,
  ].join(' ')
}

const PATH = `M 0 100 ${beat(140)} ${beat(560)} ${beat(980)} L 1400 100`

/** Animated heartbeat line: draws in once, then a soft pulse keeps travelling along it. */
export function EcgLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1400 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none h-40 w-full', className)}
    >
      <DrawLine
        d={PATH}
        stroke="var(--color-brand-400)"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        duration={2.6}
      />
      <motion.path
        d={PATH}
        fill="none"
        pathLength={1}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.9 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 2.4 }}
        stroke="var(--color-aqua-300)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        strokeDasharray="0.06 0.94"
        className="animate-ecg-travel motion-reduce:hidden"
        style={{ filter: 'drop-shadow(0 0 6px rgb(142 224 236 / 0.8))' }}
      />
    </svg>
  )
}
