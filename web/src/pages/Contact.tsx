import { useState, type FormEvent } from 'react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import { Reveal } from '../lib/motion';
import { PAGE_IMG } from '../data/pages';
import { MapPin, Clock, Car, Phone, Check } from 'lucide-react';

const REASONS = ['General enquiry', 'Table booking', 'Function enquiry', 'Feedback', 'Community / sponsorship'];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); setSent(true); }, 700); };

  return (
    <>
      <Seo
        title="Contact & Location — Kelly's Hotel Cranbourne"
        description="Find Kelly's Hotel at 38–56 High Street, Cranbourne VIC. Opening hours, parking, drive-thru, phone (03) 5996 1004 and an online contact form."
        path="/contact"
        image={PAGE_IMG.contact}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero eyebrow="Contact" title="Come say hello" intro="On High Street in the heart of Cranbourne — open seven days, till late." image={PAGE_IMG.contact} crumbs={[{ label: 'Contact' }]} />

      <section className="section container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Details + map */}
          <Reveal>
            <ul className="space-y-5">
              <Row Icon={MapPin} title="Address">38–56 High Street, Cranbourne VIC 3977</Row>
              <Row Icon={Clock} title="Hours">Open 7 days · 10:00am till late</Row>
              <Row Icon={Car} title="Parking & Drive-Thru">Free on-site parking. Drive-thru bottle shop &amp; food off Childers Street.</Row>
              <Row Icon={Phone} title="Phone"><a href="tel:0359961004" className="font-semibold text-green-700 underline underline-offset-2">(03) 5996 1004</a></Row>
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="https://maps.google.com/?q=38-56+High+Street+Cranbourne+VIC+3977" target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto">Get Directions</a>
              <a href="tel:0359961004" className="btn btn-outline w-full sm:w-auto"><Phone size={18} aria-hidden /> Call the Pub</a>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-sand-300 shadow-md">
              <iframe title="Map to Kelly's Hotel, Cranbourne" src="https://maps.google.com/maps?q=38-56%20High%20Street%20Cranbourne%20VIC%203977&t=&z=15&ie=UTF8&iwloc=&output=embed" className="h-[300px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1}>
            {sent ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white"><Check size={28} aria-hidden /></span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-ink-900">Message sent — cheers!</h2>
                <p className="mt-2 max-w-sm text-ink-700">We'll get back to you shortly. For anything urgent, call (03) 5996 1004.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border border-sand-300 bg-white p-6 shadow-md md:p-8">
                <h2 className="font-display text-2xl font-semibold text-ink-900">Send us a message</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold text-ink-800">Name</label>
                    <input id="c-name" required className="input" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-semibold text-ink-800">Email</label>
                    <input id="c-email" type="email" required inputMode="email" className="input" placeholder="you@email.com" />
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="c-reason" className="mb-1.5 block text-sm font-semibold text-ink-800">Reason for contact</label>
                  <select id="c-reason" className="input">{REASONS.map((r) => <option key={r}>{r}</option>)}</select>
                </div>
                <div className="mt-5">
                  <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold text-ink-800">Message</label>
                  <textarea id="c-msg" rows={4} required className="input" placeholder="How can we help?" />
                </div>
                <button type="submit" disabled={loading} className="btn btn-primary btn-lg mt-6 w-full disabled:opacity-80">{loading ? 'Sending…' : 'Send Message'}</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Row({ Icon, title, children }: { Icon: typeof MapPin; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700"><Icon size={18} aria-hidden /></span>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">{title}</p>
        <p className="text-ink-800">{children}</p>
      </div>
    </li>
  );
}
