import Seo, { RESTAURANT_LD } from '../components/Seo';
import PageHero from '../components/PageHero';
import CTABand from '../components/CTABand';
import BeerGarden from '../components/home/BeerGarden';
import { Reveal, RevealGroup, RevealChild } from '../lib/motion';
import { SectionHeading } from '../lib/ui';
import { PAGE_IMG, GALLERY } from '../data/pages';

export default function BeerGardenPage() {
  const shots = GALLERY.filter((g) => g.cat === 'Venue').slice(0, 6);
  return (
    <>
      <Seo
        title="Beer Garden Cranbourne — The Alfresco Deck at Kelly's Hotel"
        description="Kelly's Hotel beer garden: 80 seats under century-old Chinese Elms, open late, dog-friendly, live sport on the big screen. Reserve your spot on the deck."
        path="/beer-garden"
        image={PAGE_IMG.beerGarden}
        jsonLd={RESTAURANT_LD}
      />
      <PageHero
        eyebrow="The Beer Garden"
        title="Our favourite room has no roof"
        intro="Under a canopy of century-old elms on Childers Street, the deck is where Cranbourne unwinds."
        image={PAGE_IMG.beerGarden}
        crumbs={[{ label: 'Eat & Drink', to: '/eat-drink' }, { label: 'Beer Garden' }]}
        cta={{ label: 'Reserve on the Deck', to: '/book' }}
      />

      {/* Reuse the immersive parallax feature */}
      <BeerGarden />

      <section className="section container-x">
        <Reveal><SectionHeading eyebrow="On the Deck" title="A few of our favourite corners" /></Reveal>
        <RevealGroup className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {shots.map((g) => (
            <RevealChild key={g.src}>
              <img src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm" />
            </RevealChild>
          ))}
        </RevealGroup>
      </section>

      <CTABand title="Save your spot under the elms" text="Deck tables fill fast on warm evenings and game days — book ahead to be sure." primary={{ label: 'Reserve on the Deck', to: '/book' }} />
    </>
  );
}
