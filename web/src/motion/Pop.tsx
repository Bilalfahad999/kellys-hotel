import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from './hooks';
import { SPRING } from './tokens';

/**
 * Spring "pop" for confirmation moments — success checkmarks, added badges.
 * Reduced-motion: appears instantly at rest.
 */
export default function Pop({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  return (
    <motion.span
      className={className}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={SPRING.pop as never}
    >
      {children}
    </motion.span>
  );
}
