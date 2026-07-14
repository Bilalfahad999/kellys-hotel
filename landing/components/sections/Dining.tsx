import Reveal from '@/components/Reveal';
import { SPACES } from '@/lib/data';

/**
 * Dining — cards use CSS-based staggered reveals (reliable, compositor-driven,
 * never hides content). GSAP is reserved for the non-destructive parallax in
 * the Beer Garden section.
 */
export default function Dining() {
  return (
    <section id="dining" className="section bg-surface2">
      <div className="container-x">
        <Reveal className="max-w-prose">
          <p className="eyebrow">Signature Dining</p>
          <h2 className="mt-3">Four rooms, one welcome</h2>
          <div className="rule-accent mt-4" />
          <p className="lead mt-5">From a booth in the bistro to a long table on the deck — find your spot at Kelly&apos;s.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPACES.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} as="article" className="group card h-full overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]">
              <div className="relative aspect-[16/11] overflow-hidden">
                <img src={s.img} alt={`${s.title} at Kelly's Hotel`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="chip absolute left-4 top-4">{s.tag}</span>
              </div>
              <div className="p-6">
                <h3>{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.copy}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors group-hover:text-accent-strong">
                  Explore
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a href="#visit" className="btn btn-primary btn-lg">Book a Table</a>
          <a href="#functions" className="btn btn-outline btn-lg">Plan a Function</a>
        </Reveal>
      </div>
    </section>
  );
}
