import Seo, { RESTAURANT_LD, WEBSITE_LD } from '../components/Seo';
import Hero from '../components/home/Hero';
import Welcome from '../components/home/Welcome';
import SignatureDining from '../components/home/SignatureDining';
import FoodShowcase from '../components/home/FoodShowcase';
import BeerGarden from '../components/home/BeerGarden';
import Functions from '../components/home/Functions';
import Community from '../components/home/Community';
import Timeline from '../components/home/Timeline';
import Awards from '../components/home/Awards';
import Reviews from '../components/home/Reviews';
import InstagramFeed from '../components/home/Instagram';
import Newsletter from '../components/home/Newsletter';
import MapLocation from '../components/home/MapLocation';

export default function Home() {
  return (
    <>
      <Seo
        title="Cranbourne's Local Since 1917 — Bistro, Bar & Functions"
        description="Kelly's Hotel is a fourth-generation family pub in Cranbourne. Bistro dining, beer garden, sports bar, functions & drive-thru. Book a table or plan your celebration."
        path="/"
        jsonLd={[RESTAURANT_LD, WEBSITE_LD]}
      />
      <Hero />
      <Welcome />
      <SignatureDining />
      <FoodShowcase />
      <BeerGarden />
      <Functions />
      <Community />
      <Timeline />
      <Awards />
      <Reviews />
      <InstagramFeed />
      <Newsletter />
      <MapLocation />
    </>
  );
}
