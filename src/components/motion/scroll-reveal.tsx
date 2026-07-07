import type { ComponentProps } from 'react'
import { useGsap } from '@/hooks/use-gsap'
import { EASE_OUT } from '@/lib/gsap'

type RevealProps = ComponentProps<'div'> & {
  /** Seconds to wait before the entrance plays. */
  delay?: number
  /** Pixels the element travels up into place. */
  y?: number
}

/**
 * Fades and lifts a block into view the first time it enters the viewport.
 * Collapses to instantly-visible under prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 28, ...props }: RevealProps) {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    if (reduced) {
      gsap.set(root, { autoAlpha: 1 })
      return
    }
    gsap.set(root, { autoAlpha: 0, y })
    gsap.to(root, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: EASE_OUT,
      delay,
      scrollTrigger: { trigger: root, start: 'top 86%', once: true },
    })
  })

  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
}

type StaggerProps = ComponentProps<'div'> & {
  stagger?: number
  y?: number
}

/**
 * Reveals its direct [data-stagger] descendants in sequence on scroll-in.
 * Mark each child you want animated with the `data-stagger` attribute.
 */
export function Stagger({ children, className, stagger = 0.08, y = 24, ...props }: StaggerProps) {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    const items = root.querySelectorAll<HTMLElement>('[data-stagger]')
    if (items.length === 0) return
    if (reduced) {
      gsap.set(items, { autoAlpha: 1 })
      return
    }
    gsap.set(items, { autoAlpha: 0, y })
    gsap.to(items, {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: EASE_OUT,
      stagger,
      scrollTrigger: { trigger: root, start: 'top 82%', once: true },
    })
  })

  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
}
