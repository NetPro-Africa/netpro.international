import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { Container } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { Button } from '@/components/ui/button'

export function CtaBanner() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <Container>
        <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center md:px-16 md:py-24">
          {/* Nebula glow bleeding in from the edges. */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-40 opacity-40 [background:radial-gradient(40%_60%_at_20%_0%,rgba(91,140,255,0.5),transparent_60%),radial-gradient(40%_60%_at_80%_100%,rgba(51,225,214,0.4),transparent_60%),radial-gradient(40%_50%_at_60%_20%,rgba(166,107,255,0.4),transparent_60%)]"
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              Let’s discuss your project
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Our team will assess your current systems, understand your goals, and craft a
              transformation plan that fits your timeline and budget.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/contact">
                  Get started today
                  <ArrowRightIcon weight="bold" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/career">Join our team</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
