import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import { Reveal } from '../lib/motion';
import { PAGE_IMG } from '../data/pages';
import { Minus, Plus, Check, CalendarCheck } from 'lucide-react';
import { Pop } from '../motion';

const TIMES = ['12:00', '12:30', '13:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];
const AREAS = ['Bistro', 'Alfresco Deck', 'Café Bar', 'No preference'];

export default function Book() {
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState('18:30');
  const [area, setArea] = useState('No preference');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); setDone(true); }, 800); };
  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <Seo
        title="Book a Table — Kelly's Hotel Cranbourne"
        description="Reserve your table at Kelly's Hotel Cranbourne. Choose your party size, date, time and preferred area — bistro, deck or café bar. Walk-ins always welcome."
        path="/book"
        image={PAGE_IMG.book}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero eyebrow="Reservations" title="Book a table" intro="A few details and you're set. For groups over 12 or functions, head to our functions enquiry." image={PAGE_IMG.book} crumbs={[{ label: 'Book a Table' }]} />

      <section className="section container-x">
        <div className="mx-auto max-w-2xl">
          {done ? (
            <Reveal>
              <div className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <Pop className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white"><Check size={28} aria-hidden /></Pop>
                <h2 className="mt-4 font-display text-2xl font-semibold text-ink-900">Table requested!</h2>
                <p className="mt-2 max-w-md text-ink-700">
                  We've received your request for <strong>{guests}</strong> at <strong>{time}</strong> in the <strong>{area}</strong>.
                  You'll get a confirmation shortly. (Demo — connects to NowBookIt in production.)
                </p>
                <button onClick={() => setDone(false)} className="btn btn-outline mt-6">Make another booking</button>
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <form onSubmit={submit} className="rounded-2xl border border-sand-300 bg-white p-6 shadow-md md:p-8">
                <div className="mb-6 flex items-center gap-3 text-green-700"><CalendarCheck aria-hidden /><span className="font-display text-xl font-semibold text-ink-900">Your reservation</span></div>

                {/* Guests stepper */}
                <div className="mb-6">
                  <label className="mb-1.5 block text-sm font-semibold text-ink-800">How many guests?</label>
                  <div className="inline-flex items-center overflow-hidden rounded-md border-[1.5px] border-sand-300" role="group" aria-label="Number of guests">
                    <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="flex h-11 w-11 items-center justify-center text-green-700 hover:bg-green-50" aria-label="Fewer guests"><Minus size={18} /></button>
                    <span className="min-w-[56px] text-center font-semibold" aria-live="polite">{guests}</span>
                    <button type="button" onClick={() => setGuests((g) => Math.min(12, g + 1))} className="flex h-11 w-11 items-center justify-center text-green-700 hover:bg-green-50" aria-label="More guests"><Plus size={18} /></button>
                  </div>
                  <p className="mt-1.5 text-xs text-stone-500">Groups of 13+? Please use our <Link to="/functions" className="font-semibold text-green-700 underline">functions enquiry</Link>.</p>
                </div>

                {/* Date */}
                <div className="mb-6">
                  <label htmlFor="b-date" className="mb-1.5 block text-sm font-semibold text-ink-800">Date</label>
                  <input id="b-date" type="date" min={today} defaultValue={today} required className="input max-w-[220px]" />
                </div>

                {/* Time slots */}
                <div className="mb-6">
                  <span className="mb-1.5 block text-sm font-semibold text-ink-800">Time</span>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((t) => (
                      <button type="button" key={t} onClick={() => setTime(t)} aria-pressed={time === t}
                        className={`min-h-[44px] rounded-md border-[1.5px] px-4 text-sm font-semibold transition-colors ${time === t ? 'border-green-600 bg-green-600 text-white' : 'border-sand-300 bg-white text-ink-800 hover:border-green-600'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Area */}
                <div className="mb-6">
                  <label htmlFor="b-area" className="mb-1.5 block text-sm font-semibold text-ink-800">Preferred area</label>
                  <select id="b-area" value={area} onChange={(e) => setArea(e.target.value)} className="input">{AREAS.map((a) => <option key={a}>{a}</option>)}</select>
                </div>

                {/* Contact */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="b-name" className="mb-1.5 block text-sm font-semibold text-ink-800">Name</label>
                    <input id="b-name" required className="input" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="b-phone" className="mb-1.5 block text-sm font-semibold text-ink-800">Phone</label>
                    <input id="b-phone" type="tel" inputMode="tel" required className="input" placeholder="04__ ___ ___" />
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="b-notes" className="mb-1.5 block text-sm font-semibold text-ink-800">Special requests (optional)</label>
                  <textarea id="b-notes" rows={2} className="input" placeholder="High chair, dietary needs, celebration…" />
                </div>

                <button type="submit" disabled={loading} className="btn btn-primary btn-lg mt-6 w-full disabled:opacity-80">{loading ? 'Requesting…' : 'Request Booking'}</button>
                <p className="mt-3 text-center text-xs text-stone-500">Walk-ins always welcome. Bookings confirmed via NowBookIt in production.</p>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
