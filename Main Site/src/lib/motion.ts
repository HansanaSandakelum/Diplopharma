import type { Transition, Variants } from 'motion/react'

/** ease-out-quint — entrances */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const
/** ease-in-out — state changes */
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

export const entrance: Transition = { duration: 0.7, ease: EASE_OUT }
export const stateChange: Transition = { duration: 0.3, ease: EASE_IN_OUT }

export const VIEWPORT_ONCE = { once: true, amount: 0.3 } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: entrance },
}

export const staggerParent = (stagger = 0.07, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
})
