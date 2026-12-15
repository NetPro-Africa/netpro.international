import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** False in the build-time render and while hydrating it, true after. Use it
 * for anything that can only exist in the browser (portals, canvas). */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}
