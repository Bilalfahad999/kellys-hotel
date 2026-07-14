import { IMAGES } from '@/lib/data';

/**
 * Hero — server-rendered. Entrance animation is pure CSS (Tailwind `animate-*`
 * with staggered animation-delay), so it works with zero client JS.
 */
export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-28 pt-32 md:justify-center md:pb-24">
      {/* Background media */}
      <div className="absolute inset-0 -z-10">
        <img src={IMAGES.heroPoster} alt="" className="h-full w-full animate-zoom-in object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-t from-heading/90 via-heading/45 to-heading/40" />
        <div className="absolute inset-0 bg-primary-dark/25 mix-blend-multiply" />
      </div>

      <div className="container-x max-w-2xl">
        <p className="animate-fade-up font-script text-sm uppercase tracking-[0.22em] text-pink [animation-delay:150ms]">
          Est. 1917 · Cranbourne
        </p>
        <h1
          className="mt-4 animate-fade-up text-[length:var(--fs-hero)] leading-[1.05] text-bg [animation-delay:300ms]"
          style={{ letterSpacing: '-0.02em' }}
        >
          Cranbourne&apos;s local,
          <br />
          <span className="text-accent">since 1917.</span>
        </h1>
        <p className="mt-5 max-w-lg animate-fade-up text-lg text-bg/90 [animation-delay:450ms]">
          Four generations of family welcome. A bistro, a bar and a beer garden under the old elms —
          serving 2,500 locals every week.
        </p>
        <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:600ms] sm:flex-row">
          <a href="#visit" className="btn btn-accent btn-lg">Book a Table</a>
          <a href="#dining" className="btn btn-ondark btn-lg">Explore the Menu</a>
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#welcome" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-bg/80 md:flex">
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <svg className="animate-float" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>
  );
}
