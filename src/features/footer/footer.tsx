import { Link } from '@tanstack/react-router';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { africa, navLinks, site } from '@/content/site';
import { products } from '@/content/products';
import { Logo } from '../navigation/navbar';

function FooterLinkColumn({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
        {heading}
      </h4>
      {children}
    </div>
  );
}

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.description}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex w-fit items-center gap-1.5 font-display text-lg tracking-tight text-foreground transition-colors hover:text-accent-blue"
          >
            {site.email}
            <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <FooterLinkColumn heading="Explore">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://academy.netpro.africa"
            className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Netpro Academy
          </a>
        </FooterLinkColumn>

        <div className="flex flex-col gap-8">
          <FooterLinkColumn heading="Products">
            {products.map((product) => (
              <Link
                key={product.id}
                to="/products"
                hash={product.id}
                className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {product.name}
              </Link>
            ))}
          </FooterLinkColumn>
          <FooterLinkColumn heading="Reach us">
            <a
              href="https://support.netpro.africa"
              className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Netpro Support
            </a>
            <a
              href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}
              className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {site.phone}
            </a>
            <a
              href={`mailto:${africa.salesEmail}`}
              className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Africa: {africa.salesEmail}
            </a>
            {site.offices.map((office) => (
              <span
                key={office.city}
                className="text-sm leading-relaxed text-muted-foreground"
              >
                {office.address}
              </span>
            ))}
          </FooterLinkColumn>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-border px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>
          © {year} {site.legalName}. All rights reserved.
        </span>
        <span>{site.tagline}</span>
      </div>
    </footer>
  );
}
