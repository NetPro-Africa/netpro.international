import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Navbar } from '@/features/navigation/navbar';
import { Footer } from '@/features/footer/footer';
import { PageTransition } from '@/components/motion/page-transition';
import { NotFound } from '@/features/not-found/not-found';

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <div className="relative flex min-h-dvh flex-col">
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
