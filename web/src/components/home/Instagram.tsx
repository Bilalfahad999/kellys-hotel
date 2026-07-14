import { Instagram as IgIcon, Heart } from 'lucide-react';
import { Reveal, RevealGroup, RevealChild } from '../../lib/motion';
import { INSTAGRAM } from '../../data/home';

export default function InstagramFeed() {
  return (
    <section className="section container-x scroll-mt-20">
      <Reveal className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="eyebrow">Follow Along</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink-900">@kellyshotel</h2>
        </div>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <IgIcon size={18} aria-hidden /> Follow us
        </a>
      </Reveal>

      <RevealGroup className="mt-8 grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
        {INSTAGRAM.map((src, idx) => (
          <RevealChild key={idx}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-lg" aria-label="View Instagram post">
              <img src={src} alt="Recent post from Kelly's Hotel Instagram" loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-warm group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-green-900/0 text-cream-50 opacity-0 transition-all duration-200 group-hover:bg-green-900/40 group-hover:opacity-100">
                <Heart size={22} aria-hidden />
              </span>
            </a>
          </RevealChild>
        ))}
      </RevealGroup>
    </section>
  );
}
