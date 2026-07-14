import { useEffect } from 'react';

const SITE = 'Kelly\'s Hotel';
const ORIGIN = 'https://kellyshotel.com.au';

type Props = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Extra JSON-LD graph nodes for this page (Restaurant, FAQPage, Event, etc.). */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

/**
 * Lightweight head manager (no SSR dependency). Sets title, meta description,
 * canonical, Open Graph and JSON-LD. In a Next.js/Remix build these map 1:1 to
 * the framework's metadata API — kept declarative here for portability.
 */
export default function Seo({ title, description, path, image, jsonLd }: Props) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE}`;
    document.title = fullTitle;

    const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
      let el = document.head.querySelector(selector) as HTMLElement | null;
      if (!el) { el = create(); document.head.appendChild(el); }
      el.setAttribute(attr, value);
    };
    const meta = (name: string, content: string, prop = false) =>
      set(`meta[${prop ? 'property' : 'name'}="${name}"]`, 'content', content, () => {
        const m = document.createElement('meta');
        m.setAttribute(prop ? 'property' : 'name', name);
        return m;
      });

    meta('description', description);
    meta('og:title', fullTitle, true);
    meta('og:description', description, true);
    meta('og:type', 'website', true);
    meta('og:url', `${ORIGIN}${path}`, true);
    if (image) meta('og:image', image, true);
    meta('twitter:card', 'summary_large_image');

    set('link[rel="canonical"]', 'href', `${ORIGIN}${path}`, () => {
      const l = document.createElement('link'); l.setAttribute('rel', 'canonical'); return l;
    });

    // JSON-LD (always include Restaurant + Breadcrumb baseline is added by caller)
    const prev = document.getElementById('ld-json-page');
    if (prev) prev.remove();
    if (jsonLd) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'ld-json-page';
      s.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(s);
    }
  }, [title, description, path, image, jsonLd]);

  return null;
}

/** Suburbs Kelly's serves — reused for areaServed and location SEO. */
export const AREAS_SERVED = [
  'Cranbourne', 'Cranbourne East', 'Cranbourne North', 'Cranbourne West', 'Cranbourne South',
  'Clyde', 'Clyde North', 'Botanic Ridge', 'Junction Village', 'Devon Meadows', 'Skye',
  'Sandhurst', 'Lynbrook', 'Lyndhurst', 'Hampton Park', 'Narre Warren South',
];

/**
 * Primary LocalBusiness node — typed as both BarOrPub and Restaurant so Kelly's
 * qualifies for pub, restaurant and local-business rich results. Reused on every
 * page; the homepage additionally emits the WebSite + Organization nodes below.
 */
export const RESTAURANT_LD = {
  '@context': 'https://schema.org',
  '@type': ['BarOrPub', 'Restaurant'],
  '@id': `${ORIGIN}/#business`,
  name: SITE,
  alternateName: "Kelly's Motor Club Hotel",
  description:
    "Fourth-generation family pub in Cranbourne since 1917 — bistro dining, beer garden, sports bar, functions and drive-thru.",
  servesCuisine: 'Australian pub fare',
  priceRange: '$$',
  currenciesAccepted: 'AUD',
  paymentAccepted: 'Cash, EFTPOS, Credit Card',
  telephone: '+61359961004',
  url: ORIGIN,
  foundingDate: '1917',
  slogan: "Cranbourne's local since 1917",
  hasMap: 'https://maps.google.com/?q=38-56+High+Street+Cranbourne+VIC+3977',
  image: `${ORIGIN}/og-default.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '38-56 High Street',
    addressLocality: 'Cranbourne',
    addressRegion: 'VIC',
    postalCode: '3977',
    addressCountry: 'AU',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -38.0996, longitude: 145.2834 },
  areaServed: AREAS_SERVED.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '04:00',
    },
  ],
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Free parking', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Outdoor seating', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Family friendly', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Function room', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Drive-thru', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Wheelchair accessible', value: true },
  ],
  acceptsReservations: 'True',
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '480' },
  sameAs: [
    'https://www.facebook.com/kellyshotel',
    'https://www.instagram.com/kellyshotel',
    'https://www.tripadvisor.com/Restaurant_Review-g552156-d948687-Reviews-Kelly_s_Hotel-Cranbourne.html',
  ],
};

/** WebSite node (enables the sitelinks search box) — emit on the homepage only. */
export const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: ORIGIN,
  name: SITE,
  publisher: { '@id': `${ORIGIN}/#business` },
};
