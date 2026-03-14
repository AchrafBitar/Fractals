interface FractalRenderOptions {
  width: number
  height: number
  depthLevel: number
  nodeCount: number
  time: number
}

export function renderFractalBackground(
  ctx: CanvasRenderingContext2D,
  options: FractalRenderOptions
) {
  const { width, height, depthLevel, time } = options

  // Clear with deep blue gradient
  const gradient = ctx.createRadialGradient(
    width / 2, height / 2, 0,
    width / 2, height / 2, Math.max(width, height) * 0.7
  )
  gradient.addColorStop(0, '#0f1729')
  gradient.addColorStop(0.5, '#0c1220')
  gradient.addColorStop(1, '#0a0f1e')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  // Draw ambient fractal branches
  const maxBranches = Math.min(3 + depthLevel, 8)
  const maxRecursion = Math.min(2 + Math.floor(depthLevel / 2), 6)

  for (let b = 0; b < maxBranches; b++) {
    const angle = (b / maxBranches) * Math.PI * 2 + time * 0.0003
    const startX = width / 2 + Math.cos(angle) * 20
    const startY = height / 2 + Math.sin(angle) * 20

    drawBranch(ctx, startX, startY, 60 + depthLevel * 8, angle, maxRecursion, time, depthLevel)
  }

  // Ambient particles
  drawParticles(ctx, width, height, time, depthLevel)
}

function drawBranch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  length: number,
  angle: number,
  depth: number,
  time: number,
  depthLevel: number
) {
  if (depth <= 0 || length < 3) return

  const endX = x + Math.cos(angle) * length
  const endY = y + Math.sin(angle) * length

  const alpha = 0.08 + (depth / 6) * 0.12
  const hue = 40 + depthLevel * 5 // Gold to amber range

  ctx.beginPath()
  ctx.moveTo(x, y)

  // Slight curve using quadratic bezier
  const cpX = (x + endX) / 2 + Math.sin(time * 0.001 + depth) * 5
  const cpY = (y + endY) / 2 + Math.cos(time * 0.001 + depth) * 5
  ctx.quadraticCurveTo(cpX, cpY, endX, endY)

  ctx.strokeStyle = `hsla(${hue}, 60%, 55%, ${alpha})`
  ctx.lineWidth = depth * 0.5
  ctx.stroke()

  // Branch splits
  const spread = 0.4 + Math.sin(time * 0.0005) * 0.1
  const shrink = 0.65

  drawBranch(ctx, endX, endY, length * shrink, angle + spread, depth - 1, time, depthLevel)
  drawBranch(ctx, endX, endY, length * shrink, angle - spread, depth - 1, time, depthLevel)

  if (depth > 3) {
    drawBranch(ctx, endX, endY, length * shrink * 0.8, angle, depth - 2, time, depthLevel)
  }
}

function drawParticles(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  depthLevel: number
) {
  const particleCount = 20 + depthLevel * 5
  const seed = 42

  for (let i = 0; i < particleCount; i++) {
    const pseudoRand = Math.sin(seed + i * 12.9898) * 43758.5453
    const baseX = (pseudoRand % 1) * width
    const baseY = (Math.sin(seed + i * 78.233) * 43758.5453 % 1) * height

    const x = baseX + Math.sin(time * 0.0005 + i * 0.7) * 30
    const y = baseY + Math.cos(time * 0.0004 + i * 0.5) * 20

    const alpha = 0.1 + Math.sin(time * 0.001 + i) * 0.05
    const radius = 1 + Math.sin(time * 0.002 + i * 2) * 0.5

    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(201, 168, 76, ${alpha})`
    ctx.fill()
  }
}
