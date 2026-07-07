import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { benefits, cultureStatement, jobDetail, roles } from '@/content/careers'
import { site } from '@/content/site'

export function Culture() {
  return (
    <Section id="culture" className="pt-8 md:pt-10">
      <Container>
        <Reveal>
          <p className="max-w-3xl font-display text-2xl leading-snug tracking-tight text-foreground md:text-3xl">
            {cultureStatement}
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}

export function Benefits() {
  return (
    <Section id="benefits" className="py-16 md:py-24">
      <Container>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <Reveal key={benefit.title} className="flex flex-col gap-4 border-t border-border pt-7">
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-accent-cyan">
                  <Icon className="size-5" weight="duotone" />
                </span>
                <h3 className="font-display text-lg tracking-tight text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{benefit.body}</p>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}

function DetailList({ heading, items }: { heading: string; items: readonly string[] }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-blue">
        {heading}
      </h4>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
            <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent-cyan" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function OpenRoles() {
  return (
    <Section id="roles">
      <Container>
        <SectionHeading
          title="Open positions"
          lead="We value flat hierarchies, clear communication, and full ownership. If that is you, we would love to hear from you."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="border-t border-border">
            {roles.map((role) => (
              <AccordionItem key={role.title} value={role.title}>
                <AccordionTrigger>
                  <span className="flex flex-1 flex-col gap-1 pr-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <span>{role.title}</span>
                    <span className="font-sans text-sm font-normal text-muted-foreground">
                      {role.team} · {role.location}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-7">
                    <div>
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-blue">
                        About the role
                      </h4>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {role.blurb}
                      </p>
                    </div>
                    <DetailList heading="Key responsibilities" items={jobDetail.responsibilities} />
                    <DetailList heading="Required skills" items={jobDetail.requiredSkills} />
                    <DetailList heading="Nice to have" items={jobDetail.niceToHave} />
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{role.team}</Badge>
                      <Badge variant="outline">{role.type}</Badge>
                      <a
                        href={`mailto:${site.email}?subject=${encodeURIComponent(
                          `Application: ${role.title}`,
                        )}`}
                        className="ml-auto inline-flex items-center gap-1.5 text-sm text-accent-blue transition-colors hover:text-accent-cyan"
                      >
                        Apply
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </Section>
  )
}
