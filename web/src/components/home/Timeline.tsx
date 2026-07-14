import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../lib/motion';
import { SectionHeading } from '../../lib/ui';
import { TIMELINE } from '../../data/home';

/**
 * Heritage timeline with a GSAP ScrollTrigger scrub — the brass line "draws"
 * itself as you scroll, milestones settling in on cue. This is the one place
 * GSAP earns its keep: frame-accurate scroll-scrubbing tied to progress.
 *
 * GSAP is loaded via dynamic import so it stays out of the initial bundle and
 * only downloads after mount (this section is below the fold). Fully static and
 * legible under prefers-reduced-motion.
 */
export default function Timeline() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !scope.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        gsap.set(el.querySelectorAll('.tl-line-h'), { scaleX: 1 });
        gsap.set(el.querySelectorAll('.tl-line-v'), { scaleY: 1 });
        return;
      }

      const ctx = gsap.context(() => {
        gsap.to('.tl-line-h', {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 65%', end: 'bottom 60%', scrub: 0.5 },
        });
        gsap.to('.tl-line-v', {
          scaleY: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 72%', scrub: 0.5 },
        });
        gsap.utils.toArray<HTMLElement>('.tl-node').forEach((node) => {
          gsap.from(node, {
            autoAlpha: 0, y: 24, duration: 0.55, ease: 'power3.out',
            scrollTrigger: { trigger: node, start: 'top 88%' },
          });
        });
      }, el);
      cleanup = () => ctx.revert();
    })();

    return () => { cancelled = true; cleanup?.(); };
  }, []);

  return (
    <section id="timeline" className="section container-x scroll-mt-20">
      <Reveal>
        <SectionHeading
          eyebrow="Our Story"
          title="A hundred years, four generations"
          intro="From a country motor-club hotel to Cranbourne's living room — the short version."
        />
      </Reveal>

      <div ref={scope} className="mt-12">
        {/* Desktop: horizontal, scrubbed line */}
        <div className="relative hidden md:block">
          <div className="absolute left-0 right-0 top-[42px] h-0.5 bg-sand-300" />
          <div className="tl-line-h absolute left-0 right-0 top-[42px] h-0.5 origin-left bg-brass-500" style={{ transform: 'scaleX(0)' }} />
          <ol className="relative grid grid-cols-5 gap-4">
            {TIMELINE.map((m) => (
              <li key={m.year} className="tl-node">
                <div className="flex flex-col items-center text-center">
                  <span className="font-display text-2xl font-semibold text-green-700">{m.year}</span>
                  <span className="my-3 h-4 w-4 rounded-full border-2 border-brass-500 bg-cream-50" />
                  <h3 className="font-display text-lg font-semibold text-ink-900">{m.title}</h3>
                  <p className="mt-1 text-sm text-ink-700">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile: vertical, scrubbed spine */}
        <ol className="relative space-y-8 pl-6 md:hidden">
          <div className="absolute bottom-0 left-0 top-0 w-0.5 bg-sand-300" />
          <div className="tl-line-v absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-brass-500" style={{ transform: 'scaleY(0)' }} />
          {TIMELINE.map((m) => (
            <li key={m.year} className="tl-node relative">
              <span className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-brass-500 bg-cream-50" />
              <span className="font-display text-xl font-semibold text-green-700">{m.year}</span>
              <h3 className="font-display text-lg font-semibold text-ink-900">{m.title}</h3>
              <p className="mt-1 text-sm text-ink-700">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <Reveal className="mt-10">
        <Link to="/our-story" className="link-arrow">
          Read our full story
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </Reveal>
    </section>
  );
}
