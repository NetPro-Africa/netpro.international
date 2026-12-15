import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { createAppRouter } from './router'
import { endHydration, startHydration } from './lib/hydration'
import './styles/globals.css'

const router = createAppRouter()

// Head tags the build wrote into the HTML for crawlers (scripts/prerender.mjs).
// The router renders its own from here on; leaving these in would mean two
// titles, descriptions and canonicals.
document.head.querySelectorAll('[data-prerender]').forEach((element) => element.remove())

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// The build rendered this page into the HTML and stamped it with its path.
// A host that answers an unknown address with the home page's HTML must not
// hydrate it as that address, so only take over a page that matches.
const renderedPath = container.dataset.path
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

if (container.hasChildNodes() && renderedPath === currentPath) {
  // Load the route first so the first client render matches the HTML, then
  // take it over instead of drawing it again. `ssr` is the flag TanStack's own
  // server rendering sets before hydrating.
  startHydration()
  const stopWatching = router.subscribe('onBeforeNavigate', (event) => {
    // The first load fires this too, with nowhere to come from.
    if (!event.fromLocation || !event.pathChanged) return
    endHydration()
    stopWatching()
  })
  router.ssr = { manifest: undefined }
  void router.load().then(() => hydrateRoot(container, app))
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
