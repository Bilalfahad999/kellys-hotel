import { motion, type Variants } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';
import { useReducedMotion } from './hooks';
import { fadeUp, scaleIn, fadeIn, fadeUpSm, staggerContainer } from './variants';
import { VIEWPORT } from './tokens';

type Preset = 'fadeUp' | 'fadeUpSm' | 'fadeIn' | 'scaleIn';
const PRESETS: Record<Preset, Variants> = { fadeUp, fadeUpSm, fadeIn, scaleIn };

/**
 * Scroll-reveal primitive. Fires once when scrolled into view.
 * Renders fully static (no transform/opacity) when reduced-motion is on.
 */
export function Reveal({
  children, className, preset = 'fadeUp', delay = 0, as = 'div',
}: {
  children: ReactNode;
  className?: string;
  preset?: Preset;
  delay?: number;
  as?: ElementType;
}) {
  const reduce = useReducedMotion();
  const Comp = (motion as any)[as as string] ?? motion.div;
  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }
  const base = PRESETS[preset];
  const variants: Variants = delay
    ? { hidden: base.hidden, show: { ...(base.show as object), transition: { ...(base.show as any).transition, delay } } }
    : base;
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={variants}>
      {children}
    </Comp>
  );
}

/** Staggered group. Children should be <RevealChild>. */
export function RevealGroup({
  children, className, stagger, delay, as = 'div',
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: ElementType;
}) {
  const reduce = useReducedMotion();
  const Comp = (motion as any)[as as string] ?? motion.div;
  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={VIEWPORT} variants={staggerContainer(stagger, delay)}>
      {children}
    </Comp>
  );
}

export function RevealChild({
  children, className, preset = 'fadeUp', as = 'div',
}: {
  children: ReactNode;
  className?: string;
  preset?: Preset;
  as?: ElementType;
}) {
  const reduce = useReducedMotion();
  const Comp = (motion as any)[as as string] ?? motion.div;
  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }
  return <Comp className={className} variants={PRESETS[preset]}>{children}</Comp>;
}
