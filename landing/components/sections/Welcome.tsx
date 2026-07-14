import Reveal from '@/components/Reveal';
import { IMAGES, STATS } from '@/lib/data';

export default function Welcome() {
  return (
    <section id="welcome" className="section container-x">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Welcome to Kelly&apos;s</p>
          <h2 className="mt-3">A family pub with a hundred-year welcome</h2>
          <p className="lead mt-5 max-w-prose">
            In 1917, Arthur T. Kelly bought a little country hotel and gave it a name — and this town
            a home away from home. Four generations later, the Kelly family still stands behind the bar.
          </p>
          <p className="mt-4 max-w-prose text-muted">
            Pull up a chair for a Sunday roast, a quiet pint on the deck, or a room full of family for
            the big occasion. However you come to Kelly&apos;s, you come as a local.
          </p>
          <p className="mt-6 font-script text-2xl text-primary">— The Kelly Family</p>

          <ul className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8">
            {STATS.map((s) => (
              <li key={s.label} className="text-center">
                <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lg)] ring-1 ring-border">
              <img src={IMAGES.welcome} alt="The beer garden at Kelly's Hotel under mature elms at dusk" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl bg-primary-dark px-5 py-4 text-bg shadow-[var(--shadow-lg)]">
              <p className="font-display text-3xl font-semibold leading-none">1917</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-pink">4 generations</p>
            </div>
            <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-tr-2xl border-r-2 border-t-2 border-accent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
