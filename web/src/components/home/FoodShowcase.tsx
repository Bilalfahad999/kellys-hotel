import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Reveal } from '../../lib/motion';
import { SectionHeading, Stars } from '../../lib/ui';
import { DISHES, FOOD_CATS } from '../../data/home';

export default function FoodShowcase() {
  const [cat, setCat] = useState<string>('mains');
  const reduce = useReducedMotion();
  const items = DISHES.filter((d) => d.cat === cat);

  return (
    <section id="food" className="section container-x scroll-mt-20">
      <Reveal>
        <SectionHeading
          eyebrow="From the Kitchen"
          title="Made fresh, served generous"
          intro="Pub fare of the highest standard. Tap a category to explore — then dine in or grab it drive-thru."
        />
      </Reveal>

      {/* Category rail */}
      <Reveal className="mt-8">
        <div role="tablist" aria-label="Menu categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {FOOD_CATS.map((c) => {
            const active = c.id === cat;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 min-h-[44px] ${
                  active ? 'bg-green-600 text-white shadow-sm' : 'bg-cream-100 text-ink-700 hover:bg-cream-200'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      <motion.div layout={!reduce} className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((d) => (
            <motion.article
              key={d.name}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-lg border border-sand-300 bg-white shadow-sm"
            >
              <div className="relative aspect-square overflow-hidden">
                <img src={d.img} alt={d.name} loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-105" />
                {d.fav && <span className="absolute left-2 top-2 chip chip-fav">Favourite</span>}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-medium leading-tight text-ink-900">{d.name}</h3>
                  <span className="font-display font-semibold text-brass-700">{d.price}</span>
                </div>
                {d.diet && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {d.diet.map((x) => <span key={x} className="chip chip-diet">{x}</span>)}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="flex items-center gap-2 text-sm text-ink-700"><Stars /> Loved by 2,500 locals a week</div>
        <div className="flex gap-3">
          <Link to="/book" className="btn btn-primary">Book a Table</Link>
          <Link to="/menu" className="btn btn-wine">Order Drive-Thru</Link>
        </div>
      </Reveal>
    </section>
  );
}
