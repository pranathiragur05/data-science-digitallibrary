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
 * The dots leave short trails and lean with the pointer, so the field reads as depth.
 */
export function DotField() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const DEPTH = 1600
    const FOV = 660

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let dots: Dot[] = []
    let frame = 0
    let rotate = 0
    let running = true
    let tiltX = 0
    let tiltY = 0
    let aimX = 0
    let aimY = 0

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
      const count = Math.max(160, Math.min(420, Math.round(area / 4600)))
      dots = Array.from({ length: count }, () => makeDot(true))
    }

    const draw = (step: boolean) => {
      if (step) {
        // Fade the last frame instead of clearing it, so fast dots leave a trail.
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = 'rgba(0, 0, 0, 0.38)'
        ctx.fillRect(0, 0, width, height)
        ctx.globalCompositeOperation = 'source-over'

        tiltX += (aimX - tiltX) * 0.05
        tiltY += (aimY - tiltY) * 0.05
      } else {
        ctx.clearRect(0, 0, width, height)
      }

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

        const scale = FOV / dot.z
        const near = Math.max(0, 1 - dot.z / DEPTH)
        // Nearer dots lean further with the pointer, which gives the parallax depth.
        const sx = cx + (dot.x + sway) * scale + tiltX * 78 * near
        const sy = cy + dot.y * scale + tiltY * 52 * near
        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue

        const radius = Math.max(0.7, dot.size * scale)
        const alpha = Math.min(0.96, 0.2 + near * 0.8)

        // Soft halo, so the dot reads as a solid ball with depth
        if (radius > 1.4) {
          const halo = radius * (2.2 + near * 1.6)
          const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, halo)
          glow.addColorStop(0, dot.gold ? 'rgba(240, 217, 166, 0.5)' : 'rgba(190, 214, 228, 0.4)')
          glow.addColorStop(1, dot.gold ? 'rgba(217, 180, 108, 0)' : 'rgba(143, 176, 196, 0)')
          ctx.globalAlpha = alpha * 0.6
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(sx, sy, halo, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha = 1
        }

        const shade = ctx.createRadialGradient(
          sx - radius * 0.35,
          sy - radius * 0.4,
          radius * 0.1,
          sx,
          sy,
          radius,
        )
        if (dot.gold) {
          shade.addColorStop(0, `rgba(255, 243, 214, ${alpha.toFixed(3)})`)
          shade.addColorStop(1, `rgba(191, 150, 84, ${(alpha * 0.95).toFixed(3)})`)
        } else {
          shade.addColorStop(0, `rgba(232, 245, 252, ${alpha.toFixed(3)})`)
          shade.addColorStop(1, `rgba(126, 164, 184, ${(alpha * 0.95).toFixed(3)})`)
        }

        ctx.fillStyle = shade
        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (step) rotate += 0.0022
    }

    const loop = () => {
      if (!running) return
      draw(true)
      frame = window.requestAnimationFrame(loop)
    }

    const onPointer = (e: PointerEvent) => {
      aimX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1))
      aimY = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1))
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
    window.addEventListener('pointermove', onPointer)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="dot-field" aria-hidden="true">
      <span className="dot-glow dot-glow-a" />
      <span className="dot-glow dot-glow-b" />
      <canvas ref={ref} />
    </div>
  )
}
