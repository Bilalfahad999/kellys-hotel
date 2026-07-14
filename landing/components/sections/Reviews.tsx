import Reveal from '@/components/Reveal';
import { REVIEWS } from '@/lib/data';

export default function Reviews() {
  return (
    <section id="reviews" className="section container-x">
      <Reveal className="mx-auto max-w-prose text-center">
        <p className="eyebrow">Guest Reviews</p>
        <h2 className="mt-3">Loved by the locals</h2>
        <p className="mt-3 flex items-center justify-center gap-2 text-muted">
          <span className="tracking-[2px] text-accent">★★★★★</span> 4.6 average across Google &amp; TripAdvisor
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.name} delay={i * 120} as="article">
            <figure className="card h-full p-8">
              <div className="font-display text-5xl leading-[0.5] text-accent" aria-hidden>&ldquo;</div>
              <p className="mt-2 tracking-[2px] text-accent" aria-label="5 out of 5 stars">★★★★★</p>
              <blockquote className="mt-3 !text-lg leading-relaxed text-text">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-bg">{r.name[0]}</span>
                <span>
                  <span className="block text-sm font-semibold text-heading">{r.name}</span>
                  <span className="block text-xs text-subtle">{r.suburb}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
