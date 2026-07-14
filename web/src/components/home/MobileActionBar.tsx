import { Link } from 'react-router-dom';
import { CalendarCheck, PartyPopper, ShoppingBag, Phone } from 'lucide-react';

/** Persistent thumb-zone conversion rail (mobile only) — design-system §9/§11. */
const ACTIONS = [
  { label: 'Book', to: '/book', Icon: CalendarCheck },
  { label: 'Enquire', to: '/functions', Icon: PartyPopper },
  { label: 'Order', to: '/menu', Icon: ShoppingBag },
];

export default function MobileActionBar() {
  return (
    <nav aria-label="Quick actions" className="lg:hidden fixed inset-x-0 bottom-0 z-sticky border-t border-green-700 bg-green-800/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-4">
        {ACTIONS.map(({ label, to, Icon }) => (
          <li key={label}>
            <Link to={to} className="flex min-h-[56px] flex-col items-center justify-center gap-1 py-2.5 text-cream-50 active:bg-green-700">
              <Icon size={20} aria-hidden />
              <span className="text-[11px] font-semibold tracking-wide">{label}</span>
            </Link>
          </li>
        ))}
        <li>
          <a href="tel:0359961004" className="flex min-h-[56px] flex-col items-center justify-center gap-1 py-2.5 text-cream-50 active:bg-green-700">
            <Phone size={20} aria-hidden />
            <span className="text-[11px] font-semibold tracking-wide">Call</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
