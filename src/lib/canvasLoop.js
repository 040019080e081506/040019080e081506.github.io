// Animate only visible canvases. Keep one still frame for reduced motion.
export function canvasLoop(element, draw) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false
  let frame = 0
  let last = 0
  let elapsed = 0

  function tick(now) {
    if (!last || now - last >= 1000 / 30 - 1) {
      if (last) elapsed += Math.min(now - last, 80) / 1000
      last = now
      draw(elapsed)
    }
    frame = requestAnimationFrame(tick)
  }

  function refresh() {
    cancelAnimationFrame(frame)
    last = 0
    if (!visible || document.hidden) return
    if (motion.matches) draw(0)
    else frame = requestAnimationFrame(tick)
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  })
  observer.observe(element)
  const resize = new ResizeObserver(refresh)
  resize.observe(element)
  document.addEventListener('visibilitychange', refresh)
  motion.addEventListener('change', refresh)
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    resize.disconnect()
    document.removeEventListener('visibilitychange', refresh)
    motion.removeEventListener('change', refresh)
  }
}
