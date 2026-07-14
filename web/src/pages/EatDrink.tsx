import { Link } from 'react-router-dom';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Reveal, RevealGroup, RevealChild } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG } from '../data/pages';
import { IMAGES } from '../data/home';

const SPACES = [
  { title: 'The Bistro', img: IMAGES.bistro, copy: 'Chef-led pub classics, seven days a week — the heart of the hotel.', to: '/menu', cta: 'View Menu' },
  { title: 'Café Bar', img: IMAGES.cafeBar, copy: 'Coffee by day, local wine by night. Casual and unhurried.', to: '/cafe', cta: 'Explore the Café' },
  { title: 'Alfresco Deck', img: IMAGES.deck, copy: '80 seats under the Chinese Elms — open late, dog-friendly, sport on the big screen.', to: '/beer-garden', cta: 'See the Beer Garden' },
  { title: 'Sports Bar', img: PAGE_IMG.whatsOn, copy: 'Every game on every screen, cold beer on tap and a friendly crowd.', to: '/whats-on', cta: "What's On" },
];

export default function EatDrink() {
  return (
    <>
      <Seo
        title="Eat & Drink in Cranbourne — Bistro, Café Bar & Beer Garden"
        description="Dine at Kelly's Hotel Cranbourne: chef-led bistro, café bar with local wines, an 80-seat beer garden and a lively sports bar. Book a table today."
        path="/eat-drink"
        image={PAGE_IMG.eatDrink}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="Eat & Drink"
        title="Four rooms, one warm welcome"
        intro="However you like to eat and drink, there's a corner of Kelly's for you — from a booth in the bistro to a long table on the deck."
        image={PAGE_IMG.eatDrink}
        crumbs={[{ label: 'Eat & Drink' }]}
        cta={{ label: 'Book a Table', to: '/book' }}
      />

      <section className="section container-x">
        <Reveal>
          <SectionHeading eyebrow="Our Spaces" title="Where would you like to sit?" intro="Each space has its own mood — all share the same kitchen and the same welcome." />
        </Reveal>
        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2">
          {SPACES.map((s) => (
            <RevealChild key={s.title}>
              <article className="group h-full overflow-hidden rounded-xl border border-sand-300 bg-white shadow-sm transition-all duration-200 ease-warm hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={s.img} alt={`${s.title} at Kelly's Hotel`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-105" />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-2xl font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-ink-700">{s.copy}</p>
                  <Link to={s.to} className="link-arrow mt-4">
                    {s.cta}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </Link>
                </div>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>
      </section>

      <CTABand />
    </>
  );
}
