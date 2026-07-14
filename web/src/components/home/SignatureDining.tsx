import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealChild } from '../../lib/motion';
import { SectionHeading } from '../../lib/ui';
import { IMAGES } from '../../data/home';

const SPACES = [
  { title: 'The Bistro', img: IMAGES.bistro, copy: 'Chef-led pub classics done properly. The heart of the hotel, seven days a week.', tag: 'Dine In', to: '/menu' },
  { title: 'Café Bar', img: IMAGES.cafeBar, copy: 'Local brews and wines from Gippsland and the Mornington Peninsula, poured with care.', tag: 'Drinks', to: '/cafe' },
  { title: 'Alfresco Deck', img: IMAGES.deck, copy: '80 seats under the Chinese Elms. Open late, dog-friendly, sport on the big screen.', tag: 'Outdoor', to: '/beer-garden' },
];

export default function SignatureDining() {
  return (
    <section id="dining" className="section bg-cream-100 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Signature Dining"
            title="Four rooms, one welcome"
            intro="From a booth in the bistro to a long table on the deck — find your spot at Kelly's."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPACES.map((s) => (
            <RevealChild key={s.title}>
              <Link to={s.to} className="group block h-full overflow-hidden rounded-lg border border-sand-300 bg-white shadow-sm transition-all duration-200 ease-warm hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img src={s.img} alt={`${s.title} at Kelly's Hotel`} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-105" />
                  <span className="absolute left-4 top-4 chip chip-price">{s.tag}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-700">{s.copy}</p>
                  <span className="link-arrow mt-4">
                    Explore
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </div>
              </Link>
            </RevealChild>
          ))}
        </RevealGroup>

        <Reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link to="/menu" className="btn btn-primary btn-lg w-full sm:w-auto">View the Full Menu</Link>
          <Link to="/book" className="btn btn-outline btn-lg w-full sm:w-auto">Book a Table</Link>
        </Reveal>
      </div>
    </section>
  );
}
