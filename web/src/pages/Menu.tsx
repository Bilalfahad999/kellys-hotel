import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Info } from 'lucide-react';
import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import { Reveal } from '../lib/motion';
import { MENU, DIET_LEGEND, PAGE_IMG } from '../data/pages';

export default function Menu() {
  const [diet, setDiet] = useState<string | null>(null);
  const [active, setActive] = useState(MENU[0].id);

  // Scroll-spy: highlight the category in view.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    MENU.forEach((s) => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const menuLd = {
    '@context': 'https://schema.org', '@type': 'Menu', name: "Kelly's Hotel Menu",
    hasMenuSection: MENU.map((s) => ({
      '@type': 'MenuSection', name: s.title,
      hasMenuItem: s.items.map((i) => ({ '@type': 'MenuItem', name: i.name, description: i.desc, offers: { '@type': 'Offer', price: i.price.replace('$', ''), priceCurrency: 'AUD' } })),
    })),
  };

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Seo
        title="Menu — Bistro, Grill, Kids' & Sweets"
        description="The full menu at Kelly's Hotel Cranbourne: share plates, bistro mains, grill, a dedicated kids' menu and desserts. Gluten-free and vegetarian options available."
        path="/menu"
        image={PAGE_IMG.menu}
        jsonLd={[RESTAURANT_LD, menuLd]}
      />
      <PageHero
        eyebrow="The Menu"
        title="Made fresh, served generous"
        intro="Pub fare of the highest standard — the kind that keeps 2,500 locals coming back every week."
        image={PAGE_IMG.menu}
        crumbs={[{ label: 'Eat & Drink', to: '/eat-drink' }, { label: 'Menu' }]}
        cta={{ label: 'Book a Table', to: '/book' }}
      />

      {/* Sticky category rail */}
      <div className="sticky top-[76px] z-sticky border-b border-sand-300 bg-cream-50/95 backdrop-blur">
        <div className="container-x">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-3">
            {MENU.map((s) => (
              <button key={s.id} onClick={() => jump(s.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors min-h-[40px] ${active === s.id ? 'bg-green-600 text-white shadow-sm' : 'bg-cream-100 text-ink-700 hover:bg-cream-200'}`}>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section container-x">
        {/* Dietary filter */}
        <Reveal className="mb-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-sm font-semibold uppercase tracking-wide text-stone-500">Dietary</span>
          <FilterPill active={diet === null} onClick={() => setDiet(null)}>All dishes</FilterPill>
          {DIET_LEGEND.map((d) => (
            <FilterPill key={d.code} active={diet === d.code} onClick={() => setDiet(diet === d.code ? null : d.code)}>
              {d.label}
            </FilterPill>
          ))}
        </Reveal>

        <div className="space-y-8">
          {MENU.map((section, idx) => {
            const items = diet ? section.items.filter((i) => i.diet?.includes(diet)) : section.items;
            return (
              <Reveal key={section.id}>
                <div id={section.id} className="scroll-mt-40 overflow-hidden rounded-2xl border border-sand-300 bg-white shadow-sm">
                  {/* Section header */}
                  <div className="relative flex items-end justify-between gap-4 border-b border-sand-300 bg-cream-50/60 px-6 py-5 md:px-10 md:py-6">
                    <div>
                      <p className="eyebrow">On the menu</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900 md:text-3xl">{section.title}</h2>
                      {section.note && <p className="mt-1 text-sm text-stone-500">{section.note}</p>}
                    </div>
                    <span aria-hidden className="select-none font-display text-5xl font-semibold leading-none text-sand-300/80 md:text-6xl">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="px-6 py-4 md:px-10 md:py-6">
                    {items.length === 0 ? (
                      <p className="py-6 text-center text-ink-700">
                        No {diet} dishes in this section — try another filter.
                      </p>
                    ) : (
                      <ul className="grid gap-x-12 md:grid-cols-2">
                        {items.map((i) => (
                          <li key={i.name} className="group flex items-baseline gap-3 border-b border-dashed border-sand-300/70 py-4">
                            <div className="min-w-0">
                              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="font-display text-lg text-ink-900 transition-colors group-hover:text-green-700">{i.name}</span>
                                {i.fav && (
                                  <Star size={15} className="shrink-0 fill-brass-400 text-brass-500" aria-label="Family favourite" />
                                )}
                                {i.diet?.map((d) => (
                                  <span key={d} className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">{d}</span>
                                ))}
                              </p>
                              <p className="mt-1 text-sm text-ink-700">{i.desc}</p>
                            </div>
                            <span className="mx-1 min-w-[16px] flex-1 -translate-y-1 border-b border-dotted border-taupe-400/70" aria-hidden />
                            <span className="whitespace-nowrap font-display text-lg font-semibold text-brass-700">{i.price}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Legend + allergen note */}
        <Reveal className="mt-10 flex flex-col gap-4 rounded-xl border border-sand-300 bg-cream-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-sm text-ink-700">
            <span className="flex items-center gap-1.5"><Star size={14} className="fill-brass-400 text-brass-500" /> Family favourite</span>
            {DIET_LEGEND.map((d) => (
              <span key={d.code} className="flex items-center gap-1.5">
                <span className="rounded-full bg-green-50 px-1.5 py-0.5 text-[11px] font-semibold text-green-700 ring-1 ring-green-200">{d.code}</span>
                {d.label}
              </span>
            ))}
          </div>
          <p className="flex items-start gap-2 text-xs text-stone-500 sm:max-w-xs">
            <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
            Menu changes seasonally. Please tell staff of any allergies — also available{' '}
            <Link to="/contact" className="font-semibold text-green-700 underline">drive-thru</Link>.
          </p>
        </Reveal>
      </section>

      <CTABand title="Hungry yet?" primary={{ label: 'Book a Table', to: '/book' }} secondary={{ label: 'Order Drive-Thru', to: '/contact' }} />
    </>
  );
}

function FilterPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[38px] rounded-full px-4 text-sm font-semibold transition-colors ${
        active
          ? 'bg-green-600 text-white shadow-sm'
          : 'bg-white text-ink-700 ring-1 ring-sand-300 hover:bg-cream-100'
      }`}
    >
      {children}
    </button>
  );
}
