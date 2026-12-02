import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface GlobeProps {
  /** [lat, lon] pairs that glow on the surface */
  locations: [number, number][]
  className?: string
}

type Vec = [number, number, number]

const toVec = (lat: number, lon: number): Vec => {
  const phi = (lat * Math.PI) / 180
  const lambda = (lon * Math.PI) / 180
  return [Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)]
}

/** Spherical interpolation between two unit vectors */
const slerp = (a: Vec, b: Vec, t: number): Vec => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const omega = Math.acos(dot)
  if (omega < 1e-5) return a
  const s = Math.sin(omega)
  const k1 = Math.sin((1 - t) * omega) / s
  const k2 = Math.sin(t * omega) / s
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
}

/**
 * Dotted wireframe globe drawn on canvas with an orthographic projection.
 * Rotates slowly; pauses off-screen; static under reduced motion.
 */
export function Globe({ locations, className }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    // Fibonacci sphere for an even dot distribution
    const N = 1100
    const dots: Vec[] = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const theta = Math.PI * (3 - Math.sqrt(5)) * i
      return [Math.cos(theta) * radius, y, Math.sin(theta) * radius]
    })
    const points = locations.map(([lat, lon]) => toVec(lat, lon))
    const arcs: [Vec, Vec][] = points.slice(1).map((p, i) => [points[i % 3], p])

    let size = 0
    let frame = 0
    let visible = true
    let rotation = -0.4
    const tilt = 0.32

    const project = ([x, y, z]: Vec, lift = 1) => {
      // rotate around Y, then tilt around X
      const cosR = Math.cos(rotation)
      const sinR = Math.sin(rotation)
      const x1 = x * cosR - z * sinR
      const z1 = x * sinR + z * cosR
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)
      const y2 = y * cosT - z1 * sinT
      const z2 = y * sinT + z1 * cosT
      const R = size * 0.46 * lift
      return { x: size / 2 + x1 * R, y: size / 2 - y2 * R, z: z2 }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = rect.width
      canvas.width = Math.round(size * dpr)
      canvas.height = Math.round(size * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, size, size)
      const c = size / 2
      const R = size * 0.46

      // soft inner glow
      const glow = ctx.createRadialGradient(c - R * 0.3, c - R * 0.35, R * 0.1, c, c, R)
      glow.addColorStop(0, 'rgba(228, 241, 251, 0.9)')
      glow.addColorStop(1, 'rgba(200, 227, 247, 0.15)')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(c, c, R, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(109, 180, 232, 0.35)'
      ctx.lineWidth = 1
      ctx.stroke()

      for (const d of dots) {
        const p = project(d)
        if (p.z < -0.05) continue
        ctx.fillStyle = `rgba(43, 124, 193, ${0.12 + p.z * 0.45})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 0.6 + p.z * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }

      // arcs lifted above the surface
      ctx.lineWidth = 1.25
      for (const [a, b] of arcs) {
        ctx.beginPath()
        let drawing = false
        for (let i = 0; i <= 40; i++) {
          const t = i / 40
          const p = project(slerp(a, b, t), 1 + Math.sin(Math.PI * t) * 0.14)
          if (p.z < 0) {
            drawing = false
            continue
          }
          if (!drawing) ctx.moveTo(p.x, p.y)
          else ctx.lineTo(p.x, p.y)
          drawing = true
        }
        ctx.strokeStyle = 'rgba(60, 196, 218, 0.55)'
        ctx.stroke()
      }

      for (const point of points) {
        const p = project(point)
        if (p.z < 0) continue
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 14)
        halo.addColorStop(0, `rgba(60, 196, 218, ${0.55 * p.z + 0.2})`)
        halo.addColorStop(1, 'rgba(60, 196, 218, 0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(p.x, p.y, 14, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#1F507D'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = () => {
      if (visible) {
        rotation += 0.0016
        draw()
      }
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
  }, [locations, reduced])

  return (
    <canvas ref={canvasRef} aria-hidden="true" className={cn('aspect-square w-full', className)} />
  )
}
