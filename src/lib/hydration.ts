/**
 * True while the app takes over a page the build already rendered to HTML
 * (see src/main.tsx). That page is on screen before any JavaScript runs, so
 * entrance animations for what is already visible are skipped: hiding it and
 * fading it back in would make it blink. Ends at the first navigation to
 * another page (src/main.tsx), so later pages animate as usual. React
 * hydrates a page in several passes, so no single effect marks its end.
 */
let hydrating = false

export function startHydration() {
  hydrating = true
}

export function endHydration() {
  hydrating = false
}

export function isHydrating() {
  return hydrating
}

/** Whether an element is at least partly inside the viewport right now. */
export function isInViewport(element: Element) {
  const rect = element.getBoundingClientRect()
  return rect.bottom > 0 && rect.top < window.innerHeight
}
