import { QuotesIcon } from '@phosphor-icons/react'
import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { useGsap } from '@/hooks/use-gsap'
import { testimonials } from '@/content/testimonials'

/** Infinite marquee of client names. Conveys breadth; details live in the grid. */
function ClientMarquee() {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    if (reduced) return
    const track = root.querySelector<HTMLElement>('[data-marquee]')
    if (!track) return
    gsap.to(track, {
      xPercent: -50,
      duration: 26,
      ease: 'none',
      repeat: -1,
    })
  })

  const items = [...testimonials, ...testimonials]

  return (
    <div
      ref={ref}
      className="relative overflow-hidden border-y border-border py-6 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
    >
      <div data-marquee className="flex w-max gap-10 pr-10">
        {items.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-4">
            <QuotesIcon className="size-5 text-accent-cyan" weight="fill" />
            <span className="font-display text-xl tracking-tight text-foreground/90">
              {item.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Container>
        <SectionHeading
          title="Trusted by the teams we build for"
          lead="Our clients measure success in productivity, reliability, and support that shows up long after launch."
        />
      </Container>

      <div className="mt-14">
        <ClientMarquee />
      </div>

      <Container className="mt-16">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <Reveal
              key={item.name}
              className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8"
            >
              <QuotesIcon className="size-7 text-accent-blue" weight="fill" />
              <p className="text-sm leading-relaxed text-foreground/90">{item.quote}</p>
              <span className="mt-auto font-display text-base tracking-tight text-foreground">
                {item.name}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
