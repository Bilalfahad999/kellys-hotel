import { useEffect, useState } from 'react';
import { useReducedMotion, motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal } from '../../lib/motion';
import { SectionHeading, Stars } from '../../lib/ui';
import { REVIEWS } from '../../data/home';

export default function Reviews() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const n = REVIEWS.length;
  const go = (d: number) => setI((p) => (p + d + n) % n);

  // Auto-advance, pausable via reduced-motion.
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((p) => (p + 1) % n), 6000);
    return () => clearInterval(t);
  }, [reduce, n]);

  const r = REVIEWS[i];

  return (
    <section className="section container-x scroll-mt-20">
      <Reveal className="text-center">
        <SectionHeading align="center" eyebrow="Guest Reviews" title="Loved by the locals" />
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-ink-700">
          <Stars /> <span className="font-semibold">4.6</span> average across Google &amp; TripAdvisor
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-10 max-w-3xl">
        <div className="relative rounded-2xl bg-cream-100 p-8 md:p-12">
          <Quote className="text-brass-400" size={40} aria-hidden />
          <div className="min-h-[132px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="mt-2"
              >
                <p className="font-display text-xl leading-relaxed text-ink-800 md:text-2xl">"{r.text}"</p>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-600 font-display text-lg font-semibold text-white">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink-900">{r.name}</span>
                    <span className="block text-xs text-stone-500">{r.suburb} · via {r.source}</span>
                  </span>
                  <span className="ml-auto"><Stars /></span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Choose review">
              {REVIEWS.map((_, idx) => (
                <button key={idx} onClick={() => setI(idx)} aria-label={`Review ${idx + 1}`} aria-selected={idx === i}
                  className={`h-2.5 rounded-full transition-all ${idx === i ? 'w-6 bg-green-600' : 'w-2.5 bg-sand-300'}`} />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous review" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand-300 bg-white text-ink-800 hover:bg-cream-50">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => go(1)} aria-label="Next review" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand-300 bg-white text-ink-800 hover:bg-cream-50">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
