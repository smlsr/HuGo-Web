import { useEffect, useRef } from 'react'

interface MatrixRainProps {
  opacity?: number
  density?: number
  interactive?: boolean
  className?: string
}

const GLYPHS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF::/\\[]<>'

interface Column {
  y: number
  speed: number
  charIdx: number
  bright: boolean
}

/**
 * Sculptural monochrome-emerald Matrix Digital Rain canvas.
 * Designed to frame architectural slits and code monoliths cleanly without visual clutter.
 */
export function MatrixRain({
  opacity = 0.5,
  density = 1,
  interactive = true,
  className = '',
}: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let w = 0
    let h = 0
    const fontSize = 13
    const colGap = Math.max(13, Math.round(16 / density))
    let cols: Column[] = []
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const parent = canvas.parentElement
      const rect = parent ? parent.getBoundingClientRect() : { width: 400, height: 600 }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(120, rect.width)
      h = Math.max(180, rect.height)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.ceil(w / colGap)
      cols = Array.from({ length: count }, () => ({
        y: Math.random() * -(h / fontSize),
        speed: 0.32 + Math.random() * 0.72,
        charIdx: Math.floor(Math.random() * GLYPHS.length),
        bright: Math.random() > 0.72,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      if (!interactive) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    if (interactive) {
      window.addEventListener('mousemove', onMove, { passive: true })
      window.addEventListener('mouseleave', onLeave)
    }

    let last = 0
    const draw = (now: number) => {
      if (!reducedMotion) rafId = requestAnimationFrame(draw)
      if (now - last < 44 && !reducedMotion) return
      last = now

      ctx.fillStyle = 'rgba(5, 5, 7, 0.17)'
      ctx.fillRect(0, 0, w, h)
      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`

      for (let i = 0; i < cols.length; i++) {
        const col = cols[i]
        const x = i * colGap + 3
        const yPx = col.y * fontSize
        const dist = interactive ? Math.hypot(x - mouse.x, yPx - mouse.y) : 999
        const wake = dist < 115

        const ch = GLYPHS[(col.charIdx + Math.floor(col.y * 2)) % GLYPHS.length]

        if (wake) {
          ctx.fillStyle = '#F4F4EF'
        } else if (col.bright) {
          ctx.fillStyle = '#00DFC4'
        } else {
          ctx.fillStyle = '#00C85E'
        }

        if (yPx > -fontSize && yPx < h + fontSize) {
          ctx.fillText(ch, x, yPx)
        }

        if (yPx - fontSize > 0 && yPx - fontSize < h) {
          const prev = GLYPHS[(col.charIdx + Math.floor(col.y * 2) + 5) % GLYPHS.length]
          ctx.fillStyle = 'rgba(0, 200, 94, 0.42)'
          ctx.fillText(prev, x, yPx - fontSize)
        }

        col.y += wake ? col.speed * 1.4 : col.speed
        if (yPx > h + 90 && Math.random() > 0.96) {
          col.y = -Math.random() * 16
          col.speed = 0.32 + Math.random() * 0.72
          col.charIdx = Math.floor(Math.random() * GLYPHS.length)
        }
      }
    }

    // Pre-warm columns
    for (let i = 0; i < 24; i++) {
      for (const col of cols) col.y += col.speed * 2
      draw(i * 50)
    }

    if (!reducedMotion) rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [density, interactive])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none block select-none ${className}`}
    />
  )
}
