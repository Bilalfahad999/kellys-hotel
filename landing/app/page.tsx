import Header from '@/components/Header';
import Hero from '@/components/sections/Hero';
import Welcome from '@/components/sections/Welcome';
import Dining from '@/components/sections/Dining';
import BeerGarden from '@/components/sections/BeerGarden';
import Functions from '@/components/sections/Functions';
import Reviews from '@/components/sections/Reviews';
import Newsletter from '@/components/sections/Newsletter';
import Footer from '@/components/Footer';

/**
 * Landing page — a Server Component. All sections render to HTML on the server;
 * only the interactive pieces (Header menu, Newsletter form) and the animation
 * enhancers (Reveal, GsapStagger) are client components that hydrate on top.
 */
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Dining />
        <BeerGarden />
        <Functions />
        <Reviews />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
