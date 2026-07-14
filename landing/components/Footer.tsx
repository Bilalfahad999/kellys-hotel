import { NAV } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-accent bg-primary-dark text-bg">
      <div className="container-x">
        <div className="grid gap-10 py-16 md:grid-cols-3">
          <div>
            <p className="font-script text-xs uppercase tracking-[0.18em] text-pink">Est. 1917</p>
            <p className="mt-1 font-display text-3xl font-semibold">Kelly&apos;s Hotel</p>
            <p className="mt-3 max-w-xs text-sm text-bg/80">Cranbourne&apos;s local for four generations. Pull up a chair.</p>
            <a href="#visit" className="btn btn-accent mt-5 h-10 min-h-0 px-5 text-sm">Book a Table</a>
          </div>

          <div>
            <h4 className="!text-bg text-sm font-semibold uppercase tracking-wide">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="text-bg/80 transition-colors hover:text-pink">{n.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="!text-bg text-sm font-semibold uppercase tracking-wide">Visit</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-bg/80">
              <li>38–56 High Street, Cranbourne VIC 3977</li>
              <li>Open 7 days · 10am till late</li>
              <li><a href="tel:0359961004" className="transition-colors hover:text-pink">(03) 5996 1004</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-bg/60 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Kelly&apos;s Hotel · Liquor Licence 31909150</span>
          <span>Responsible Gambling Code of Conduct · Privacy</span>
        </div>
      </div>
    </footer>
  );
}
