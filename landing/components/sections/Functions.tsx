import Reveal from '@/components/Reveal';
import { PACKAGES } from '@/lib/data';

export default function Functions() {
  return (
    <section id="functions" className="section bg-primary-dark">
      <div className="container-x">
        <Reveal className="max-w-prose">
          <p className="eyebrow !text-pink">Functions &amp; Events</p>
          <h2 className="mt-3 text-bg">Trusted for celebrations since 1917</h2>
          <p className="lead mt-5 !text-bg/80">From 18ths to EOFY, engagements to wakes — a private room, a clear package, and a family who make it easy.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} as="article">
              <div className="card h-full overflow-hidden">
                <div className="flex items-center justify-between border-b-4 border-secondary bg-surface2 px-6 py-4">
                  <div>
                    <p className="eyebrow !text-secondary">{p.tag}</p>
                    <h3>{p.title}</h3>
                  </div>
                  <span className="font-display text-3xl font-semibold text-accent-strong">{p.price}</span>
                </div>
                <ul className="space-y-3 p-6">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-muted">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--primary))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6L9 17l-5-5" /></svg>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 text-center">
          <a href="#visit" className="btn btn-accent btn-lg">Enquire About a Function</a>
          <p className="mt-4 text-bg/70">Prefer to chat? Call Deb or Peter on <a href="tel:0359961004" className="font-semibold text-pink underline">(03) 5996 1004</a>.</p>
        </Reveal>
      </div>
    </section>
  );
}
