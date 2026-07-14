import { Link } from 'react-router-dom';
import { Reveal } from '../../lib/motion';
import { Eyebrow } from '../../lib/ui';
import { IMAGES } from '../../data/home';

export default function Welcome() {
  return (
    <section id="welcome" className="section container-x scroll-mt-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <Eyebrow>Welcome to Kelly's</Eyebrow>
          <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-ink-900">
            A family pub with a hundred-year welcome
          </h2>
          <p className="mt-5 max-w-prose text-lg text-ink-700">
            In 1917, Arthur T. Kelly bought a little country hotel and gave it a name — and this
            town a home away from home. Four generations later, the Kelly family still stands
            behind the bar.
          </p>
          <p className="mt-4 max-w-prose text-ink-700">
            Pull up a chair for a Sunday roast, a quiet pint on the deck, or a room full of family
            for the big occasion. However you come to Kelly's, you come as a local.
          </p>
          <p className="mt-6 font-script text-2xl text-green-700">— The Kelly Family</p>
          <Link to="/our-story" className="link-arrow mt-6">
            Read our story
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-sand-300">
              <img
                src={IMAGES.welcome}
                alt="The Kelly's Hotel beer garden under mature elm trees at dusk"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-xl bg-green-700 px-5 py-4 text-cream-50 shadow-lg">
              <p className="font-display text-3xl font-semibold leading-none">1917</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-brass-300">4 generations</p>
            </div>
            <div className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-tr-2xl border-r-2 border-t-2 border-brass-500" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
