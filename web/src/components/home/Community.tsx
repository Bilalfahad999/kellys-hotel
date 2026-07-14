import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Reveal } from '../../lib/motion';
import { SectionHeading } from '../../lib/ui';
import { COMMUNITY_PARTNERS } from '../../data/home';

const STATS = [
  { to: 2500, suffix: '+', label: 'locals a week' },
  { to: 108, suffix: ' yrs', label: 'of family welcome' },
  { to: 4, suffix: '', label: 'generations' },
];

function useCountUp(to: number, run: boolean, reduce: boolean) {
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!run || reduce) { setV(to); return; }
    let raf = 0; const start = performance.now(); const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to, reduce]);
  return v;
}

function Stat({ to, suffix, label, run, reduce }: { to: number; suffix: string; label: string; run: boolean; reduce: boolean }) {
  const v = useCountUp(to, run, reduce);
  return (
    <div className="text-center">
      <p className="font-display text-4xl font-semibold text-green-700 sm:text-5xl">
        {v.toLocaleString()}{suffix}
      </p>
      <p className="mt-1 text-sm text-ink-700">{label}</p>
    </div>
  );
}

export default function Community() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun(true), { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, []);

  return (
    <section id="community" className="section bg-cream-100 scroll-mt-20">
      <div className="container-x">
        <Reveal className="text-center">
          <SectionHeading align="center" eyebrow="Our Community" title="More than a pub — a part of the town" />
          <p className="mx-auto mt-4 max-w-prose text-ink-700">
            We pour the after-match beers, host the fundraisers, and sponsor the local sides. When
            Cranbourne celebrates, Kelly's is where it happens.
          </p>
        </Reveal>

        <div ref={ref} className="mt-12 grid grid-cols-3 gap-6 border-y border-sand-300 py-10">
          {STATS.map((s) => <Stat key={s.label} {...s} run={run} reduce={reduce} />)}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-xs uppercase tracking-widest text-stone-500">Proudly supporting</p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {COMMUNITY_PARTNERS.map((p) => (
              <li key={p} className="font-display text-lg text-ink-800/70">{p}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
