'use client';

import { useEffect, useState } from 'react';
import { NAV } from '@/lib/data';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const solid = scrolled;

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${solid ? 'bg-bg/90 backdrop-blur border-b border-border shadow-[var(--shadow-sm)]' : 'bg-transparent'}`}>
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <a href="#top" className="leading-none">
          <span className={`font-display text-2xl font-semibold ${solid ? 'text-primary-strong' : 'text-bg'}`}>Kelly&apos;s</span>
          <span className={`block font-script text-[10px] uppercase tracking-[0.18em] ${solid ? 'text-accent-strong' : 'text-pink'}`}>Est. 1917 · Cranbourne</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={`group relative text-sm font-medium transition-colors ${solid ? 'text-text hover:text-primary' : 'text-bg/90 hover:text-white'}`}>
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#visit" className="btn btn-primary hidden h-9 min-h-0 px-4 text-sm sm:inline-flex">Book a Table</a>
          <button className={`inline-flex h-11 w-11 items-center justify-center rounded-md lg:hidden ${solid ? 'text-primary-dark' : 'text-bg'}`} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-heading/50" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-bg p-6 shadow-[var(--shadow-lg)]">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-semibold text-primary-strong">Kelly&apos;s</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center text-text">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <nav className="mt-6 flex flex-col" aria-label="Mobile">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-border py-3 font-display text-xl text-heading">{n.label}</a>
              ))}
            </nav>
            <a href="#visit" onClick={() => setOpen(false)} className="btn btn-primary mt-auto">Book a Table</a>
          </div>
        </div>
      )}
    </header>
  );
}
