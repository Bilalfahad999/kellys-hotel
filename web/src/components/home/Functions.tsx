import { Link } from 'react-router-dom';
import { Reveal, RevealGroup, RevealChild } from '../../lib/motion';
import { SectionHeading } from '../../lib/ui';
import { IMAGES } from '../../data/home';
import { Check } from 'lucide-react';

const PACKAGES = [
  {
    tag: 'Celebrations', price: 'From $1,400', img: IMAGES.functions,
    title: 'Birthdays & Occasions',
    points: ['Private room hire', 'Bar tab included', 'Hot finger-food platters', 'Security, linen & staff'],
  },
  {
    tag: 'Corporate & EOFY', price: 'From $2,500', img: IMAGES.corporate,
    title: 'Work Functions',
    points: ['Fri–Sun & weeknight options', 'AV / USB facilities', 'Set catering packages', 'Invoicing available'],
  },
];

export default function Functions() {
  return (
    <section id="functions" className="section bg-green-800 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            invert
            eyebrow="Functions & Events"
            title="Trusted for celebrations since 1917"
            intro="From 18ths to EOFY, wakes to weddings — a room, a package, and a family who make it easy."
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {PACKAGES.map((p) => (
            <RevealChild key={p.title}>
              <article className="group h-full overflow-hidden rounded-xl bg-cream-50 shadow-lg">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={p.img} alt={`${p.title} at Kelly's Hotel`} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-105" />
                  <div className="absolute left-0 top-0 h-1.5 w-full bg-wine-600" />
                  <span className="absolute right-4 top-4 chip chip-price text-sm">{p.price}</span>
                </div>
                <div className="p-6 md:p-8">
                  <p className="eyebrow text-wine-600">{p.tag}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink-900">{p.title}</h3>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-sm text-ink-700">
                        <Check size={16} className="text-green-600 shrink-0" aria-hidden />{pt}
                      </li>
                    ))}
                  </ul>
                  <Link to="/functions" className="btn btn-wine mt-6 w-full">Enquire Now</Link>
                </div>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>

        <Reveal className="mt-8 text-center">
          <p className="text-cream-100">
            Prefer to chat? Call Deb or Peter on{' '}
            <a href="tel:0359961004" className="font-semibold text-brass-300 underline underline-offset-2">(03) 5996 1004</a>
            {' '}— we'll call you back within one business day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
