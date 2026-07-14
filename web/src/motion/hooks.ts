import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export { useReducedMotion };

/** True on coarse/touch pointers — used to disable hover-only flourishes. */
export function useIsTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const on = () => setTouch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return touch;
}

/**
 * Convenience flag: should we animate at all?
 * Combines reduced-motion preference into one boolean for guard clauses.
 */
export function useMotionEnabled() {
  return !useReducedMotion();
}
