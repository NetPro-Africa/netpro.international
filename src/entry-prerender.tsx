// Build-time render of one page to HTML, used by scripts/prerender.mjs
// (loaded through Vite). The HTML goes inside <div id="root">, so the page
// shows, and crawlers read it, before any JavaScript runs; src/main.tsx then
// hydrates it. Not imported by the app.

import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createAppRouter } from './router'

export { pageSeo, routeHead, siteOrigin, canonicalUrl } from './content/seo'

export async function renderPage(url: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [url] }))
  await router.load()
  // Route components are code-split; renderToString can't wait for them, so
  // load them first.
  await Promise.all(
    router.state.matches.map((match) => {
      const component = router.routesById[match.routeId]?.options.component as
        | { preload?: () => Promise<void> }
        | undefined
      return component?.preload?.()
    }),
  )

  const html = renderToString(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  )

  if (html.includes('<!--$!-->') || html.includes('<!--$?-->')) {
    throw new Error(`${url} rendered a loading placeholder instead of the page`)
  }

  // React puts resource hints at the start of its output. They belong in
  // <head>: left in <div id="root"> they don't match the browser's first
  // render and hydration fails.
  const hints = html.match(/^(?:<link\b[^>]*>)+/)?.[0] ?? ''
  return { head: hints, body: html.slice(hints.length) }
}
