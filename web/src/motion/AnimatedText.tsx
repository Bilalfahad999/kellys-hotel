import { motion } from 'framer-motion';
import type { ElementType } from 'react';
import { useReducedMotion } from './hooks';
import { maskChild, staggerContainer } from './variants';
import { STAGGER, VIEWPORT } from './tokens';

/**
 * Word-by-word mask reveal for headings — the signature "editorial" entrance.
 * Each word rides up from behind a clipped line. Purely transform-based (60fps).
 * Reduced-motion: renders plain text, no animation.
 *
 * `trigger="mount"` animates on load (hero); `trigger="inView"` on scroll.
 */
export default function AnimatedText({
  text,
  className,
  as = 'span',
  trigger = 'inView',
  delay = 0,
  stagger = STAGGER.tight,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  trigger?: 'mount' | 'inView';
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = (motion as any)[as as string] ?? motion.span;
  const words = text.split(' ');

  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{text}</Tag>;
  }

  const animateProps =
    trigger === 'mount'
      ? { initial: 'hidden' as const, animate: 'show' as const }
      : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: VIEWPORT };

  return (
    <Comp className={className} variants={staggerContainer(stagger, delay)} {...animateProps}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom" aria-hidden={false}>
          <motion.span className="inline-block" variants={maskChild}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
