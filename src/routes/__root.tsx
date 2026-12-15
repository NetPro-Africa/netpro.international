import { createRootRoute, HeadContent, Outlet } from '@tanstack/react-router';
import { useHydrated } from '@/hooks/use-hydrated';
import { Navbar } from '@/features/navigation/navbar';
import { Footer } from '@/features/footer/footer';
import { PageTransition } from '@/components/motion/page-transition';
import { NotFound } from '@/features/not-found/not-found';

export const Route = createRootRoute({
  // Pages without their own head() (the 404 page) still get a title.
  head: () => ({ meta: [{ title: 'NetPro International LLC, TX, USA' }] }),
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  // The build writes each page's head tags into its HTML
  // (scripts/prerender.mjs); the router adds its own only after taking over,
  // so they are never doubled.
  const hydrated = useHydrated();

  return (
    <div className="relative flex min-h-dvh flex-col">
      {hydrated ? <HeadContent /> : null}
      <Navbar />
      <PageTransition>
        <main className="flex-1">
          <Outlet />
        </main>
      </PageTransition>
      <Footer />
    </div>
  );
}
