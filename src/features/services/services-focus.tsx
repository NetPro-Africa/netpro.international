import { Link } from '@tanstack/react-router'
import { ArrowUpRightIcon, CheckIcon, PulseIcon } from '@phosphor-icons/react'
import { Section, Container } from '@/components/layout/section'
import { Reveal, Stagger } from '@/components/motion/scroll-reveal'
import { services } from '@/content/services'
import { products } from '@/content/products'
import { companyStory } from '@/content/company'

const [dolphin, training] = services

/** Numbered kicker + title used to open each practice. */
function PracticeHeading({
  index,
  kicker,
  title,
  lead,
}: {
  index: string
  kicker: string
  title: string
  lead: string
}) {
  return (
    <div className="max-w-3xl">
      <span className="font-mono text-xs uppercase tracking-[0.28em] text-accent-blue">
        {index} — {kicker}
      </span>
      <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>
    </div>
  )
}

function CapabilityPills({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-7 flex flex-wrap gap-2">
      {items.map((cap) => (
        <li
          key={cap}
          className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted-foreground"
        >
          {cap}
        </li>
      ))}
    </ul>
  )
}

/** Practice 1 — Dolphin Health Apps, backed by the product suite. */
function DolphinPractice() {
  return (
    <Section id="dolphin-health-apps" className="pt-8 md:pt-10">
      <Container>
        <PracticeHeading
          index="01"
          kicker="Dolphin Health Apps"
          title="AI-driven applications for the way care actually runs"
          lead={dolphin.summary}
        />
        <CapabilityPills items={dolphin.capabilities} />

        <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.id}
              to="/products"
              hash={product.id}
              data-stagger
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-[color:color-mix(in_srgb,var(--accent-cyan)_45%,var(--border))]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-accent-cyan">
                  <PulseIcon className="size-5" weight="duotone" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {product.tag}
                </span>
              </div>
              <h3 className="mt-5 flex items-start gap-1.5 font-display text-xl tracking-tight text-foreground">
                {product.name}
                <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan" />
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {product.summary}
              </p>
            </Link>
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}

/** Detail for each consultancy focus area. */
const trainingAreas: { area: string; points: string[] }[] = [
  {
    area: 'Healthcare Management',
    points: [
      'Operational efficiency and workflow design',
      'Service delivery and coordination',
      'Long-term strategic growth and transformation',
    ],
  },
  {
    area: 'Quality Assurance',
    points: [
      'Compliance and audit readiness',
      'Incident reporting and document control',
      'Continuous improvement and accountability',
    ],
  },
  {
    area: 'AI in Healthcare Service Delivery & Education',
    points: [
      'Practical adoption of modern AI tools',
      'Data-informed decision-making',
      'Team training and capability building',
    ],
  },
]

/** Practice 2 — Training & Consulting. */
function TrainingPractice() {
  return (
    <Section id="training-consulting">
      <Container>
        <PracticeHeading
          index="02"
          kicker="Training & Consulting"
          title="Healthcare Management & Quality Assurance"
          lead={training.summary}
        />
        <CapabilityPills items={companyStory.consultancyAreas} />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {trainingAreas.map((item) => (
            <Reveal
              key={item.area}
              className="flex flex-col rounded-2xl border border-border bg-surface p-7"
            >
              <h3 className="font-display text-xl leading-snug tracking-tight text-foreground">
                {item.area}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent-blue)_20%,transparent)] text-accent-blue">
                      <CheckIcon className="size-3" weight="bold" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export function ServicesFocus() {
  return (
    <>
      <DolphinPractice />
      <TrainingPractice />
    </>
  )
}
