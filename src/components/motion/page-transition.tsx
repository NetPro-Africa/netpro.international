import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { gsap, ScrollTrigger, EASE_EXPO } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { isHydrating } from '@/lib/hydration'

/**
 * Plays an entrance for each route and a nebula sweep on navigation.
 * Also resets scroll and refreshes ScrollTrigger so pinned sections
 * measure correctly against the new page.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const overlay = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const prevPath = useRef<string | null>(null)

  useLayoutEffect(() => {
    const isFirst = prevPath.current === null
    const changed = prevPath.current !== pathname
    prevPath.current = pathname

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    // The build's HTML is already on screen: don't fade it out and back in.
    const hydrated = isFirst && isHydrating()

    if (reduced || hydrated) {
      ScrollTrigger.refresh()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Remove the lingering transform so it can't become the containing
        // block for fixed/pinned descendants (breaks the canvas and pins).
        gsap.set(content.current, { clearProps: 'transform' })
        ScrollTrigger.refresh()
      },
    })

    // Nebula wipe only on a real navigation, never on the first paint.
    if (!isFirst && changed && overlay.current) {
      tl.set(overlay.current, { scaleY: 1, transformOrigin: 'bottom' }).to(overlay.current, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 0.6,
        ease: EASE_EXPO,
      })
    }

    tl.fromTo(
      content.current,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE_EXPO },
      isFirst ? 0 : '-=0.35',
    )

    return () => {
      tl.kill()
      // Guarantee the content is visible even if the entrance is interrupted
      // (e.g. React StrictMode double-invoke in development).
      gsap.set(content.current, { clearProps: 'opacity,visibility,transform' })
    }
  }, [pathname, reduced])

  return (
    <>
      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] origin-bottom scale-y-0 bg-[linear-gradient(100deg,var(--accent-blue),var(--accent-violet)_55%,var(--accent-cyan))]"
      />
      <div ref={content}>{children}</div>
    </>
  )
}
