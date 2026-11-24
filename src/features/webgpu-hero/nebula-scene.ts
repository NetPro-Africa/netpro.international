export type NebulaScene = {
  init(): Promise<void>
  setProgress(p: number): void
  setPointer(x: number, y: number): void
  resize(width: number, height: number): void
  start(): void
  stop(): void
  dispose(): void
}

type Options = {
  canvas: HTMLCanvasElement
  count?: number
}

type Particle = {
  x: number
  y: number
  z: number
  seed: number
  size: number
}

const COLORS = [
  [91, 140, 255],
  [166, 107, 255],
  [51, 225, 214],
] as const

/**
 * Lightweight canvas nebula. This keeps the animated hero without shipping the
 * large Three/WebGPU renderer to every visitor.
 */
export function createNebulaScene({ canvas, count = 1400 }: Options): NebulaScene {
  const ctx = canvas.getContext('2d', { alpha: true })
  const particles: Particle[] = []
  const pointer = { x: 0, y: 0 }
  const pointerTarget = { x: 0, y: 0 }

  let width = 1
  let height = 1
  let dpr = 1
  let progress = 0
  let running = false
  let frame = 0

  const particleCount = Math.min(count, 2200)

  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2
    const radius = Math.pow(Math.random(), 0.68)
    const vertical = (Math.random() - 0.5) * 0.74
    particles.push({
      x: Math.cos(theta) * radius,
      y: Math.sin(theta) * radius * 0.56 + vertical * 0.22,
      z: (Math.random() - 0.5) * 0.8,
      seed: Math.random(),
      size: 0.7 + Math.random() * 1.8,
    })
  }

  const draw = (time: number) => {
    if (!ctx) return

    pointer.x += (pointerTarget.x - pointer.x) * 0.05
    pointer.y += (pointerTarget.y - pointer.y) * 0.05

    ctx.clearRect(0, 0, width, height)
    ctx.globalCompositeOperation = 'lighter'

    const minSide = Math.min(width, height)
    const centerX = width * 0.62 + pointer.x * minSide * 0.06
    const centerY = height * 0.43 + pointer.y * minSide * 0.035
    const scale = minSide * 0.48
    const driftTime = time * 0.00012
    const fade = Math.max(0, 1 - progress * 0.9)

    for (const particle of particles) {
      const wave =
        Math.sin(particle.y * 5 + driftTime * 4 + particle.seed * 8) * 0.035 +
        Math.cos(particle.x * 4 + driftTime * 3) * 0.025
      const disperse = progress * (0.3 + particle.seed * 0.9)
      const x =
        centerX +
        (particle.x + particle.x * disperse + wave + pointer.x * 0.035) * scale
      const y =
        centerY +
        (particle.y + particle.y * disperse + wave * 0.7 - pointer.y * 0.025) * scale
      const depth = 1 + particle.z * 0.22
      const alpha = (0.16 + particle.seed * 0.38) * fade
      const size = particle.size * depth * dpr
      const color = COLORS[Math.floor(particle.seed * COLORS.length) % COLORS.length]

      ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.globalCompositeOperation = 'source-over'

    if (running) frame = requestAnimationFrame(draw)
  }

  return {
    async init() {
      if (!ctx) throw new Error('Canvas 2D renderer is unavailable')
    },
    setProgress(p: number) {
      progress = Math.min(Math.max(p, 0), 1)
    },
    setPointer(x: number, y: number) {
      pointerTarget.x = x
      pointerTarget.y = y
    },
    resize(nextWidth: number, nextHeight: number) {
      width = nextWidth
      height = nextHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    },
    start() {
      if (running) return
      running = true
      frame = requestAnimationFrame(draw)
    },
    stop() {
      running = false
      cancelAnimationFrame(frame)
    },
    dispose() {
      this.stop()
      particles.length = 0
    },
  }
}
