import { useState, type FormEvent } from 'react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import { Reveal } from '../lib/motion';
import { GIFT_AMOUNTS, PAGE_IMG } from '../data/pages';
import { Check, Gift } from 'lucide-react';

export default function GiftCards() {
  const [amount, setAmount] = useState<number>(100);
  const [custom, setCustom] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const value = custom ? Number(custom) : amount;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 800);
  };

  return (
    <>
      <Seo
        title="Gift Cards — The Perfect Local Gift"
        description="Give the gift of Kelly's Hotel. Digital gift cards from $50, redeemable across the bistro, bar and bottle shop. Delivered by email, valid for three years."
        path="/gift-cards"
        image={PAGE_IMG.giftCards}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="Gift Cards"
        title="Give the gift of Kelly's"
        intro="A meal on the deck, a Sunday roast, a round with mates — the easiest gift for any Cranbourne local."
        image={PAGE_IMG.giftCards}
        crumbs={[{ label: 'Gift Cards' }]}
      />

      <section className="section container-x">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Visual */}
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brass-400 to-brass-600 p-8 text-ink-900 shadow-brass">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-semibold">Kelly's Hotel</span>
                <Gift size={28} aria-hidden />
              </div>
              <p className="mt-1 font-script text-xs uppercase tracking-[0.18em]">Est. 1917 · Cranbourne</p>
              <p className="mt-16 text-sm uppercase tracking-widest opacity-80">Gift value</p>
              <p className="font-display text-5xl font-semibold">${value || 0}</p>
              <p className="mt-6 text-xs opacity-80">Redeemable across bistro, bar &amp; bottle shop · Valid 3 years</p>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-ink-700">
              {['Delivered instantly by email', 'Redeemable in-venue across everything', 'Valid for three years', 'No fees, no fuss'].map((b) => (
                <li key={b} className="flex items-center gap-2"><Check size={16} className="text-green-600" aria-hidden />{b}</li>
              ))}
            </ul>
          </Reveal>

          {/* Purchase form */}
          <Reveal delay={0.1}>
            {done ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white"><Check size={28} aria-hidden /></span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-ink-900">Gift card on its way!</h2>
                <p className="mt-2 max-w-sm text-ink-700">A ${value} gift card has been emailed to your recipient. (Demo — no payment taken.)</p>
                <button onClick={() => setDone(false)} className="btn btn-outline mt-6">Buy another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl border border-sand-300 bg-white p-6 shadow-md md:p-8">
                <h2 className="font-display text-2xl font-semibold text-ink-900">Choose an amount</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {GIFT_AMOUNTS.map((a) => (
                    <button type="button" key={a} onClick={() => { setAmount(a); setCustom(''); }}
                      className={`min-h-[44px] rounded-md border-[1.5px] px-5 font-semibold transition-colors ${!custom && amount === a ? 'border-green-600 bg-green-600 text-white' : 'border-sand-300 bg-white text-ink-800 hover:border-green-600'}`}>
                      ${a}
                    </button>
                  ))}
                </div>
                <div className="mt-4">
                  <label htmlFor="custom" className="mb-1.5 block text-sm font-semibold text-ink-800">Or enter a custom amount</label>
                  <input id="custom" type="number" min={20} max={1000} value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="$" className="input max-w-[200px]" />
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="to" className="mb-1.5 block text-sm font-semibold text-ink-800">Recipient name</label>
                    <input id="to" required className="input" placeholder="Who's it for?" />
                  </div>
                  <div>
                    <label htmlFor="toEmail" className="mb-1.5 block text-sm font-semibold text-ink-800">Recipient email</label>
                    <input id="toEmail" type="email" required inputMode="email" className="input" placeholder="their@email.com" />
                  </div>
                </div>
                <div className="mt-5">
                  <label htmlFor="note" className="mb-1.5 block text-sm font-semibold text-ink-800">Personal message (optional)</label>
                  <textarea id="note" rows={2} className="input" placeholder="Happy birthday! Enjoy a night at Kelly's." />
                </div>
                <div className="mt-5">
                  <label htmlFor="send" className="mb-1.5 block text-sm font-semibold text-ink-800">Delivery date</label>
                  <input id="send" type="date" className="input max-w-[220px]" />
                </div>

                <button type="submit" disabled={loading || !value} className="btn btn-gold btn-lg mt-6 w-full disabled:opacity-80">
                  {loading ? 'Processing…' : `Buy Gift Card — $${value || 0}`}
                </button>
                <p className="mt-3 text-center text-xs text-stone-500">Secure checkout. Demo only — no payment is taken.</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
