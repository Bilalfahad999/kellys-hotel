import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from './hooks';
import { EASE, DUR } from './tokens';

/**
 * Canonical hover-lift card. Elevates and lifts on hover — elevation + transform
 * only, so it never reflows the layout (design-system rule: no size-shifting hover).
 * On touch devices whileHover simply never fires. Reduced-motion → no transform.
 */
export default function MotionCard({
  children,
  className = '',
  lift = 6,
  as = 'article',
}: {
  children: ReactNode;
  className?: string;
  lift?: number;
  as?: 'article' | 'div' | 'li';
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Comp
      className={className}
      initial={{ boxShadow: '0 1px 3px 0 rgba(33,30,24,.08)' }}
      whileHover={{ y: -lift, boxShadow: '0 12px 24px -6px rgba(33,30,24,.14)' }}
      whileTap={{ y: -lift / 2 }}
      transition={{ duration: DUR.fast, ease: EASE.out }}
    >
      {children}
    </Comp>
  );
}
