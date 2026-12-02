import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { formatNumber } from '@/lib/formatters'
import { EASE_OUT } from '@/lib/motion'

interface CountUpProps {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/** Counts from 0 to `value` once in view. Screen readers get the final value only. */
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1.6,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const final = `${prefix}${formatNumber(value)}${suffix}`

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.textContent = final
      return
    }
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        el.textContent = `${prefix}${formatNumber(Math.round(latest))}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduced, value, prefix, suffix, duration, final])

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {`${prefix}0${suffix}`}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  )
}
