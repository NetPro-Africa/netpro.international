import { createFileRoute } from '@tanstack/react-router'
import { pageSeo, routeHead } from '@/content/seo'
import { PageHeader } from '@/components/layout/page-header'
import { ProductsDetail } from '@/features/products/products-detail'
import { CtaBanner } from '@/features/cta/cta-banner'

export const Route = createFileRoute('/products')({
  head: () => routeHead(pageSeo.products),
  component: ProductsPage,
})

function ProductsPage() {
  return (
    <>
      <PageHeader
        kicker="Products"
        title="The Dolfin Health Apps suite"
        lead="Our own AI-driven products — intelligent, secure, and scalable healthcare software that simplifies scheduling, billing, compliance, and documentation."
      />
      <ProductsDetail />
      <CtaBanner />
    </>
  )
}
