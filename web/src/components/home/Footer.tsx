import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin } from 'lucide-react';

const COLS = [
  { h: 'Explore', links: [
    { label: 'Eat & Drink', to: '/eat-drink' },
    { label: 'Functions & Events', to: '/functions' },
    { label: "What's On", to: '/whats-on' },
    { label: 'Our Story', to: '/our-story' },
    { label: 'Community', to: '/community' },
  ] },
  { h: 'Services', links: [
    { label: 'Interactive Menu', to: '/menu' },
    { label: 'Beer Garden', to: '/beer-garden' },
    { label: 'Gift Cards', to: '/gift-cards' },
    { label: 'Gallery', to: '/gallery' },
  ] },
];

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-brass-500 bg-green-800 text-cream-50">
      <div className="container-x">
        <div className="grid gap-10 py-16 md:grid-cols-4">
          {/* Brand + CTAs */}
          <div className="md:col-span-1">
            <p className="font-script text-xs uppercase tracking-[0.18em] text-brass-300">Est. 1917</p>
            <p className="mt-1 font-display text-3xl font-semibold">Kelly's Hotel</p>
            <p className="mt-3 max-w-xs text-sm text-cream-100">
              Cranbourne's local for four generations. Pull up a chair.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/book" className="btn btn-gold btn-sm">Book a Table</Link>
              <Link to="/functions" className="btn btn-sm border-brass-300 text-cream-50 hover:bg-white/10">Enquire</Link>
            </div>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-cream-50">Visit</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-100">
              <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brass-300" aria-hidden />38–56 High St, Cranbourne VIC 3977</li>
              <li>Open 7 days · 10am till late</li>
              <li><a href="tel:0359961004" className="hover:text-brass-300">(03) 5996 1004</a></li>
              <li><Link to="/contact" className="hover:text-brass-300">Contact &amp; directions</Link></li>
            </ul>
          </div>

          {/* Explore + Services */}
          {COLS.map((c) => (
            <div key={c.h}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-cream-50">{c.h}</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}><Link to={l.to} className="text-cream-100 hover:text-brass-300">{l.label}</Link></li>
                ))}
              </ul>
              {c.h === 'Services' && (
                <div className="mt-5 flex gap-3">
                  <a href="https://facebook.com" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-700 hover:bg-green-600"><Facebook size={18} /></a>
                  <a href="https://instagram.com" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-700 hover:bg-green-600"><Instagram size={18} /></a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/12 py-6 text-xs text-taupe-400 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Kelly's Hotel · Liquor Licence 31909150</span>
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <Link to="/faqs" className="hover:text-brass-300">FAQs</Link>
            <a href="#top" className="hover:text-brass-300">Responsible Gambling Code of Conduct</a>
            <a href="#top" className="hover:text-brass-300">Privacy</a>
            <a href="#top" className="hover:text-brass-300">Accessibility</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
