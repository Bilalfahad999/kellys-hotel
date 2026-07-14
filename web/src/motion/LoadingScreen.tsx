import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from './hooks';
import { EASE, DUR } from './tokens';

/**
 * Branded first-load preloader. A warm curtain with the wordmark drawing in,
 * then the panel lifts away to reveal the site. Shows once per session.
 * Reduced-motion: a brief static hold, then instant removal (no big motion).
 */
export default function LoadingScreen() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof sessionStorage === 'undefined') return true;
    return !sessionStorage.getItem('kh-loaded');
  });

  useEffect(() => {
    if (!show) return;
    const done = () => {
      sessionStorage.setItem('kh-loaded', '1');
      setShow(false);
    };
    const t = setTimeout(done, reduce ? 350 : 1600);
    return () => clearTimeout(t);
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-green-800"
          initial={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: reduce ? DUR.fast : DUR.slow, ease: EASE.inOut }}
          aria-hidden
        >
          <div className="text-center">
            <motion.p
              className="font-script text-xs uppercase tracking-[0.3em] text-brass-300"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.base, ease: EASE.warm }}
            >
              Est. 1917
            </motion.p>
            <motion.p
              className="mt-2 font-display text-5xl font-semibold text-cream-50"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DUR.slow, ease: EASE.warm, delay: 0.1 }}
            >
              Kelly's
            </motion.p>
            {!reduce && (
              <motion.span
                className="mx-auto mt-5 block h-0.5 bg-brass-500"
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: DUR.xslow, ease: EASE.warm, delay: 0.15 }}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
