/**
 * Backward-compatibility surface for the motion system.
 *
 * The canonical implementation lives in `src/motion/` (tokens → variants →
 * components). This module simply re-exports the primitives so existing
 * `../lib/motion` imports keep working. Prefer importing from `../motion`
 * (or `../../motion`) directly in new code.
 */
export { Reveal, RevealGroup, RevealChild } from '../motion';
import { EASE } from '../motion';

/** @deprecated Import `EASE.warm` from `../motion` instead. */
export const EASE_WARM = EASE.warm;
