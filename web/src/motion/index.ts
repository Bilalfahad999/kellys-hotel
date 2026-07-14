/**
 * Kelly's Hotel — Motion System
 * =============================
 * One import surface for the whole motion language.
 *
 * Architecture
 *   tokens.ts        Timing, easing, distance, stagger, springs (source of truth)
 *   variants.ts      Reusable Framer Motion variants (fadeUp, scaleIn, blurIn, …)
 *   hooks.ts         useReducedMotion, useIsTouch, useMotionEnabled
 *   Reveal.tsx       Scroll reveals (Reveal / RevealGroup / RevealChild)
 *   AnimatedText     Word-mask heading reveal
 *   ImageReveal      Curtain + settle image reveal (+ optional parallax)
 *   MotionCard       Hover-lift card (no layout shift)
 *   Magnetic         Cursor-magnet CTA (desktop only)
 *   Pop              Spring confirmation accent
 *   PageTransition   Route cross-fade (inside layout, header/footer persist)
 *   ScrollProgress   Brass reading-progress bar
 *   LoadingScreen    Branded first-load preloader
 *   GsapTimeline     Scroll-scrubbed heritage timeline (GSAP ScrollTrigger)
 *
 * Rules
 *   • Animate transform/opacity only in hot paths → 60fps, GPU-composited.
 *   • Every component degrades to static under prefers-reduced-motion.
 *   • Hover flourishes never fire on touch pointers.
 *   • GSAP is used ONLY for the timeline's scroll-scrub; Framer Motion covers
 *     the rest with a single runtime.
 */

export * from './tokens';
export * from './variants';
export * from './hooks';
export { Reveal, RevealGroup, RevealChild } from './Reveal';
export { default as AnimatedText } from './AnimatedText';
export { default as ImageReveal } from './ImageReveal';
export { default as MotionCard } from './MotionCard';
export { default as Magnetic } from './Magnetic';
export { default as Pop } from './Pop';
export { default as PageTransition } from './PageTransition';
export { default as ScrollProgress } from './ScrollProgress';
export { default as LoadingScreen } from './LoadingScreen';
