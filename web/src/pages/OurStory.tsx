import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import Timeline from '../components/home/Timeline';
import { Reveal } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG } from '../data/pages';
import { IMAGES } from '../data/home';
import { HeartHandshake, Users, Sparkles } from 'lucide-react';

const VALUES = [
  { Icon: Users, title: 'Family first', text: 'Four generations of the Kelly family have stood behind this bar — and it still feels like family.' },
  { Icon: HeartHandshake, title: 'Everyone\'s local', text: 'Whoever you are, however you come in, you come as a local. That\'s the whole idea.' },
  { Icon: Sparkles, title: 'Proudly old-fashioned', text: 'Honest food, fair prices and a genuine welcome never go out of style.' },
];

export default function OurStory() {
  return (
    <>
      <Seo
        title="Our Story — A Family Pub in Cranbourne Since 1917"
        description="Since 1917, four generations of the Kelly family have run Kelly's Hotel in Cranbourne. Read the story of the Motor Club Hotel and the family behind it."
        path="/our-story"
        image={PAGE_IMG.ourStory}
        jsonLd={{
          '@context': 'https://schema.org', '@type': 'AboutPage',
          mainEntity: { ...RESTAURANT_LD, foundingDate: '1917' },
        }}
      />
      <PageHero
        eyebrow="Our Story"
        title="A hundred years of welcome"
        intro="From a country motor-club hotel to Cranbourne's living room — the Kelly family story."
        image={PAGE_IMG.ourStory}
        crumbs={[{ label: 'Our Story' }]}
      />

      <section className="section container-x">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="1917" title="It started with a beer on a Sunday" />
            <p className="mt-5 text-lg text-ink-700">
              In 1917, Arthur T. Kelly bought the old Mornington Hotel and renamed it the Motor Club
              Hotel — because, as the story goes, you had to be a "bona fide traveller" to get a beer
              on a Sunday. Motor-club members made the pub their own, and a local driving circuit was
              born.
            </p>
            <p className="mt-4 text-ink-700">
              His son, Flight Lieutenant Thomas Arthur Kelly, ran the hotel with his wife Betty for
              thirty years. Their children and grandchildren carried it through decades of change —
              new laws, new tastes, a growing town — never losing the welcome at the heart of it.
            </p>
            <p className="mt-6 font-script text-2xl text-green-700">— Still family-owned, four generations on</p>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <blockquote className="rounded-2xl bg-cream-100 p-8 md:p-10">
              <p className="font-display text-2xl leading-relaxed text-ink-800 md:text-3xl">
                "You had to be a bona fide traveller to get a beer on a Sunday."
              </p>
              <footer className="mt-4 text-sm text-stone-500">On the naming of the Motor Club Hotel, 1917</footer>
            </blockquote>
            <img src={IMAGES.welcome} alt="The beer garden at Kelly's Hotel" loading="lazy" className="mt-6 aspect-[16/10] w-full rounded-2xl object-cover shadow-lg" />
          </Reveal>
        </div>
      </section>

      <div className="bg-cream-100"><Timeline /></div>

      <section className="section container-x">
        <Reveal><SectionHeading eyebrow="What we stand for" title="The things that haven't changed" align="center" /></Reveal>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {VALUES.map(({ Icon, title, text }) => (
            <Reveal key={title}>
              <div className="h-full rounded-xl border border-sand-300 bg-white p-8 text-center shadow-sm">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm text-ink-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand title="Become part of the story" />
    </>
  );
}
