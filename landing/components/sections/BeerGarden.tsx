import Reveal from '@/components/Reveal';
import GsapParallax from '@/components/GsapParallax';
import { IMAGES, GARDEN_FEATURES } from '@/lib/data';

export default function BeerGarden() {
  return (
    <section id="beer-garden" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* GSAP parallax — the background drifts on scroll (non-destructive) */}
        <GsapParallax className="absolute inset-0 -top-[10%] h-[120%]">
          <img src={IMAGES.beerGarden} alt="" className="h-full w-full object-cover" loading="lazy" />
        </GsapParallax>
        <div className="absolute inset-0 bg-gradient-to-r from-heading/85 via-heading/55 to-heading/20" />
      </div>

      <div className="container-x section">
        <Reveal className="max-w-xl">
          <div className="card bg-bg/95 p-8 backdrop-blur md:p-10">
            <p className="eyebrow">The Beer Garden</p>
            <h2 className="mt-3">Our favourite room has no roof</h2>
            <p className="mt-4 text-muted">
              Under a canopy of century-old Chinese Elms on Childers Street, the deck is where
              Cranbourne unwinds — a cold one after work, the footy on the big screen, kids and dogs welcome.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GARDEN_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm font-medium text-text">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6L9 17l-5-5" /></svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="#visit" className="btn btn-primary btn-lg mt-8">Reserve on the Deck</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
