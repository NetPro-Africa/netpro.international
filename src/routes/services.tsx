import { createFileRoute } from '@tanstack/react-router'
import { pageSeo, routeHead } from '@/content/seo'
import { PageHeader } from '@/components/layout/page-header'
import { ServicesFocus } from '@/features/services/services-focus'
import { CtaBanner } from '@/features/cta/cta-banner'

export const Route = createFileRoute('/services')({
  head: () => routeHead(pageSeo.services),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Services"
        title="Two practices, one focus: better healthcare"
        lead="Everything we do revolves around Dolphin Health Apps and our Training & Consulting in Healthcare Management and Quality Assurance."
      />
      <ServicesFocus />
      <CtaBanner />
    </>
  )
}
