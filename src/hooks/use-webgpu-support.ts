import { useEffect, useState } from 'react'

export type RenderTier = 'unknown' | 'webgpu' | 'webgl' | 'none'

/**
 * Detects the best available GPU backend so the hero can pick a renderer:
 * webgpu -> full effect, webgl -> lighter fallback, none -> static gradient.
 */
export function useRenderTier(): RenderTier {
  const [tier, setTier] = useState<RenderTier>('unknown')

  useEffect(() => {
    let cancelled = false

    async function detect(): Promise<RenderTier> {
      const nav = navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }
      if (nav.gpu) {
        try {
          const adapter = await nav.gpu.requestAdapter()
          if (adapter) return 'webgpu'
        } catch {
          /* fall through to WebGL */
        }
      }
      try {
        const canvas = document.createElement('canvas')
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
        if (gl) return 'webgl'
      } catch {
        /* fall through */
      }
      return 'none'
    }

    detect().then((result) => {
      if (!cancelled) setTier(result)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return tier
}
