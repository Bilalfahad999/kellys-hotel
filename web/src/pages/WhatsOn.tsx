import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Reveal, RevealGroup, RevealChild } from '../lib/motion';
import { EVENTS, PAGE_IMG } from '../data/pages';
import { CalendarPlus } from 'lucide-react';

const CATS = ['All', ...Array.from(new Set(EVENTS.map((e) => e.cat)))];

export default function WhatsOn() {
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? EVENTS : EVENTS.filter((e) => e.cat === cat);

  const eventsLd = EVENTS.map((e) => ({
    '@context': 'https://schema.org', '@type': 'Event', name: e.title, startDate: e.date,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: "Kelly's Hotel", address: '38-56 High Street, Cranbourne VIC 3977' },
    description: e.desc,
  }));

  return (
    <>
      <Seo
        title="What's On in Cranbourne — Events at Kelly's Hotel"
        description="Live music, trivia nights, AFL, Sunday roasts and Melbourne Cup at Kelly's Hotel Cranbourne. See what's on and book your table."
        path="/whats-on"
        image={PAGE_IMG.whatsOn}
        jsonLd={[RESTAURANT_LD, ...eventsLd]}
      />
      <PageHero eyebrow="What's On" title="There's always something on" intro="Live sport, trivia, live music and the big race days — here's what's coming up at Kelly's." image={PAGE_IMG.whatsOn} crumbs={[{ label: "What's On" }]} />

      <section className="section container-x">
        <Reveal>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter events">
            {CATS.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? 'bg-green-600 text-white' : 'bg-cream-100 text-ink-700 hover:bg-cream-200'}`}>
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <RevealGroup className="mt-8 space-y-4">
          {list.map((e) => (
            <RevealChild key={e.title}>
              <article className="flex flex-col gap-4 rounded-xl border border-sand-300 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                <div className="flex shrink-0 flex-col items-center justify-center rounded-lg bg-green-600 px-4 py-3 text-cream-50 sm:w-20">
                  <span className="font-display text-2xl font-semibold leading-none">{e.day}</span>
                  <span className="text-xs uppercase tracking-wide">{e.mon}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="chip chip-price">{e.cat}</span>
                  <h2 className="mt-1.5 font-display text-xl font-semibold text-ink-900">{e.title}</h2>
                  <p className="text-sm text-ink-700">{e.desc}</p>
                  <p className="mt-1 text-sm font-semibold text-stone-500">{e.time}</p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <Link to="/book" className="btn btn-primary btn-sm w-full sm:w-auto">Book a Table</Link>
                  <button className="link-arrow text-xs"><CalendarPlus size={15} aria-hidden /> Add to calendar</button>
                </div>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>
      </section>

      <CTABand title="Never miss what's on" text="Join the Kelly's list for events, specials and the big race days — straight to your inbox." primary={{ label: 'Book a Table', to: '/book' }} secondary={{ label: 'Sign Up', to: '/community' }} />
    </>
  );
}
