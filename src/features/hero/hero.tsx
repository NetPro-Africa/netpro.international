import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { useGsap } from '@/hooks/use-gsap'
import { EASE_EXPO } from '@/lib/gsap'
import { Button } from '@/components/ui/button'
import { NebulaBackdrop } from '@/features/webgpu-hero/nebula-backdrop'

const HERO_ID = 'hero'

export function Hero() {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    const items = root.querySelectorAll<HTMLElement>('[data-hero]')
    if (reduced) {
      gsap.set(items, { autoAlpha: 1, y: 0 })
      return
    }
    gsap.set(items, { autoAlpha: 0, y: 26 })
    gsap.to(items, {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: EASE_EXPO,
      stagger: 0.12,
      delay: 0.15,
    })
  })

  return (
    <section
      id={HERO_ID}
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <NebulaBackdrop triggerId={HERO_ID} />

      {/* Vignette so copy stays legible over the brightest part of the cloud. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(130%_90%_at_60%_45%,transparent_45%,rgba(7,8,13,0.55)_100%)]"
      />
      {/* Left-side scrim keeps hero copy legible over the brighter cloud. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-2/3 [background:linear-gradient(90deg,rgba(7,8,13,0.82),transparent)]"
      />

      <div ref={ref} className="mx-auto w-full max-w-6xl px-6 pt-24 lg:px-8">
        <div className="max-w-3xl">
          <span
            data-hero
            className="inline-flex items-center rounded-full border border-border bg-background/40 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm"
          >
            AI-driven healthcare technology · Texas, USA
          </span>

          <h1
            data-hero
            className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            AI-driven software for the future of{' '}
            <span className="text-gradient-nebula">healthcare</span>.
          </h1>

          <p
            data-hero
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            We provide innovative technology solutions to empower your business in the
            ever-evolving digital landscape. From cutting-edge web development to strategic
            business transformation, we work collaboratively with your team to ensure
            sustainable, successful outcomes.
          </p>

          <div data-hero className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to="/contact">
                Get started today
                <ArrowRightIcon weight="bold" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/products">Our products</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
