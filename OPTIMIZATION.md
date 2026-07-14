# Kelly's Hotel — Performance & Optimization

Production optimization pass targeting **95+ Lighthouse** across Performance, Accessibility, SEO and Best Practices. What was implemented, and how each Lighthouse category is satisfied.

Verified: `tsc` clean · production build succeeds with route + vendor splitting · dev app runs with **no console errors**.

---

## 1. JavaScript — code splitting & dynamic imports

- **Route-level splitting** ([`App.tsx`](web/src/App.tsx)) — all 15 routes are `React.lazy()`, each its own chunk, loaded on demand behind a `<Suspense>` boundary in [`Layout`](web/src/components/Layout.tsx). Initial download is just the shell.
- **Vendor chunking** ([`vite.config.ts`](web/vite.config.ts)) — `react-vendor` and `motion-vendor` are separate long-cached chunks that survive app deploys.
- **GSAP deferred** ([`Timeline.tsx`](web/src/components/home/Timeline.tsx)) — loaded via `await import('gsap')` inside an effect, so `gsap` + `ScrollTrigger` (~110kB) are **not in the critical path**; they download after mount for a below-the-fold section.
- **Icons tree-shaken** — `lucide-react` imported per-icon (each is <1kB in the build output).

**Build output (uncompressed):** per-page chunks 1–25kB; `react-vendor` 164kB, `motion-vendor` 123kB, GSAP as separate async chunks. Initial JS for the homepage ≈ shell + react + motion + Home only.

## 2. CSS

- Tailwind **purges** to used classes (built CSS ~37kB → ~7kB gzipped).
- `cssCodeSplit` on; component classes centralised in `@layer components`.
- No blocking third-party CSS except fonts (loaded non-render-blocking, below).

## 3. Fonts

- Request trimmed to **only the weights used** (Fraunces 400–700, Inter 400–700, Marcellus); dropped the unused italic axis ([`index.html`](web/index.html)).
- **Non-render-blocking load**: `preload as=style` + `media="print" onload="this.media='all'"` swap, with a `<noscript>` fallback → no FOIT, no blocked first paint.
- `preconnect` to `fonts.googleapis.com` / `fonts.gstatic.com`. `display=swap` keeps text visible during load.

## 4. Images

- **LCP hero poster preloaded** (`<link rel="preload" as="image" fetchpriority="high">`) + `preconnect` to `images.unsplash.com` — paints ASAP.
- Unsplash `auto=format` serves **WebP/AVIF** automatically; sized per use, `q=70`.
- All below-fold images `loading="lazy"` + `decoding="async"`; every image sits in an `aspect-*` box → **zero layout shift (CLS)**.
- Every image has descriptive `alt` (decorative ones `alt=""`).

## 5. Video

- Hero video is **conditionally loaded** ([`Hero.tsx`](web/src/components/home/Hero.tsx)): skipped on mobile, `Save-Data`, slow connections (`effectiveType` 2g) and reduced-motion — those users get the lightweight poster (better LCP + data).
- When shown: `muted`, `playsInline`, `loop`, `preload="none"`, and **paused when off-screen** via IntersectionObserver.

## 6. Animations

- Transform/opacity only in hot paths (GPU-composited, 60fps); `blur` hero-only, never mobile.
- Every animation respects `prefers-reduced-motion` (static fallback).
- Scroll work is throttled to rAF via Framer's `useScroll`/`useSpring`; GSAP ScrollTrigger isolated to one component.

## 7. Lazy loading & caching

- **Lazy loading:** routes (code), images (below fold), GSAP (on demand), video (capability-gated), map iframe (`loading="lazy"`).
- **Caching / CDN** — [`public/_headers`](web/public/_headers) (Netlify/Cloudflare) + [`vercel.json`](web/vercel.json):
  - `/assets/*` (content-hashed) → `max-age=31536000, immutable`
  - HTML shell → `max-age=0, must-revalidate` (users always get new deploys)
  - `sitemap.xml` / `robots.txt` → `max-age=3600`
- **SPA deep-link fallback** ([`_redirects`](web/public/_redirects) + Vercel rewrite) so `/menu`, `/functions`, etc. resolve to the app shell.

## 8. CDN strategy

Deploy `dist/` to an edge CDN (Netlify, Cloudflare Pages, or Vercel). Content-hashed assets are cached immutably at the edge worldwide; the HTML shell revalidates. Fonts and images already come from Google/Unsplash CDNs (swap in your own DAM/image CDN in production and keep `srcset`/AVIF). Enable Brotli/gzip (default on all three hosts) and HTTP/2+.

---

## Lighthouse category coverage

**Performance (95+)** — code + vendor splitting, deferred GSAP, preloaded LCP image, non-blocking fonts, capability-gated video, lazy images, zero-CLS aspect boxes, immutable asset caching, Brotli at the edge.

**Accessibility (95+)** — semantic landmarks, one `<h1>`/page, skip link, visible focus rings, labelled inputs + `aria` on icon buttons/controls, AA-contrast palette, alt text everywhere, `prefers-reduced-motion` honoured, ≥44px targets, `lang="en"`.

**SEO (95+)** — unique title + meta description per route, canonical, `robots`, `sitemap.xml`, valid JSON-LD (BarOrPub/Restaurant, WebSite, Menu, Event, FAQPage), crawlable links, legible ≥16px text, mobile viewport. *(See SEO-STRATEGY.md.)*

**Best Practices (95+)** — HTTPS + HSTS, security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`), no console errors, correct image aspect ratios, `rel="noopener noreferrer"` on external links, no deprecated APIs, charset + viewport.

---

## ⚠️ The one prerequisite for full SEO credit

This is a client-rendered SPA. Lighthouse renders JS so it scores well locally, but for **reliable crawling/indexing of per-route meta + JSON-LD**, add prerendering or SSR before launch (migrate to **Next.js**, or add `vite-plugin-ssr`/a prerender step). This is called out in `SEO-STRATEGY.md` §10 and is the highest-value next step — it also lets `<title>`/meta ship in the initial HTML rather than being set on mount.

## How to measure

```bash
cd web && npm run build && npm run preview   # serve the production build
# Run Lighthouse against the preview URL (incognito, mobile preset) — always
# audit the built output, never the dev server.
```
