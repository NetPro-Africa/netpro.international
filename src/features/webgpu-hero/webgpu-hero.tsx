import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ScrollTrigger } from '@/lib/gsap'
import { createNebulaScene, type NebulaScene } from './nebula-scene'

type WebGpuHeroProps = {
  /** id of the section the scroll progress is measured against. */
  triggerId: string
  /** Particle count; the caller lowers this for the WebGL backend. */
  count: number
}

/**
 * Mounts the full-viewport nebula canvas behind the hero and scrubs its
 * dispersion uniform from 0 -> 1 as the hero scrolls into the next section.
 * The canvas is portaled to <body> so no transformed ancestor (e.g. the
 * page-transition wrapper) can hijack its fixed positioning. Pauses rendering
 * when the hero is off-screen and cleans everything up on unmount.
 */
export function WebGpuHero({ triggerId, count }: WebGpuHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let scene: NebulaScene | null = null
    let disposed = false
    let trigger: ScrollTrigger | null = null
    let observer: IntersectionObserver | null = null

    const handleResize = () => scene?.resize(window.innerWidth, window.innerHeight)
    const handlePointer = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      scene?.setPointer(x, y)
    }

    const run = async () => {
      const instance = createNebulaScene({ canvas, count })
      try {
        await instance.init()
      } catch (err) {
        console.warn('[nebula] renderer init failed, using fallback', err)
        instance.dispose()
        return
      }
      if (disposed) {
        instance.dispose()
        return
      }
      scene = instance
      scene.resize(window.innerWidth, window.innerHeight)
      scene.start()

      const section = document.getElementById(triggerId)
      if (section) {
        trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => scene?.setProgress(self.progress),
        })

        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) scene?.start()
            else scene?.stop()
          },
          { threshold: 0 },
        )
        observer.observe(section)
      }

      window.addEventListener('resize', handleResize)
      window.addEventListener('pointermove', handlePointer)
    }

    run()

    return () => {
      disposed = true
      trigger?.kill()
      observer?.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointer)
      scene?.dispose()
    }
  }, [triggerId, count])

  return createPortal(
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10"
    />,
    document.body,
  )
}
