import { createPortal } from 'react-dom'

/**
 * Static nebula rendered with layered gradients. Used when the device has no
 * canvas rendering or when the user prefers reduced motion. No JS, no animation.
 * Portaled to <body> to escape any transformed ancestor (see WebGpuHero).
 */
export function NebulaFallback() {
  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute left-1/2 top-[38%] size-[80vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[90px] [background:radial-gradient(circle_at_center,rgba(91,140,255,0.28),transparent_60%)]" />
      <div className="absolute left-[62%] top-[30%] size-[55vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-[90px] [background:radial-gradient(circle_at_center,rgba(166,107,255,0.26),transparent_62%)]" />
      <div className="absolute left-[38%] top-[52%] size-[45vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[80px] [background:radial-gradient(circle_at_center,rgba(51,225,214,0.22),transparent_60%)]" />
      <div className="absolute inset-0 bg-grid-faint opacity-[0.15]" />
    </div>,
    document.body,
  )
}
