import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type SetupFn = (ctx: {
  root: HTMLElement
  gsap: typeof gsap
  reduced: boolean
}) => void

/**
 * Scopes GSAP work to a container via gsap.context() and reverts on unmount,
 * so animations, ScrollTriggers, and set styles clean up automatically.
 * The setup fn re-runs if `reduced` changes so motion collapses correctly.
 */
export function useGsap<T extends HTMLElement = HTMLDivElement>(
  setup: SetupFn,
): RefObject<T | null> {
  const ref = useRef<T | null>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const ctx = gsap.context(() => setup({ root, gsap, reduced }), root)
    return () => ctx.revert()
    // setup is intentionally excluded; callers define it inline per render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return ref
}
