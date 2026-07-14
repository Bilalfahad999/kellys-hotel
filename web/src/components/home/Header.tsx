import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const NAV = [
  { label: 'Eat & Drink', to: '/eat-drink' },
  { label: 'Menu', to: '/menu' },
  { label: 'Functions', to: '/functions' },
  { label: "What's On", to: '/whats-on' },
  { label: 'Gift Cards', to: '/gift-cards' },
];

const MORE = [
  { label: 'Beer Garden', to: '/beer-garden' },
  { label: 'Café', to: '/cafe' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Community', to: '/community' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];

export default function Header({ transparentTop = false }: { transparentTop?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);

  const solid = scrolled || !transparentTop;

  return (
    <header className={`fixed inset-x-0 top-0 z-header transition-colors duration-300 ${solid ? 'bg-cream-50/90 backdrop-blur border-b border-sand-300 shadow-sm' : 'bg-transparent'}`}>
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Link to="/" className={`leading-none ${solid ? 'text-green-700' : 'text-cream-50'}`}>
          <span className="font-display text-2xl font-semibold">Kelly's</span>
          <span className={`block font-script text-[10px] uppercase tracking-[0.18em] ${solid ? 'text-brass-700' : 'text-brass-300'}`}>
            Est. 1917 · Cranbourne
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to}
              className={({ isActive }) => `group relative text-sm font-medium transition-colors ${solid ? 'text-ink-800 hover:text-green-700' : 'text-cream-50/90 hover:text-white'} ${isActive ? 'text-green-700' : ''}`}>
              {({ isActive }) => (<>
                {n.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brass-500 transition-all duration-200 ease-warm ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </>)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:0359961004" aria-label="Call Kelly's Hotel" className={`hidden sm:inline-flex btn btn-ghost btn-sm ${solid ? '' : '!text-cream-50 hover:!bg-white/10'}`}>
            <Phone size={18} aria-hidden />
          </a>
          <Link to="/book" className="hidden sm:inline-flex btn btn-primary btn-sm">Book a Table</Link>
          <button className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md ${solid ? 'text-green-800' : 'text-cream-50'}`}
            aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-modal lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink-900/50" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-cream-50 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-semibold text-green-700">Kelly's</span>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-800"><X size={26} /></button>
            </div>
            <nav className="mt-6 flex flex-col overflow-y-auto" aria-label="Mobile">
              {[...NAV, ...MORE].map((n) => (
                <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)}
                  className="border-b border-sand-300 py-3 font-display text-xl text-ink-900">
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-auto space-y-3 pt-6">
              <Link to="/book" onClick={() => setOpen(false)} className="btn btn-primary w-full">Book a Table</Link>
              <a href="tel:0359961004" className="btn btn-outline w-full"><Phone size={18} aria-hidden /> (03) 5996 1004</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
