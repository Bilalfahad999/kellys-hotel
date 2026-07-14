import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Reveal } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG } from '../data/pages';
import { Coffee, Wine, Clock } from 'lucide-react';

const HIGHLIGHTS = [
  { Icon: Coffee, title: 'Proper coffee', text: 'Locally roasted beans, pulled by baristas who care — from your morning flat white on.' },
  { Icon: Wine, title: 'Local drops', text: 'Wines from Gippsland and the Mornington Peninsula, plus rotating local taps.' },
  { Icon: Clock, title: 'Unhurried', text: 'A relaxed spot to read, work or catch up — no rush, no fuss.' },
];

export default function Cafe() {
  return (
    <>
      <Seo
        title="Café Bar Cranbourne — Coffee, Local Wine & Casual Drinks"
        description="The Café Bar at Kelly's Hotel: locally roasted coffee by day, wines from Gippsland and the Mornington Peninsula by night. Relaxed, casual, all-day."
        path="/cafe"
        image={PAGE_IMG.cafe}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="Café Bar"
        title="Coffee by day, a local drop by night"
        intro="The gentler side of Kelly's — a warm, casual room for a quiet coffee or an easy glass of something local."
        image={PAGE_IMG.cafe}
        crumbs={[{ label: 'Eat & Drink', to: '/eat-drink' }, { label: 'Café' }]}
        cta={{ label: 'Book a Table', to: '/book' }}
      />

      <section className="section container-x">
        <Reveal><SectionHeading eyebrow="The Café" title="Slow down for a bit" intro="Whatever the hour, the café bar is an easy place to land." /></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map(({ Icon, title, text }) => (
            <Reveal key={title}>
              <div className="h-full rounded-xl border border-sand-300 bg-white p-8 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-ink-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand title="Pop in for a coffee" text="No booking needed for the café — but a table's easy to grab if you'd like one." primary={{ label: 'Book a Table', to: '/book' }} secondary={{ label: 'See the Menu', to: '/menu' }} />
    </>
  );
}
