import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins exactly once for the whole app.
gsap.registerPlugin(ScrollTrigger)

/** Shared easing tuned for entrances: fast out, soft settle. */
export const EASE_OUT = 'power3.out'
export const EASE_EXPO = 'expo.out'

export { gsap, ScrollTrigger }
