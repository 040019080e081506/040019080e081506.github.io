const { sin, cos, PI } = Math
const turn = 2 * PI
const blue = '#225de3'
const ink = '#153e79'

function trace(ctx, point, steps, color, opacity, width = 0.85) {
  ctx.beginPath()
  ctx.strokeStyle = color
  ctx.globalAlpha = opacity
  ctx.lineWidth = width
  for (let i = 0; i <= steps; i++) {
    const [x, y] = point(i / steps)
    ctx.lineTo(x, y)
  }
  ctx.stroke()
}

function marker(ctx, [x, y], r = 3) {
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(x, y, r, 0, turn)
  ctx.fillStyle = blue
  ctx.fill()
  ctx.lineWidth = 1.25
  ctx.strokeStyle = 'white'
  ctx.stroke()
}

// A family of closed (2,3) torus knots projected through a tilted plane.
function knot(ctx, t, x, y) {
  const tilt = 0.48 + y * 0.7 + 0.12 * sin(t * 0.31)
  for (let i = 0; i < 28; i++) {
    const phase = i * 0.046
    const point = u => {
      const a = turn * u
      const b = 3 * a + phase
      const r = 68 + 31 * cos(b)
      const theta = 2 * a + t * 0.12 + x * 0.75
      return [1.26 * r * cos(theta), r * sin(theta) * cos(tilt) - 31 * sin(b) * sin(tilt)]
    }
    trace(ctx, point, 220, i < 5 ? ink : blue, i % 9 === 0 ? 0.85 : 0.32)
    if (i === 27) marker(ctx, point(t * 0.025 + 0.12))
  }
}

function wave(ctx, t, x, y) {
  for (let i = 0; i < 35; i++) {
    const k = i / 34 - 0.5
    const point = u => {
      const phase = u * 8 + t * 0.35 + x
      const height = 49 * sin(phase + k * 2.6) + 15 * cos(phase * 1.7 - t * 0.5)
      return [(u - 0.5) * 410, height + k * (67 + 45 * y)]
    }
    trace(ctx, point, 134, i < 8 ? ink : blue, i % 11 === 0 ? 0.8 : 0.32)
    if (i === 22) marker(ctx, point(0.51 + 0.2 * sin(t * 0.4)))
  }
}

function grid(ctx, t, x, y) {
  const angle = PI / 4 + 0.13 * sin(t * 0.35) + x * 0.48
  for (let layer = -1; layer <= 1; layer++) {
    const project = (a, b) => {
      const ripple = sin(3 * a + t) * cos(2 * b - t * 0.6)
      return [88 * (a * cos(angle) - b * sin(angle)),
        38 * (a * sin(angle) + b * cos(angle)) + layer * (35 + 12 * y) + ripple * 9]
    }
    for (let i = -7; i <= 7; i++) {
      const settings = [28, layer === 0 ? ink : blue, Math.abs(i) === 7 ? 0.9 : 0.32]
      trace(ctx, u => project(i / 7, 2 * u - 1), ...settings)
      trace(ctx, u => project(2 * u - 1, i / 7), ...settings)
    }
    marker(ctx, project(sin(t * 0.45 + layer), layer * 4 / 7))
  }
}

function orbit(ctx, t, x, y) {
  for (let i = 0; i < 24; i++) {
    const a = i * PI / 24 + t * 0.09 + x
    const point = u => {
      const p = 96 * cos(turn * u)
      const q = (43 + 12 * cos(3 * a + t * 0.4) + y * 20) * sin(turn * u)
      return [1.2 * (p * cos(a) - q * sin(a)), p * sin(a) + q * cos(a)]
    }
    trace(ctx, point, 112, i % 5 ? blue : ink, i % 6 ? 0.28 : 0.7)
    if (i % 8 === 0) marker(ctx, point(t * 0.045 + i * 0.07))
  }
}

const scenes = { knot, wave, grid, orbit }

export function drawHero(ctx, visual, w, h, time, x, y) {
  ctx.save()
  ctx.translate(w / 2, h / 2)
  const scale = Math.min(w / 306, h / 228)
  ctx.scale(scale, scale)
  ctx.lineJoin = 'round'
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 145)
  glow.addColorStop(0, '#e5efff')
  glow.addColorStop(1, 'rgba(239,246,255,0)')
  ctx.fillStyle = glow
  ctx.fillRect(-145, -145, 290, 290)
  ctx.fillStyle = '#a9bfde'
  for (let a = -9; a <= 9; a++) {
    for (let b = -6; b <= 6; b++) ctx.fillRect(a * 16, b * 16, 1.15, 1.15)
  }
  scenes[visual](ctx, time, x, y)
  ctx.restore()
}
