import * as THREE from 'three/webgpu'
import {
  Fn,
  vec3,
  float,
  uniform,
  time,
  positionLocal,
  sin,
  cos,
  mix,
  attribute,
} from 'three/tsl'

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
  /** Particle count. Lower this for the WebGL fallback. */
  count?: number
}

/**
 * A GPU particle nebula. Positions and colors are computed in TSL so the
 * whole cloud animates on the GPU. A single `progress` uniform (driven by
 * scroll) disperses the cloud and fades it as the hero leaves the viewport.
 */
export function createNebulaScene({ canvas, count = 14000 }: Options): NebulaScene {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  const renderer = new THREE.WebGPURenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x000000, 0)

  // Shared uniforms updated from React.
  const uProgress = uniform(0)

  // Build particle geometry: a flattened, centre-dense ellipsoid.
  const positions = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const R = 3.6
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = Math.pow(Math.random(), 0.7)
    const sinPhi = Math.sin(phi)
    positions[i * 3] = r * sinPhi * Math.cos(theta) * R
    positions[i * 3 + 1] = r * sinPhi * Math.sin(theta) * R * 0.62
    positions[i * 3 + 2] = r * Math.cos(phi) * R * 0.8
    seeds[i] = Math.random()
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))

  const material = new THREE.PointsNodeMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })

  // GPU-side drift plus scroll-driven outward dispersion.
  material.positionNode = Fn(() => {
    const base = positionLocal.toVar()
    const t = time.mul(0.08)
    const flow = vec3(
      sin(base.y.mul(0.6).add(t)),
      sin(base.z.mul(0.7).add(t.mul(1.2))),
      cos(base.x.mul(0.5).add(t.mul(0.9))),
    ).mul(0.35)
    const outward = base.normalize().mul(uProgress.mul(5.0))
    return base.add(flow).add(outward)
  })()

  // Per-particle nebula gradient: blue -> violet -> cyan.
  // Cast to a float node so arithmetic helpers (.mul/.add) are typed.
  const seed = attribute('aSeed', 'float') as unknown as ReturnType<typeof float>
  material.colorNode = Fn(() => {
    const cBlue = vec3(0.357, 0.549, 1.0)
    const cViolet = vec3(0.651, 0.42, 1.0)
    const cCyan = vec3(0.2, 0.882, 0.839)
    const baseCol = mix(cBlue, cViolet, seed)
    const col = mix(baseCol, cCyan, seed.mul(seed))
    return col.mul(float(1).add(uProgress.mul(0.35)))
  })()

  // Brighter particles near the centre of the cloud, fading as it disperses.
  material.opacityNode = Fn(() => {
    const fade = float(1).sub(uProgress.mul(0.92))
    // Particles carrying a higher seed sparkle a little brighter.
    const glint = float(0.85).add(seed.mul(0.6))
    return glint.mul(fade)
  })()

  material.size = 0.15
  material.sizeAttenuation = true

  const points = new THREE.Points(geometry, material)
  // Bias the cloud toward the right so hero copy on the left stays clear.
  points.position.set(1.8, 0.25, 0)
  scene.add(points)

  // Pointer parallax state (lerped each frame, never via React state).
  const pointer = { x: 0, y: 0 }
  const pointerTarget = { x: 0, y: 0 }
  let running = false

  const renderLoop = () => {
    const now = performance.now() * 0.001
    pointer.x += (pointerTarget.x - pointer.x) * 0.05
    pointer.y += (pointerTarget.y - pointer.y) * 0.05
    points.rotation.y = now * 0.02 + pointer.x * 0.35
    points.rotation.x = pointer.y * 0.18
    renderer.render(scene, camera)
  }

  return {
    async init() {
      await renderer.init()
    },
    setProgress(p: number) {
      uProgress.value = p
    },
    setPointer(x: number, y: number) {
      pointerTarget.x = x
      pointerTarget.y = y
    },
    resize(width: number, height: number) {
      const dpr = Math.min(window.devicePixelRatio, 1.75)
      renderer.setPixelRatio(dpr)
      // updateStyle=true so the canvas CSS box tracks the viewport exactly.
      renderer.setSize(width, height, true)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    },
    start() {
      if (running) return
      running = true
      renderer.setAnimationLoop(renderLoop)
    },
    stop() {
      running = false
      renderer.setAnimationLoop(null)
    },
    dispose() {
      this.stop()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
