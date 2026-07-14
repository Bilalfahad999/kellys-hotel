/**
 * Motion tokens — the single source of truth for the Kelly's Hotel motion system.
 * Everything animated in the app pulls timing, easing, distance and stagger from
 * here so motion feels like one hand drew it. Keep values calm and consistent.
 *
 * Performance contract: only `transform` and `opacity` are animated in hot paths
 * (60fps, GPU-composited). `filter: blur` is used sparingly and never on mobile.
 */

// Signature easings. `warm` is our house ease-out — gentle arrival, no bounce.
export const EASE = {
  warm: [0.22, 1, 0.36, 1], // primary ease-out (arrivals, reveals)
  out: [0.16, 1, 0.3, 1], // sharper ease-out (UI, small elements)
  inOut: [0.65, 0, 0.35, 1], // symmetric (page transitions, sliders)
} as const;

// CSS-string equivalents (for GSAP / raw CSS where an array won't do).
export const EASE_CSS = {
  warm: 'cubic-bezier(0.22, 1, 0.36, 1)',
  out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

// Durations in seconds. Micro-interactions stay under 0.3s; reveals 0.5–0.8s.
export const DUR = {
  fast: 0.2,
  base: 0.5,
  slow: 0.8,
  xslow: 1.1,
} as const;

// Travel distances in px. Small and tasteful — premium motion is restrained.
export const DIST = {
  sm: 12,
  md: 24,
  lg: 48,
} as const;

// Stagger steps in seconds for orchestrated groups.
export const STAGGER = {
  tight: 0.06,
  base: 0.1,
  loose: 0.16,
} as const;

// Shared viewport config for scroll reveals — fire once, a touch before in-view.
export const VIEWPORT = { once: true, margin: '-80px 0px -80px 0px' } as const;

// Spring presets for interactive/physical motion (buttons, checkmarks, drags).
export const SPRING = {
  soft: { type: 'spring', stiffness: 200, damping: 26, mass: 0.9 },
  snappy: { type: 'spring', stiffness: 420, damping: 32 },
  pop: { type: 'spring', stiffness: 500, damping: 18, mass: 0.7 },
} as const;
