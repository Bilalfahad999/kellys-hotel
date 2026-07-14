import type { Variants } from 'framer-motion';
import { EASE, DUR, DIST, STAGGER } from './tokens';

/**
 * Reusable Framer Motion variants. Compose these instead of hand-writing
 * initial/animate objects — consistency is what makes the system feel premium.
 * Every consuming component must also honour prefers-reduced-motion (see hooks).
 */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR.base, ease: EASE.warm } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: DIST.md },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE.warm } },
};

export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: DIST.sm },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE.warm } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: DUR.base, ease: EASE.warm } },
};

/** Hero-only: soft blur-in for headlines. Never use on mobile (blur is costly). */
export const blurIn: Variants = {
  hidden: { opacity: 0, y: DIST.sm, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: DUR.slow, ease: EASE.warm } },
};

/** Container that orchestrates staggered children (pair with any *Child below). */
export const staggerContainer = (stagger: number = STAGGER.base, delay: number = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Word/line mask reveal — child of AnimatedText. */
export const maskChild: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: DUR.slow, ease: EASE.warm } },
};

/** Page transition variants (opacity + slight lift, symmetric ease). */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: DIST.sm },
  enter: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE.warm } },
  exit: { opacity: 0, y: -DIST.sm / 2, transition: { duration: DUR.fast, ease: EASE.inOut } },
};
