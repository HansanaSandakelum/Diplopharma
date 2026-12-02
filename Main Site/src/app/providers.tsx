import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { ToastProvider } from '@/components/ui/Toast'
import { LenisContext } from '@/hooks/useLenis'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/** Smooth scrolling — switched off entirely when the visitor prefers reduced motion. */
function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: -96 } })
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis must be created after mount
    setLenis(instance)
    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <ToastProvider>{children}</ToastProvider>
        </SmoothScroll>
      </MotionConfig>
    </HelmetProvider>
  )
}
