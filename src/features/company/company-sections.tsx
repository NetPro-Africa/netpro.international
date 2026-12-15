import { CompassIcon, TargetIcon } from '@phosphor-icons/react'
import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { Stagger } from '@/components/motion/scroll-reveal'
import { companyStory, missionVision, stats, values } from '@/content/company'
import { africa } from '@/content/site'
import { teamGroups, type Member } from '@/content/team'

export function Story() {
  return (
    <Section id="story" className="pt-8 md:pt-10">
      <Container>
        <Reveal>
          <p className="max-w-3xl font-display text-2xl leading-snug tracking-tight text-foreground md:text-3xl">
            {companyStory.lead}
          </p>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          {companyStory.body.map((para) => (
            <Reveal key={para.slice(0, 24)}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{para}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 border-t border-border pt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-blue">
            Training &amp; Consultancy Services
          </h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {companyStory.consultancyAreas.map((area, i) => (
              <div
                key={area}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-6"
              >
                <span className="font-display text-lg tracking-tight text-accent-cyan">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-display text-lg leading-snug tracking-tight text-foreground">
                  {area}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-16 border-t border-border pt-10">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-blue">
            Our operations in Africa
          </h3>
          <p className="mt-6 max-w-3xl font-display text-2xl leading-snug tracking-tight text-foreground">
            {africa.title}
          </p>
          <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {africa.summary}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {africa.team}{' '}
              <a
                href={africa.website}
                className="text-foreground underline underline-offset-4 transition-colors hover:text-accent-blue"
              >
                Visit netpro.africa
              </a>
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export function StatsBand() {
  return (
    <Section className="py-16 md:py-20">
      <Container>
        <Reveal className="grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-display text-4xl tracking-tight text-foreground md:text-5xl">
                {stat.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  )
}

export function MissionVision() {
  const blocks = [
    { key: 'vision', label: 'Vision', body: missionVision.vision, icon: CompassIcon },
    { key: 'mission', label: 'Mission', body: missionVision.mission, icon: TargetIcon },
  ]
  return (
    <Section id="mission-vision" className="py-8 md:py-10">
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          {blocks.map((block) => {
            const Icon = block.icon
            return (
              <Reveal
                key={block.key}
                className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 md:p-10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-20 -top-20 size-52 rounded-full opacity-30 blur-3xl [background:radial-gradient(circle,rgba(91,140,255,0.5),transparent_70%)]"
                />
                <span className="relative inline-grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-accent-blue">
                  <Icon className="size-5" weight="duotone" />
                </span>
                <h3 className="relative mt-5 font-mono text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  {block.label}
                </h3>
                <p className="relative mt-4 font-display text-xl leading-snug tracking-tight text-foreground md:text-2xl">
                  {block.body}
                </p>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}

export function ValuesGrid() {
  return (
    <Section id="values">
      <Container>
        <SectionHeading
          title="Why you should choose NetPro"
          lead="We are passionate about our work. Our designers and developers stay ahead of the curve to make your business stand out."
        />
        <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <Reveal key={value.title} className="flex gap-5 border-t border-border pt-8">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent-cyan">
                  <Icon className="size-5" weight="duotone" />
                </span>
                <div>
                  <h3 className="font-display text-xl tracking-tight text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}

/** Initials-based avatar — we don't misrepresent real people with stock faces. */
function Avatar({ name }: { name: string }) {
  const initials = name
    .replace(/[^A-Za-z .]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent-blue)_30%,var(--surface)),color-mix(in_srgb,var(--accent-violet)_30%,var(--surface)))] font-display text-sm font-semibold text-foreground">
      {initials}
    </span>
  )
}

function MemberCard({ member }: { member: Member }) {
  return (
    <div
      data-stagger
      className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
    >
      <Avatar name={member.name} />
      <div className="min-w-0">
        <p className="font-display text-base tracking-tight text-foreground">{member.name}</p>
        {member.role ? (
          <p className="truncate text-xs text-muted-foreground">{member.role}</p>
        ) : (
          <p className="text-xs text-muted-foreground">Advisor</p>
        )}
      </div>
    </div>
  )
}

export function Team() {
  return (
    <Section id="team">
      <Container>
        <SectionHeading
          title="Meet our team"
          lead="AI specialists, healthcare technologists, software developers, consultants, and innovators — combining industry expertise with a passion for excellence."
        />
        <div className="mt-14 flex flex-col gap-12">
          {teamGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-blue">
                {group.heading}
              </h3>
              <Stagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.members.map((member, i) => (
                  <MemberCard key={`${member.name}-${i}`} member={member} />
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
