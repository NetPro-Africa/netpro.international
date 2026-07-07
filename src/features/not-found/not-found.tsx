import { Link } from '@tanstack/react-router'
import { ArrowRightIcon, HouseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/content/site'

/** Branded 404: a nebula glow, a gradient code, and a way back. */
export function NotFound() {
  const suggestions = navLinks.filter((link) => link.to !== '/')

  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden">
      {/* Nebula glow, matching the hero backdrop. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(45%_60%_at_50%_35%,rgba(91,140,255,0.22),transparent_70%),radial-gradient(35%_50%_at_70%_60%,rgba(166,107,255,0.18),transparent_70%),radial-gradient(30%_45%_at_30%_65%,rgba(51,225,214,0.16),transparent_70%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-6 py-32 text-center lg:px-8">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.28em] text-accent-blue">
          Error 404
        </span>

        <h1 className="mt-6 font-display text-7xl font-semibold leading-none tracking-tight text-gradient-nebula sm:text-8xl lg:text-9xl">
          404
        </h1>

        <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
          This page drifted off the map. The link may be broken, or the page may have moved.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/">
              <HouseIcon weight="bold" />
              Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">
              Contact us
              <ArrowRightIcon weight="bold" />
            </Link>
          </Button>
        </div>

        <div className="mx-auto mt-14 flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-border pt-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
            Try instead
          </span>
          {suggestions.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
