import { Container, SectionHeading } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { useGsap } from '@/hooks/use-gsap'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { processSteps, type ProcessStep } from '@/content/process'

function StepPanel({ step }: { step: ProcessStep }) {
  return (
    <article className="flex h-full w-[82vw] shrink-0 flex-col justify-center border-l border-border px-8 sm:w-[58vw] lg:w-[40vw] lg:px-14">
      <span className="font-mono text-xs uppercase tracking-[0.28em] text-accent-blue">
        {step.title}
      </span>
      <p className="mt-6 max-w-md font-display text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
        {step.body}
      </p>
    </article>
  )
}

/** Pinned horizontal pan: vertical scroll drives the steps sideways. */
function ProcessPan() {
  const ref = useGsap<HTMLDivElement>(({ root, gsap, reduced }) => {
    if (reduced) return
    const track = root.querySelector<HTMLElement>('[data-track]')
    if (!track) return
    const distance = () => track.scrollWidth - window.innerWidth + 64
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })
  })

  return (
    <div ref={ref} className="relative h-[100dvh] overflow-hidden">
      <div data-track className="flex h-full items-stretch pr-16">
        <div className="flex h-full w-[86vw] shrink-0 flex-col justify-center px-6 sm:w-[54vw] lg:w-[42vw] lg:px-8">
          <SectionHeading
            title="Consult. Design. Develop. Sustain."
            lead="From the first conversation to software running under real load, here is the path we take together."
          />
        </div>
        {processSteps.map((step) => (
          <StepPanel key={step.key} step={step} />
        ))}
      </div>
    </div>
  )
}

/** Static vertical fallback under reduced motion. */
function ProcessStacked() {
  return (
    <Container className="py-24 md:py-32">
      <SectionHeading
        title="Consult. Design. Develop. Sustain."
        lead="From the first conversation to software running under real load."
      />
      <div className="mt-14 flex flex-col divide-y divide-border border-t border-border">
        {processSteps.map((step) => (
          <Reveal key={step.key} className="grid gap-2 py-8 md:grid-cols-[200px_1fr] md:gap-10">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-accent-blue">
              {step.title}
            </span>
            <p className="max-w-2xl font-display text-xl leading-snug tracking-tight text-foreground sm:text-2xl">
              {step.body}
            </p>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}

export function Process() {
  const reduced = useReducedMotion()
  return (
    <section id="process" className="relative">
      {reduced ? <ProcessStacked /> : <ProcessPan />}
    </section>
  )
}
