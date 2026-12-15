import { lazy, Suspense } from 'react'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { useHydrated } from '@/hooks/use-hydrated'
import { NebulaFallback } from './nebula-fallback'

const WebGpuHero = lazy(() =>
  import('./webgpu-hero').then((m) => ({ default: m.WebGpuHero })),
)

/**
 * Chooses the hero backdrop by capability:
 *   reduced-motion -> static CSS nebula
 *   default        -> animated canvas nebula
 */
export function NebulaBackdrop({ triggerId }: { triggerId: string }) {
  const reduced = useReducedMotion()
  // Both backdrops are portals into <body>, which only exists in the browser.
  const hydrated = useHydrated()

  if (!hydrated) return null
  if (reduced) return <NebulaFallback />

  return (
    <Suspense fallback={<NebulaFallback />}>
      <WebGpuHero triggerId={triggerId} count={1400} />
    </Suspense>
  )
}
