import { createFileRoute } from '@tanstack/react-router'
import { pageSeo, routeHead } from '@/content/seo'
import { PageHeader } from '@/components/layout/page-header'
import {
  Story,
  StatsBand,
  MissionVision,
  ValuesGrid,
  Team,
} from '@/features/company/company-sections'
import { Testimonials } from '@/features/testimonials/testimonials'
import { CtaBanner } from '@/features/cta/cta-banner'

export const Route = createFileRoute('/company')({
  head: () => routeHead(pageSeo.company),
  component: CompanyPage,
})

function CompanyPage() {
  return (
    <>
      <PageHeader
        kicker="Company"
        title="Healthcare technology, training, and consultancy"
        lead="We help healthcare organizations put modern AI to practical use — improving operational efficiency, strengthening service delivery, and supporting long-term strategic growth."
      />
      <Story />
      <StatsBand />
      <MissionVision />
      <ValuesGrid />
      <Team />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
