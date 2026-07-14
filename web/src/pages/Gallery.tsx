import { useEffect, useState } from 'react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Reveal } from '../lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY, PAGE_IMG, type GalleryCat } from '../data/pages';

const CATS: (GalleryCat | 'All')[] = ['All', 'Venue', 'Food', 'Functions', 'Events'];

export default function Gallery() {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const [open, setOpen] = useState<number | null>(null);
  const shown = cat === 'All' ? GALLERY : GALLERY.filter((g) => g.cat === cat);

  // Lightbox keyboard controls.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % shown.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + shown.length) % shown.length));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, shown.length]);

  return (
    <>
      <Seo
        title="Gallery — Inside Kelly's Hotel Cranbourne"
        description="Take a look inside Kelly's Hotel: the bistro, beer garden, functions and events. Photos of Cranbourne's family pub since 1917."
        path="/gallery"
        image={PAGE_IMG.gallery}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero eyebrow="Gallery" title="Have a look around" intro="The rooms, the food and the faces that make Kelly's, Kelly's." image={PAGE_IMG.gallery} crumbs={[{ label: 'Gallery' }]} />

      <section className="section container-x">
        <Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
            {CATS.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? 'bg-green-600 text-white' : 'bg-cream-100 text-ink-700 hover:bg-cream-200'}`}>
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout={!reduce} className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((g, i) => (
              <motion.button
                key={g.src}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setOpen(i)}
                className="group relative aspect-square overflow-hidden rounded-lg"
                aria-label={`View: ${g.alt}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-110" />
                <span className="absolute left-2 top-2 chip chip-price">{g.cat}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-modal flex items-center justify-center bg-ink-900/90 p-4"
            role="dialog" aria-modal="true" aria-label="Image viewer"
            initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20" aria-label="Close" onClick={() => setOpen(null)}><X size={24} /></button>
            <button className="absolute left-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((i) => (i! - 1 + shown.length) % shown.length); }}><ChevronLeft size={26} /></button>
            <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <img src={shown[open].src.replace('w=800', 'w=1400')} alt={shown[open].alt} className="max-h-[80vh] w-full rounded-lg object-contain" />
              <figcaption className="mt-3 text-center text-sm text-cream-100">{shown[open].alt}</figcaption>
            </figure>
            <button className="absolute right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((i) => (i! + 1) % shown.length); }}><ChevronRight size={26} /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <CTABand />
    </>
  );
}
