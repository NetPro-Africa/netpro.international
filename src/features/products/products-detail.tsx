import { CheckIcon } from '@phosphor-icons/react'
import { Section, Container } from '@/components/layout/section'
import { Reveal } from '@/components/motion/scroll-reveal'
import { cn } from '@/lib/utils'
import { products, type Product } from '@/content/products'

/**
 * A product card: the original copy, paired with a pictorial half cropped
 * from the designed panel (background-size 200% + side position isolates the
 * app mockup and leaves the panel's baked-in text off-frame).
 */
function ProductCard({ product }: { product: Product }) {
  const imageLeft = product.mockupSide === 'left'

  return (
    <Reveal id={product.id} className="scroll-mt-28">
      <article className="group grid overflow-hidden rounded-3xl border border-border bg-background md:grid-cols-2 md:bg-surface">
        <div
          role="img"
          aria-label={`${product.name} app preview`}
          className={cn(
            // On mobile the card shares the image's dark, and the mockup's
            // cropped top/bottom edges fade out, so it melts into the card.
            'min-h-[220px] bg-background bg-no-repeat max-md:[mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)] md:min-h-[380px]',
            imageLeft ? 'md:border-r md:border-border' : 'md:order-2 md:border-l md:border-border',
          )}
          style={{
            backgroundImage: `url("${product.image}")`,
            backgroundSize: '200%',
            backgroundPosition: `${product.mockupSide} center`,
          }}
        />

        <div className="flex flex-col justify-center p-8 md:p-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-cyan">
            {product.tag}
          </span>
          <h2 className="mt-3 font-display text-2xl leading-tight tracking-tight text-foreground md:text-3xl">
            {product.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{product.summary}</p>

          <span className="mt-7 font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Key features
          </span>
          <ul className="mt-4 flex flex-col gap-3">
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
      </article>
    </Reveal>
  )
}

export function ProductsDetail() {
  return (
    <Section className="pt-8 md:pt-10">
      <Container>
        <div className="flex flex-col gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
