import { lazy, Suspense } from 'react'
import { useRenderTier } from '@/hooks/use-webgpu-support'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { NebulaFallback } from './nebula-fallback'

// Three.js is heavy; only load it when we actually have a GPU backend to use.
const WebGpuHero = lazy(() =>
  import('./webgpu-hero').then((m) => ({ default: m.WebGpuHero })),
)

/**
 * Chooses the hero backdrop by capability:
 *   reduced-motion or no GPU -> static CSS nebula
 *   webgl                    -> animated nebula, lighter particle count
 *   webgpu                   -> animated nebula, full particle count
 */
export function NebulaBackdrop({ triggerId }: { triggerId: string }) {
  const tier = useRenderTier()
  const reduced = useReducedMotion()

  if (reduced || tier === 'none') return <NebulaFallback />
  if (tier === 'unknown') return <NebulaFallback />

  return (
    <Suspense fallback={<NebulaFallback />}>
      <WebGpuHero triggerId={triggerId} count={tier === 'webgpu' ? 16000 : 6000} />
    </Suspense>
  )
}
