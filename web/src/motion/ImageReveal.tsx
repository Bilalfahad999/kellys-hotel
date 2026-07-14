import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotion } from './hooks';
import { EASE, DUR } from './tokens';

/**
 * Premium image reveal: a brass "curtain" wipes away while the image settles
 * from a subtle scale-up. Optional slow parallax on scroll.
 * All transform-based → GPU composited, 60fps. Static when reduced-motion.
 */
export default function ImageReveal({
  src,
  alt,
  className = '',
  rounded = 'rounded-2xl',
  parallax = false,
  ratio = 'aspect-[4/3]',
}: {
  src: string;
  alt: string;
  className?: string;
  rounded?: string;
  parallax?: boolean;
  ratio?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  if (reduce) {
    return (
      <div className={`overflow-hidden ${rounded} ${className}`}>
        <img src={src} alt={alt} loading="lazy" className={`w-full object-cover ${ratio}`} />
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${rounded} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${ratio}`}
        style={parallax ? { y, scale: 1.12 } : undefined}
        initial={{ scale: 1.14 }}
        whileInView={{ scale: parallax ? 1.12 : 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: DUR.xslow, ease: EASE.warm }}
      />
      {/* Curtain wipe */}
      <motion.span
        aria-hidden
        className="absolute inset-0 origin-bottom bg-brass-500"
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: DUR.slow, ease: EASE.inOut }}
      />
    </div>
  );
}
