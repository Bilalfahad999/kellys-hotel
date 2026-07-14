import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { Reveal } from '../../lib/motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setState('loading');
    setTimeout(() => setState('done'), 700); // stand-in for API call
  };

  return (
    <section id="newsletter" className="bg-green-700 scroll-mt-20">
      <div className="container-x py-16 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-script text-xs uppercase tracking-[0.18em] text-brass-300">Stay in the loop</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-cream-50 sm:text-4xl">
            Specials, events &amp; a little something for your birthday
          </h2>
          <p className="mt-3 text-cream-100">
            Join the Kelly's list. Good things, once a fortnight — never spam.
          </p>

          {state === 'done' ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-md bg-green-600 px-6 py-4 text-cream-50">
              <Check className="text-brass-300" aria-hidden /> You're in — welcome to the family.
            </div>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="nl-email" className="sr-only">Email address</label>
              <input
                id="nl-email"
                type="email"
                inputMode="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="input flex-1 border-transparent"
              />
              <button type="submit" disabled={state === 'loading'} className="btn btn-gold btn-lg shrink-0 disabled:opacity-80">
                {state === 'loading' ? 'Signing up…' : 'Sign Up'}
              </button>
            </form>
          )}
          <p className="mt-3 text-xs text-cream-100/70">
            By subscribing you agree to our privacy policy. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
