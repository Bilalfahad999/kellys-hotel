import { Reveal, RevealGroup, RevealChild } from '../../lib/motion';
import { AWARDS } from '../../data/home';

export default function Awards() {
  return (
    <section className="border-y border-sand-300 bg-cream-50 py-14">
      <div className="container-x">
        <Reveal className="text-center">
          <p className="eyebrow">Recognition</p>
        </Reveal>
        <RevealGroup className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {AWARDS.map((a) => (
            <RevealChild key={a.title}>
              <div className="flex flex-col items-center text-center">
                {/* laurel */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B88C9E" strokeWidth="1.5" aria-hidden>
                  <path d="M7 3c-2 3-2 9 1 13M17 3c2 3 2 9-1 13M12 8v12M9 21h6" strokeLinecap="round" />
                </svg>
                <p className="mt-2 font-display text-sm font-semibold text-brass-700">{a.year}</p>
                <p className="font-display text-base font-semibold text-ink-900">{a.title}</p>
                <p className="mt-0.5 text-xs text-stone-500">{a.body}</p>
              </div>
            </RevealChild>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
