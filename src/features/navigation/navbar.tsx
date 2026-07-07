import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ListIcon } from '@phosphor-icons/react';
import { ScrollTrigger } from '@/lib/gsap';
import { cn } from '@/lib/utils';
import { navLinks, primaryCta, site } from '@/content/site';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from '@/components/ui/sheet';

export function Logo() {
  return (
    <Link
      to="/"
      className="group flex items-center"
      aria-label={`${site.name} home`}
    >
      <img
        src="/logo.png"
        alt={site.name}
        className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
      />
    </Link>
  );
}

function NavItem({
  to,
  label,
  onClick,
}: {
  to: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="relative py-1 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
      activeOptions={{ exact: to === '/' }}
    >
      {({ isActive }) => (
        <>
          {label}
          <span
            className={cn(
              'absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[linear-gradient(90deg,var(--accent-blue),var(--accent-cyan))] transition-transform duration-300',
              isActive && 'scale-x-100',
            )}
          />
        </>
      )}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 12,
      end: 'max',
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => trigger.kill();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          'pointer-events-auto flex h-16 w-full max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5',
          scrolled
            ? 'border-border bg-background/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavItem key={link.to} to={link.to} label={link.label} />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to={primaryCta.to}>{primaryCta.label}</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <ListIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="justify-between">
              <div className="flex flex-col gap-1">
                <SheetTitle className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Menu
                </SheetTitle>
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.to}>
                    <Link
                      to={link.to}
                      className="border-b border-border py-4 font-display text-2xl tracking-tight text-foreground transition-colors hover:text-accent-blue"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              <SheetClose asChild>
                <Button asChild size="lg" className="w-full">
                  <Link to={primaryCta.to}>{primaryCta.label}</Link>
                </Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
