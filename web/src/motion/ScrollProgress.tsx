import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotion } from './hooks';

/**
 * Slim brass reading-progress bar pinned to the top of the viewport.
 * Uses a spring on scrollYProgress for a fluid, weighted feel.
 * Hidden under reduced-motion (decorative, not essential).
 */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-brass-400 to-brass-600"
      style={{ scaleX }}
    />
  );
}
