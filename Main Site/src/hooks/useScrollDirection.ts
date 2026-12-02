import { useEffect, useState } from 'react'

interface ScrollState {
  direction: 'up' | 'down'
  /** True once the page has scrolled past `threshold` px */
  scrolled: boolean
}

export function useScrollDirection(threshold = 40): ScrollState {
  const [state, setState] = useState<ScrollState>({ direction: 'up', scrolled: false })

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      const y = window.scrollY
      const delta = y - lastY
      setState((prev) => {
        const scrolled = y > threshold
        // Ignore tiny jitters so the nav doesn't flicker
        const direction = Math.abs(delta) < 6 ? prev.direction : delta > 0 ? 'down' : 'up'
        if (prev.scrolled === scrolled && prev.direction === direction) return prev
        return { scrolled, direction: y <= threshold ? 'up' : direction }
      })
      lastY = y
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return state
}
