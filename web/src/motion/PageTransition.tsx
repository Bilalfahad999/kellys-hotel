import { motion } from 'framer-motion';
import { useLocation, useOutlet } from 'react-router-dom';
import { useReducedMotion } from './hooks';
import { EASE, DUR, DIST } from './tokens';

/**
 * Route transition. Sits INSIDE the persistent layout (around the outlet) so
 * the header/footer never remount — only page content animates.
 *
 * Implementation note: we key a motion element by pathname so React remounts it
 * on navigation (clean enter animation), rather than AnimatePresence + useOutlet,
 * which suffers the well-known "frozen outlet" desync (content lags one nav
 * behind). This keying pattern renders synchronously with the current location,
 * so page and route are always in sync. Reduced-motion → instant swap.
 */
export default function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();

  if (reduce) return <>{outlet}</>;

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: DIST.sm }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.base, ease: EASE.warm }}
    >
      {outlet}
    </motion.div>
  );
}
