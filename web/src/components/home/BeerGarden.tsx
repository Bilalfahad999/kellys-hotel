import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Reveal } from '../../lib/motion';
import { IMAGES } from '../../data/home';

const FEATURES = ['80 seats under the elms', 'Open late, seven days', 'Big-screen live sport', 'Dog-friendly'];

export default function BeerGarden() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Parallax background */}
      <motion.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-10 h-[116%] -top-[8%]">
        <img src={IMAGES.beerGarden} alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/55 to-ink-900/20" />
      </motion.div>

      <div className="container-x py-24 md:py-32">
        <Reveal className="max-w-xl">
          <div className="rounded-2xl bg-cream-50/95 p-8 shadow-xl backdrop-blur md:p-10">
            <p className="eyebrow">The Beer Garden</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
              Our favourite room has no roof
            </h2>
            <p className="mt-4 text-ink-700">
              Under a canopy of century-old Chinese Elms on Childers Street, the deck is where
              Cranbourne unwinds — a cold one after work, the footy on the big screen, kids and
              dogs welcome.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm font-medium text-ink-800">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <Check size={15} aria-hidden />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/book" className="btn btn-primary btn-lg mt-8">Reserve on the Deck</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
