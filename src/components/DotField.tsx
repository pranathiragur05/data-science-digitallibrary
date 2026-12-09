import { useEffect, useRef } from 'react'

type Dot = {
  x: number
  y: number
  z: number
  size: number
  gold: boolean
}

/**
 * A slow field of dots drifting toward the viewer in perspective.
 * Pure canvas 2D, no dependencies, no layout impact.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const DEPTH = 1500
    const FOV = 640

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let dots: Dot[] = []
    let frame = 0
    let rotate = 0
    let running = true

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const makeDot = (startAnywhere: boolean): Dot => {
      const spread = Math.max(width, height) * 0.9
      return {
        x: (Math.random() - 0.5) * spread * 2.1,
        y: (Math.random() - 0.5) * spread * 1.7,
        z: startAnywhere ? 40 + Math.random() * (DEPTH - 40) : DEPTH,
        size: 1.5 + Math.random() * 2.4,
        gold: Math.random() < 0.55,
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cx = width / 2
      cy = height / 2
      const area = width * height
      const count = Math.max(120, Math.min(340, Math.round(area / 5200)))
      dots = Array.from({ length: count }, () => makeDot(true))
    }

    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const sway = Math.sin(rotate) * 46

      for (const dot of dots) {
        if (step) {
          dot.z -= 1.15
          if (dot.z < 30) {
            const fresh = makeDot(false)
            dot.x = fresh.x
            dot.y = fresh.y
            dot.z = fresh.z
            dot.size = fresh.size
            dot.gold = fresh.gold
          }
        }

        const rx = dot.x + sway
        const scale = FOV / dot.z
        const sx = cx + rx * scale
        const sy = cy + dot.y * scale
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue

        const near = 1 - dot.z / DEPTH
        const radius = Math.max(0.7, dot.size * scale)
        const alpha = Math.min(0.96, 0.3 + near * 0.7)

        // Soft halo, so the dot reads as a solid ball with depth
        if (radius > 1.4) {
          ctx.beginPath()
          ctx.arc(sx, sy, radius * 2.4, 0, Math.PI * 2)
          ctx.fillStyle = dot.gold
            ? `rgba(217, 180, 108, ${(alpha * 0.14).toFixed(3)})`
            : `rgba(143, 176, 196, ${(alpha * 0.12).toFixed(3)})`
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fillStyle = dot.gold
          ? `rgba(240, 217, 166, ${alpha.toFixed(3)})`
          : `rgba(190, 214, 228, ${(alpha * 0.92).toFixed(3)})`
        ctx.fill()
      }

      if (step) rotate += 0.0022
    }

    const loop = () => {
      if (!running) return
      draw(true)
      frame = window.requestAnimationFrame(loop)
    }

    resize()
    draw(false)

    if (!reduce.matches) frame = window.requestAnimationFrame(loop)

    const onResize = () => {
      resize()
      draw(false)
    }
    const onVisibility = () => {
      if (document.hidden) {
        running = false
        window.cancelAnimationFrame(frame)
      } else if (!reduce.matches) {
        running = true
        frame = window.requestAnimationFrame(loop)
      }
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="dot-field" aria-hidden="true" />
}
