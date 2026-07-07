import { CheckIcon } from '@phosphor-icons/react'
import { Section, Container } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { products } from '@/content/products'

/** Full product catalogue, one alternating feature block per product. */
export function ProductsDetail() {
  return (
    <Section className="pt-8 md:pt-10">
      <Container>
        <div className="flex flex-col gap-6">
          {products.map((product) => (
            <Reveal
              key={product.id}
              id={product.id}
              className="scroll-mt-28 grid gap-8 rounded-3xl border border-border bg-surface p-8 md:grid-cols-[1.1fr_1fr] md:gap-14 md:p-12"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-cyan">
                  {product.tag}
                </span>
                <h2 className="mt-4 font-display text-2xl leading-tight tracking-tight text-foreground md:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                  {product.summary}
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Key features
                </span>
                <ul className="mt-5 flex flex-col gap-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/90">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent-cyan)_20%,transparent)] text-accent-cyan">
                        <CheckIcon className="size-3" weight="bold" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
