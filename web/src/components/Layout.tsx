import { Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './home/Header';
import Footer from './home/Footer';
import MobileActionBar from './home/MobileActionBar';
import { PageTransition, ScrollProgress, LoadingScreen } from '../motion';

/** Lightweight, layout-stable fallback while a route chunk loads. */
function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-sand-300 border-t-green-600" />
    </div>
  );
}

/** App shell: preloader, progress bar, fixed header, transitioning page, footer, mobile bar. */
export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on route change (SPA nav).
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:rounded-md focus:bg-green-700 focus:px-4 focus:py-2 focus:text-cream-50">
        Skip to content
      </a>
      <Header transparentTop={pathname === '/'} />
      <main id="main">
        <Suspense fallback={<PageFallback />}>
          <PageTransition />
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
      <div className="h-14 lg:hidden" aria-hidden />
    </>
  );
}
