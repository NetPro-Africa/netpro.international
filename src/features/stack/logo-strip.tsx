import { Container } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { stackLogos } from '@/content/company'

/**
 * Credibility band directly under the hero: the real technologies the team
 * builds with, rendered from Simple Icons. Logos only, no category labels.
 */
export function LogoStrip() {
  return (
    <div className="relative border-y border-border bg-background/60 py-10 backdrop-blur-sm">
      <Container>
        <Reveal className="flex flex-col items-center gap-8">
          <p className="text-center text-sm text-muted-foreground">
            The stack behind secure, scalable healthcare and business software
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {stackLogos.map((logo) => (
              <img
                key={logo.slug}
                src={`https://cdn.simpleicons.org/${logo.slug}/9aa3b2`}
                alt={logo.name}
                width={28}
                height={28}
                loading="lazy"
                className="h-7 w-auto opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            ))}
          </div>
        </Reveal>
      </Container>
    </div>
  )
}
