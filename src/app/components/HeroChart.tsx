import { useEffect, useRef } from 'react'

// Three smooth series drifting slowly behind the hero. The stretch nearest the
// pointer lights up, so the first thing on the page responds to the cursor
// without turning into a toy. One static frame when motion is reduced.

type Series = { stroke: string; glow: string; width: number; speed: number; phase: number; amplitude: number; baseline: number }

const series: Series[] = [
  { stroke: 'rgba(47,59,255,0.55)', glow: 'rgba(47,59,255,0.9)', width: 1.8, speed: 0.00016, phase: 0, amplitude: 0.15, baseline: 0.6 },
  { stroke: 'rgba(255,106,61,0.42)', glow: 'rgba(255,106,61,0.85)', width: 1.5, speed: 0.00011, phase: 1.9, amplitude: 0.11, baseline: 0.71 },
  { stroke: 'rgba(20,19,17,0.16)', glow: 'rgba(20,19,17,0.5)', width: 1.2, speed: 0.00007, phase: 3.4, amplitude: 0.085, baseline: 0.82 },
]

const HIGHLIGHT_RADIUS = 150

export function HeroChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999, active: false }
    let width = 0
    let height = 0
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const yAt = (s: Series, x: number, time: number) => {
      const t = x / Math.max(width, 1)
      const wave = Math.sin(t * 3.1 + time * s.speed + s.phase) * 0.72 + Math.sin(t * 6.4 - time * s.speed * 1.6 + s.phase * 1.3) * 0.28
      return height * s.baseline + wave * height * s.amplitude
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      // Faint measuring grid.
      ctx.strokeStyle = 'rgba(20,19,17,0.045)'
      ctx.lineWidth = 1
      for (let i = 1; i < 6; i++) {
        const x = Math.round((width / 6) * i) + 0.5
        ctx.beginPath()
        ctx.moveTo(x, height * 0.12)
        ctx.lineTo(x, height * 0.94)
        ctx.stroke()
      }
      for (let i = 1; i < 4; i++) {
        const y = Math.round(height * (0.2 + (0.62 / 4) * i)) + 0.5
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      const step = Math.max(2, Math.round(width / 320))

      for (const s of series) {
        ctx.beginPath()
        for (let x = 0; x <= width; x += step) {
          const y = yAt(s, x, time)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = s.stroke
        ctx.lineWidth = s.width
        ctx.lineJoin = 'round'
        ctx.stroke()

        if (!pointer.active) continue

        // Bright arc under the cursor, with a soft glow.
        const near = Math.abs(pointer.x) < width
        if (!near) continue
        const from = Math.max(0, pointer.x - HIGHLIGHT_RADIUS)
        const to = Math.min(width, pointer.x + HIGHLIGHT_RADIUS)
        if (to <= from) continue
        ctx.beginPath()
        for (let x = from; x <= to; x += step) {
          const y = yAt(s, x, time)
          if (x === from) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = s.glow
        ctx.lineWidth = s.width + 0.9
        ctx.shadowColor = s.glow
        ctx.shadowBlur = 12
        ctx.stroke()
        ctx.shadowBlur = 0
      }
    }

    const loop = (time: number) => {
      draw(time)
      raf = window.requestAnimationFrame(loop)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = pointer.x >= 0 && pointer.x <= rect.width
      if (reduced) draw(0)
    }
    const onPointerLeave = () => {
      pointer.active = false
      if (reduced) draw(0)
    }
    const onResize = () => {
      resize()
      draw(0)
    }

    resize()
    if (reduced) draw(0)
    else raf = window.requestAnimationFrame(loop)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', onResize)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full [mask-image:linear-gradient(to_bottom,transparent_2%,#000_38%,#000_78%,transparent_99%)]" />
}
