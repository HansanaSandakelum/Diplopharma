import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface DotFieldProps {
  className?: string
  /** `field`: drifting dots across the area. `ring`: a slowly turning circular particle disc. */
  shape?: 'field' | 'ring'
  /** Approximate dots per 10,000 px² */
  density?: number
  /** RGB triplet, e.g. "159 206 241" */
  rgb?: string
}

interface Dot {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
  /** ring: angle and radius around the center */
  angle: number
  radius: number
}

/**
 * Lightweight canvas particle field for the dark bands. Pauses when off-screen
 * and renders a single static frame when reduced motion is requested.
 */
export function DotField({
  className,
  shape = 'field',
  density = 1.1,
  rgb = '159 206 241',
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let dots: Dot[] = []
    let frame = 0
    let visible = true
    const [r, g, b] = rgb.split(' ')
    const color = (alpha: number) => `rgba(${r}, ${g}, ${b}, ${alpha})`

    const seed = () => {
      const area = width * height
      const count = Math.min(
        900,
        Math.round((area / 10000) * density * (shape === 'ring' ? 1.8 : 1)),
      )
      const maxR = Math.min(width, height) * 0.48
      dots = Array.from({ length: count }, () => {
        // Bias ring dots toward the outer band so the center stays readable
        const radius = shape === 'ring' ? maxR * (0.35 + Math.pow(Math.random(), 0.6) * 0.65) : 0
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12 - 0.04,
          r: Math.random() * 1.1 + 0.4,
          a: Math.random() * 0.5 + 0.12,
          angle: Math.random() * Math.PI * 2,
          radius,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      draw(false)
    }

    const draw = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const cx = width / 2
      const cy = height / 2
      for (const d of dots) {
        if (shape === 'ring') {
          if (advance) d.angle += 0.0009 * (180 / Math.max(d.radius, 60))
          d.x = cx + Math.cos(d.angle) * d.radius
          d.y = cy + Math.sin(d.angle) * d.radius * 0.92
        } else if (advance) {
          d.x += d.vx
          d.y += d.vy
          if (d.x < -2) d.x = width + 2
          if (d.x > width + 2) d.x = -2
          if (d.y < -2) d.y = height + 2
          if (d.y > height + 2) d.y = -2
        }
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = color(d.a)
        ctx.fill()
      }
    }

    const loop = () => {
      if (visible) draw(true)
      frame = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)
    resize()
    if (!reduced) frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduced, shape, density, rgb])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    />
  )
}
