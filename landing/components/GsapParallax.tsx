'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * GSAP scroll-scrubbed parallax. Non-destructive: the wrapped media is always
 * visible; GSAP only shifts it on scroll (scrub). If the animation is skipped
 * (reduced-motion) or idle, the media simply sits still — nothing is hidden.
 * GSAP is dynamically imported to keep it out of the initial bundle.
 */
export default function GsapParallax({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.to(el, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }, el);
      ScrollTrigger.refresh();
      cleanup = () => ctx.revert();
    })();

    return () => { cancelled = true; cleanup?.(); };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
