import { createFileRoute } from '@tanstack/react-router'
import { pageSeo, routeHead } from '@/content/seo'
import { PageHeader } from '@/components/layout/page-header'
import { Culture, Benefits, OpenRoles } from '@/features/careers/careers-sections'
import { CtaBanner } from '@/features/cta/cta-banner'

export const Route = createFileRoute('/career')({
  head: () => routeHead(pageSeo.career),
  component: CareerPage,
})

function CareerPage() {
  return (
    <>
      <PageHeader
        kicker="Careers"
        title="Be part of our mission"
        lead="We are looking for passionate people to join us on our mission. We value flat hierarchies, clear communication, and full ownership and responsibility."
      />
      <Culture />
      <Benefits />
      <OpenRoles />
      <CtaBanner />
    </>
  )
}
