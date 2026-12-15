import { Capabilities } from '@/features/capabilities/capabilities';
import { CtaBanner } from '@/features/cta/cta-banner';
import { Faq } from '@/features/faq/faq';
import { Hero } from '@/features/hero/hero';
import { Process } from '@/features/process/process';
import { ProductsShowcase } from '@/features/products/products-showcase';
import { Testimonials } from '@/features/testimonials/testimonials';
import { createFileRoute } from '@tanstack/react-router';
import { pageSeo, routeHead } from '@/content/seo';

export const Route = createFileRoute('/')({
  head: () => routeHead(pageSeo.home),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      {/* <LogoStrip /> */}
      <Capabilities />
      <ProductsShowcase />
      <Process />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </>
  );
}
