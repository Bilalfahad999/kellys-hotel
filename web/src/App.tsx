import { lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

/**
 * Route-level code splitting. Each page is its own async chunk, so the initial
 * download is just the shell (Layout + router + motion). Pages load on demand
 * and are cached by the CDN thereafter. Suspense fallback lives in Layout.
 */
const Home = lazy(() => import('./pages/Home'));
const EatDrink = lazy(() => import('./pages/EatDrink'));
const Menu = lazy(() => import('./pages/Menu'));
const BeerGardenPage = lazy(() => import('./pages/BeerGardenPage'));
const Cafe = lazy(() => import('./pages/Cafe'));
const FunctionsPage = lazy(() => import('./pages/FunctionsPage'));
const GiftCards = lazy(() => import('./pages/GiftCards'));
const OurStory = lazy(() => import('./pages/OurStory'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const Gallery = lazy(() => import('./pages/Gallery'));
const WhatsOn = lazy(() => import('./pages/WhatsOn'));
const Faqs = lazy(() => import('./pages/Faqs'));
const Contact = lazy(() => import('./pages/Contact'));
const Book = lazy(() => import('./pages/Book'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/eat-drink" element={<EatDrink />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/beer-garden" element={<BeerGardenPage />} />
        <Route path="/cafe" element={<Cafe />} />
        <Route path="/functions" element={<FunctionsPage />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/whats-on" element={<WhatsOn />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<Book />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
