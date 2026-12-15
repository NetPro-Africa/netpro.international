import { createFileRoute } from '@tanstack/react-router'
import { pageSeo, routeHead } from '@/content/seo'
import {
  EnvelopeSimpleIcon,
  GlobeHemisphereEastIcon,
  MapPinIcon,
  PhoneIcon,
} from '@phosphor-icons/react'
import { PageHeader } from '@/components/layout/page-header'
import { Section, Container } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { ContactForm } from '@/features/contact/contact-form'
import { africa, site } from '@/content/site'

export const Route = createFileRoute('/contact')({
  head: () => routeHead(pageSeo.contact),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Let’s discuss your project"
        lead="Welcome to NetPro International — your partner in innovative software solutions. We’re here to support your projects, provide technical help, and connect with you."
      />
      <Section className="pt-4 md:pt-6">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <EnvelopeSimpleIcon className="size-4" /> General inquiries
                </span>
                <a
                  href={`mailto:${site.email}`}
                  className="font-display text-2xl tracking-tight text-foreground transition-colors hover:text-accent-blue md:text-3xl"
                >
                  {site.email}
                </a>
              </div>

              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <PhoneIcon className="size-4" /> Phone
                </span>
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}
                  className="text-base text-foreground transition-colors hover:text-accent-blue"
                >
                  {site.phone}
                </a>
              </div>

              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <MapPinIcon className="size-4" /> Offices
                </span>
                <ul className="flex flex-col gap-4">
                  {site.offices.map((office) => (
                    <li key={office.city} className="flex flex-col gap-1">
                      <span className="text-base text-foreground">{office.city}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">
                        {office.address}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-8">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  <GlobeHemisphereEastIcon className="size-4" /> Operations in Africa
                </span>
                <p className="text-base leading-relaxed text-muted-foreground">{africa.summary}</p>
                <a
                  href={`mailto:${africa.salesEmail}`}
                  className="inline-flex min-h-11 w-fit items-center text-base text-foreground transition-colors hover:text-accent-blue"
                >
                  {africa.salesEmail}
                </a>
                <p className="text-base text-muted-foreground">Alternatively, you may wish to contact:</p>
                <div className="flex flex-col gap-1">
                  <span className="text-base text-foreground">{africa.director.name}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {africa.director.title}
                  </span>
                  <a
                    href={`mailto:${africa.director.email}`}
                    className="inline-flex min-h-11 w-fit items-center text-base text-foreground transition-colors hover:text-accent-blue"
                  >
                    {africa.director.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
