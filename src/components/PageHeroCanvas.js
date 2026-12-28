'use client'

import { useEffect, useRef } from 'react'
import { canvasLoop } from '@/lib/canvasLoop'
import { drawHero } from '@/lib/heroGeometry'

export default function PageHeroCanvas({ children, className = '', visual = 'wave' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let targetX = 0, targetY = 0, x = 0, y = 0
    function move(event) {
      if (event.pointerType === 'touch') return
      const box = host.getBoundingClientRect()
      targetX = (event.clientX - box.left) / box.width - 0.5
      targetY = (event.clientY - box.top) / box.height - 0.5
    }
    function leave() { targetX = targetY = 0 }

    const stop = canvasLoop(canvas, time => {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(w * ratio), height = Math.round(h * ratio)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, w, h)
      x += (targetX - x) * 0.09
      y += (targetY - y) * 0.09
      drawHero(ctx, visual, w, h, time, x, y)
    })
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => {
      stop()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
    }
  }, [visual])

  return (
    <div className={`hero-visual ${className}`}>
      <div className="relative z-10">{children}</div>
      <canvas ref={ref} aria-hidden="true" data-visual={visual} />
    </div>
  )
}
