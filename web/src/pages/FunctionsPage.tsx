import { useState, type FormEvent } from 'react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import { Reveal, RevealGroup, RevealChild } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG } from '../data/pages';
import { IMAGES } from '../data/home';
import { Check, PartyPopper } from 'lucide-react';

const OCCASIONS = ['Birthday', 'Engagement', 'Corporate / EOFY', 'Christmas function', 'Wake', 'Club / Community', 'Other'];

const PACKAGES = [
  { tag: 'Fri–Sun', price: '$2,500', title: 'Weekend Celebration', points: ['Room hire 8pm–12:30am', '$1,000 bar tab', '6 hot finger-food platters', 'Linen, security & staff'] },
  { tag: 'Mon–Thu', price: '$1,400', title: 'Weeknight Function', points: ['Room hire 7:30pm–12am', '$600 bar tab', '4 hot finger-food platters', 'Linen, security & cleaning'] },
];

const PLATTERS = [
  { name: 'Function Platter', price: '$150', desc: 'Stone-baked pizzas + 3 items · 50 pieces' },
  { name: 'Serving Platter', price: '$250', desc: 'Two premium items in bamboo boats · 50 pieces' },
  { name: 'Gluten-Free Platter', price: '$150', desc: 'Three GF items · 50 pieces' },
];

export default function FunctionsPage() {
  return (
    <>
      <Seo
        title="Function Venue Cranbourne — Birthdays, Corporate & Events"
        description="Host your celebration at Kelly's Hotel Cranbourne. Private function room, transparent packages from $1,400, catering platters and a family who make it easy. Enquire online."
        path="/functions"
        image={PAGE_IMG.functions}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="Functions & Events"
        title="Trusted for celebrations since 1917"
        intro="From 18ths to EOFY, engagements to wakes — a private room, a clear package, and a family who make it easy."
        image={PAGE_IMG.functions}
        crumbs={[{ label: 'Functions' }]}
        cta={{ label: 'Enquire Now', to: '/functions#enquire' }}
      />

      {/* Packages */}
      <section className="section container-x">
        <Reveal><SectionHeading eyebrow="Packages" title="Clear pricing, no surprises" intro="What you see is what you pay — the way it should be." /></Reveal>
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {PACKAGES.map((p) => (
            <RevealChild key={p.title}>
              <article className="h-full overflow-hidden rounded-xl border border-sand-300 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b-4 border-wine-600 bg-cream-100 px-6 py-4">
                  <div>
                    <p className="eyebrow text-wine-600">{p.tag}</p>
                    <h3 className="font-display text-2xl font-semibold text-ink-900">{p.title}</h3>
                  </div>
                  <span className="font-display text-3xl font-semibold text-brass-700">{p.price}</span>
                </div>
                <ul className="space-y-3 p-6">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-ink-700"><Check size={18} className="shrink-0 text-green-600" aria-hidden />{pt}</li>
                  ))}
                </ul>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>
        <Reveal className="mt-4"><p className="text-sm text-stone-500">Add a speaker & lighting package for $200. Guests under 26 may require ID verification at booking.</p></Reveal>
      </section>

      {/* Catering */}
      <section className="section bg-cream-100">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Catering" title="Platters made to share" /></Reveal>
          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-3">
            {PLATTERS.map((pl) => (
              <RevealChild key={pl.name}>
                <div className="flex h-full flex-col rounded-xl border border-sand-300 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold text-ink-900">{pl.name}</h3>
                    <span className="chip chip-price">{pl.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-ink-700">{pl.desc}</p>
                </div>
              </RevealChild>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Enquiry form */}
      <EnquirySection />
    </>
  );
}

function EnquirySection() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<Record<string, boolean>>({});

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const required = ['name', 'email', 'phone'];
    const next: Record<string, boolean> = {};
    required.forEach((k) => { if (!String(f.get(k) || '').trim()) next[k] = true; });
    setErr(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 800);
  };

  return (
    <section id="enquire" className="section container-x scroll-mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-wine-600 text-cream-50"><PartyPopper size={22} aria-hidden /></span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">Enquire in 60 seconds</h2>
          <p className="mt-4 text-lg text-ink-700">Tell us a little about your event and Deb or Peter will call you back within one business day.</p>
          <img src={IMAGES.functions} alt="A celebration in the Kelly's Hotel function room" loading="lazy" className="mt-6 hidden aspect-[4/3] w-full rounded-2xl object-cover shadow-lg lg:block" />
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white"><Check size={28} aria-hidden /></span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-ink-900">Enquiry received — thank you!</h3>
              <p className="mt-2 max-w-sm text-ink-700">We'll be in touch within one business day. For anything urgent, call us on (03) 5996 1004.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="rounded-2xl border border-sand-300 bg-white p-6 shadow-md md:p-8">
              <div className="mb-5">
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink-800">Name <span className="text-brass-700">*</span></label>
                <input id="name" name="name" type="text" className={`input ${err.name ? 'border-wine-400' : ''}`} aria-invalid={!!err.name} aria-describedby={err.name ? 'name-e' : undefined} placeholder="Your name" />
                {err.name && <p id="name-e" className="mt-1.5 text-sm text-wine-600">Please enter your name.</p>}
              </div>
              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink-800">Email <span className="text-brass-700">*</span></label>
                  <input id="email" name="email" type="email" inputMode="email" className={`input ${err.email ? 'border-wine-400' : ''}`} aria-invalid={!!err.email} aria-describedby={err.email ? 'email-e' : undefined} placeholder="you@email.com" />
                  {err.email && <p id="email-e" className="mt-1.5 text-sm text-wine-600">Please enter your email.</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink-800">Phone <span className="text-brass-700">*</span></label>
                  <input id="phone" name="phone" type="tel" inputMode="tel" className={`input ${err.phone ? 'border-wine-400' : ''}`} aria-invalid={!!err.phone} aria-describedby={err.phone ? 'phone-e' : undefined} placeholder="04__ ___ ___" />
                  {err.phone && <p id="phone-e" className="mt-1.5 text-sm text-wine-600">Please enter a phone number.</p>}
                </div>
              </div>
              <div className="mb-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="occasion" className="mb-1.5 block text-sm font-semibold text-ink-800">Occasion</label>
                  <select id="occasion" name="occasion" className="input">{OCCASIONS.map((o) => <option key={o}>{o}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-ink-800">Preferred date</label>
                  <input id="date" name="date" type="date" className="input" />
                </div>
              </div>
              <div className="mb-5">
                <label htmlFor="guests" className="mb-1.5 block text-sm font-semibold text-ink-800">Approx. guests</label>
                <input id="guests" name="guests" type="number" min={10} max={200} defaultValue={40} className="input max-w-[140px]" />
              </div>
              <div className="mb-5">
                <label htmlFor="msg" className="mb-1.5 block text-sm font-semibold text-ink-800">Anything else?</label>
                <textarea id="msg" name="msg" rows={3} className="input" placeholder="Tell us about your event…" />
              </div>
              <button type="submit" disabled={loading} className="btn btn-wine btn-lg w-full disabled:opacity-80">
                {loading ? 'Sending…' : 'Send Enquiry'}
              </button>
              <p className="mt-3 text-center text-xs text-stone-500">We reply within one business day. Prefer to talk? Call (03) 5996 1004.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
