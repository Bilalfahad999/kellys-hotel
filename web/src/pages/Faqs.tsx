import { useMemo, useState } from 'react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import FaqAccordion from '../components/FaqAccordion';
import { Reveal } from '../lib/motion';
import { FAQ_GROUPS, PAGE_IMG } from '../data/pages';
import { Search } from 'lucide-react';

export default function Faqs() {
  const [q, setQ] = useState('');

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return FAQ_GROUPS;
    return FAQ_GROUPS
      .map((g) => ({ ...g, items: g.items.filter((it) => (it.q + it.a).toLowerCase().includes(term)) }))
      .filter((g) => g.items.length > 0);
  }, [q]);

  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((it) => ({
      '@type': 'Question', name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };

  return (
    <>
      <Seo
        title="FAQs — Parking, Bookings, Functions & More"
        description="Answers to common questions about Kelly's Hotel Cranbourne: parking, opening hours, bookings, dietary options, functions and gift cards."
        path="/faqs"
        image={PAGE_IMG.contact}
        jsonLd={[RESTAURANT_LD, faqLd]}
      />
      <PageHero eyebrow="Help & FAQs" title="Good to know" intro="The things people ask us most. Can't find your answer? We're only a phone call away." image={PAGE_IMG.contact} crumbs={[{ label: 'FAQs' }]} />

      <section className="section container-x">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="relative">
              <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" aria-hidden />
              <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
              <input id="faq-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" className="input !pl-12" />
            </div>
          </Reveal>

          <div className="mt-10 space-y-10">
            {groups.length === 0 && <p className="text-ink-700">No results for "{q}". Try a different word, or call us on (03) 5996 1004.</p>}
            {groups.map((g) => (
              <Reveal key={g.group}>
                <h2 className="mb-4 font-display text-2xl font-semibold text-ink-900">{g.group}</h2>
                <FaqAccordion items={g.items} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand title="Still have a question?" text="Give us a call or send a message — we're happy to help." primary={{ label: 'Contact Us', to: '/contact' }} secondary={{ label: 'Book a Table', to: '/book' }} />
    </>
  );
}
