import { Link } from '@tanstack/react-router'
import { ArrowUpRightIcon, PulseIcon } from '@phosphor-icons/react'
import { Section, Container, SectionHeading } from '@/components/layout/section'
import { Stagger } from '@/components/motion/scroll-reveal'
import { products, type Product } from '@/content/products'

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products"
      hash={product.id}
      data-stagger
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-[color:color-mix(in_srgb,var(--accent-cyan)_45%,var(--border))]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-40 blur-2xl [background:radial-gradient(circle,rgba(51,225,214,0.5),transparent_70%)] transition-opacity duration-500 group-hover:opacity-70"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-grid size-11 place-items-center rounded-xl border border-border bg-background/60 text-accent-cyan">
          <PulseIcon className="size-5" weight="duotone" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {product.tag}
        </span>
      </div>
      <h3 className="relative mt-5 flex items-start gap-1.5 font-display text-xl tracking-tight text-foreground">
        {product.name}
        <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan" />
      </h3>
      <p className="relative mt-2.5 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
        {product.summary}
      </p>
    </Link>
  )
}

export function ProductsShowcase() {
  return (
    <Section id="products">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            title="The Dolfin Health Apps suite"
            lead="Intelligent, secure, and scalable healthcare software — our own products, built to simplify care delivery and operations."
          />
          <Link
            to="/products"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-foreground transition-colors hover:text-accent-cyan"
          >
            All products
            <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
