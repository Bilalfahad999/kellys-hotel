import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, Marcellus } from 'next/font/google';
import './globals.css';

// Self-hosted at build time by next/font → fast, no layout shift, SSR-friendly.
const display = Fraunces({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display', display: 'swap' });
const sans = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const script = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://kellyshotel.com.au'),
  title: "Kelly's Hotel Cranbourne — Pub, Bistro & Functions Since 1917",
  description:
    "Cranbourne's family-owned pub since 1917. Bistro dining, beer garden, sports bar and functions. Book a table at Kelly's Hotel today.",
  openGraph: {
    title: "Kelly's Hotel Cranbourne — Since 1917",
    description: "Family-owned pub, bistro, beer garden & functions in Cranbourne.",
    type: 'website',
    url: '/',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#3E6B4F', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <head>
        {/* Enable JS-only reveal states before first paint (avoids FOUC) */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js')` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
