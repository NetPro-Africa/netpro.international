import { Container } from '@/components/layout/section'
import { useGsap } from '@/hooks/use-gsap'
import { EASE_EXPO } from '@/lib/gsap'

type PageHeaderProps = {
  kicker: string
  title: React.ReactNode
  lead: string
}

/** Interior-page header: a static nebula glow with a staggered entrance. */
export function PageHeader({ kicker, title, lead }: PageHeaderProps) {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    const items = root.querySelectorAll<HTMLElement>('[data-h]')
    if (reduced) {
      gsap.set(items, { autoAlpha: 1, y: 0 })
      return
    }
    gsap.set(items, { autoAlpha: 0, y: 22 })
    gsap.to(items, {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: EASE_EXPO,
      stagger: 0.1,
      delay: 0.1,
    })
  })

  return (
    <header className="relative overflow-hidden pb-14 pt-36 md:pb-20 md:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-96 opacity-60 [background:radial-gradient(50%_100%_at_50%_0%,rgba(91,140,255,0.28),transparent_70%),radial-gradient(40%_90%_at_75%_10%,rgba(166,107,255,0.22),transparent_70%)]"
      />
      <Container>
        <div ref={ref} className="max-w-3xl">
          <span
            data-h
            className="font-mono text-xs uppercase tracking-[0.28em] text-accent-blue"
          >
            {kicker}
          </span>
          <h1
            data-h
            className="mt-5 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {title}
          </h1>
          <p data-h className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {lead}
          </p>
        </div>
      </Container>
    </header>
  )
}
