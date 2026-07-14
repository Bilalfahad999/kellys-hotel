'use client';

import { useState, type FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setState('loading');
    setTimeout(() => setState('done'), 700);
  };

  return (
    <section id="visit" className="bg-primary-strong">
      <div className="container-x section text-center">
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow !text-pink">Stay in the loop</p>
          <h2 className="mt-3 text-bg">Specials, events &amp; a little something for your birthday</h2>
          <p className="mt-3 text-bg/80">Join the Kelly&apos;s list. Good things, once a fortnight — never spam.</p>

          {state === 'done' ? (
            <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-4 text-bg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
              You&apos;re in — welcome to the family.
            </p>
          ) : (
            <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="nl" className="sr-only">Email address</label>
              <input id="nl" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="input flex-1 border-transparent" />
              <button type="submit" disabled={state === 'loading'} className="btn btn-accent btn-lg shrink-0 disabled:opacity-80">
                {state === 'loading' ? 'Signing up…' : 'Sign Up'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
