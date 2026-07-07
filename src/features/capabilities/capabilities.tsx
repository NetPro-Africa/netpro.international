import { Link } from '@tanstack/react-router'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Stagger } from '@/components/motion/scroll-reveal'
import { services, type Service } from '@/content/services'

type CardVariant = 'featured' | 'compact' | 'band'

/** Span + treatment per service, tuned into an asymmetric bento. */
const layout: Record<string, { span: string; variant: CardVariant }> = {
  'dolphin-health-apps': { span: 'lg:col-span-3', variant: 'featured' },
  'training-consulting': { span: 'lg:col-span-3', variant: 'featured' },
}

function ServiceCard({ service }: { service: Service }) {
  const { span, variant } = layout[service.id]
  const Icon = service.icon

  return (
    <article
      data-stagger
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-border p-7 transition-colors duration-300 hover:border-[color:color-mix(in_srgb,var(--accent-blue)_45%,var(--border))]',
        span,
        variant === 'featured'
          ? 'bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--accent-violet)_16%,var(--surface)),var(--surface))]'
          : 'bg-surface',
        variant === 'band' && 'lg:flex-row lg:items-center lg:gap-10',
      )}
    >
      <div className={cn(variant === 'band' && 'lg:max-w-sm lg:shrink-0')}>
        <span className="inline-grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-accent-blue transition-colors group-hover:text-accent-cyan">
          <Icon className="size-5" weight="duotone" />
        </span>
        <h3 className="mt-5 font-display text-xl tracking-tight text-foreground">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
      </div>

      {(variant === 'featured' || variant === 'band') && (
        <ul
          className={cn(
            'mt-6 flex flex-wrap gap-2',
            variant === 'band' && 'lg:mt-0 lg:flex-1',
          )}
        >
          {service.capabilities.map((cap) => (
            <li
              key={cap}
              className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-muted-foreground"
            >
              {cap}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export function Capabilities() {
  return (
    <Section id="capabilities">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="Expertise that powers transformation"
            lead="Two focused practices: AI-driven healthcare software under Dolphin Health Apps, and training and consulting in Healthcare Management and Quality Assurance."
          />
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-foreground transition-colors hover:text-accent-blue"
          >
            All services
            <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
