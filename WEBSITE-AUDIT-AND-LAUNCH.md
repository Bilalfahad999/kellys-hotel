# Kelly's Hotel — Website Audit & Production Launch Plan

Complete pre-launch audit plus QA / launch / monitoring / analytics / conversion-tracking playbooks. Audit results below were **verified live** against the running app where testable; items that can't be exercised in this environment (real backends, other browsers, production hosting) are called out with a clear action.

---

## 0. Audit results — verified

| Area | Result | Evidence |
|---|---|---|
| **Responsiveness** | ✅ Pass | No horizontal overflow at 375px or ~613–628px on `/`, `/menu`, `/functions`, `/book`, `/gallery`, `/whats-on`, `/contact`. Mobile action bar shows <1024px; tap targets 60px (≥44). Desktop nav (`lg:flex`) needs ≥1024px — **verify manually at 1280/1440**. |
| **Accessibility** | ✅ Pass (spot) | 0/17 images missing alt; 0 unnamed buttons; landmarks header/main/footer + 2 nav; skip link present; `<html lang="en">`; forms use `aria-invalid`. Full axe/screen-reader pass still required. |
| **Forms** | ✅ Pass | Functions enquiry empty-submit → 3 inline errors + 3 `aria-invalid`. Booking fill → submit → "Table requested!" success. Same pattern verified on contact/gift-card/newsletter in prior builds. |
| **Bookings** | ⚠️ Demo | Flow works end-to-end but is a client-side stub (`setTimeout`). **Must wire to NowBookIt** before launch. |
| **SEO** | ✅ Mostly | Every route: 1×`h1`, canonical, JSON-LD (2.5–5.6kB). Minor: home/functions titles 71–73 chars (>60) and 2 descriptions 165–172 (>160) — trim. **SPA needs SSR/prerender** (below). |
| **Performance** | ✅ Pass (build) | Route + vendor code-splitting confirmed in production build; GSAP deferred; LCP image preloaded; fonts non-blocking. Run Lighthouse on the built output. |
| **Animations** | ✅ Pass | Reduced-motion guards in every motion component; transform/opacity only; no console errors. |
| **CMS** | ⚠️ Not wired | Sanity Studio schemas complete, but the frontend still reads mock data in `web/src/data/`. **Connect `@sanity/client` or accept a static launch.** |
| **Cross-browser** | ⏳ Manual | Not testable here — see matrix §7. Modern APIs used (backdrop-blur, aspect-ratio, `svh`, IntersectionObserver) are broadly supported; confirm on Safari/iOS. |

### 🚦 Production blockers (must clear before go-live)
1. **SSR / prerendering** — client-rendered SPA; migrate to Next.js or add a prerender step so per-route meta + JSON-LD ship in the initial HTML and all routes index reliably. *(Highest priority.)*
2. **Wire the forms to real backends** — booking → NowBookIt; function enquiry → email/CRM (Deb & Peter); newsletter → ESP (Mailchimp/Klaviyo); contact → email; gift card → payment + fulfilment. Today they're demo stubs.
3. **Connect the CMS** or freeze content — replace `web/src/data/` mock data with Sanity queries (GROQ already written in `studio/queries.ts`).
4. **Replace placeholder media** — Unsplash images + stock hero video → real, licensed photography/video of the venue.
5. **Real config** — production domain + HTTPS, correct social URLs (`sameAs` currently placeholder), analytics IDs, GBP claim, verified `aggregateRating` matching GBP.
6. **SPA 404 status** — deep-link fallback serves 200; ensure a true 404 status for unknown URLs (host config or SSR).

---

## 1. QA Checklist

### Functional
- [ ] All 14 routes load; internal links resolve; no dead links.
- [ ] Header nav (desktop + mobile drawer), footer links, mobile action bar all navigate correctly.
- [ ] Booking: guest stepper, date, time chips, area, validation, success (and real reservation once wired).
- [ ] Function enquiry: validation, occasion/date/guests, success + notification email received.
- [ ] Gift card: amount select/custom, recipient fields, purchase (real payment once wired).
- [ ] Contact + newsletter: validation + success + delivery.
- [ ] Menu filters + scroll-spy; gallery filter + lightbox (arrows/Esc); reviews carousel; What's On filters; FAQ search + accordion.
- [ ] 404 page for unknown routes.

### Content
- [ ] Real copy, prices, hours, address, phone, licence (31909150) correct.
- [ ] No lorem/placeholder text or stock imagery remaining.
- [ ] Legal pages live: Privacy, Terms, Accessibility statement, Responsible Gambling Code of Conduct.
- [ ] Spelling/grammar pass; AU English.

### Responsive & cross-device
- [ ] 320 / 375 / 768 / 1024 / 1280 / 1440 — no overflow, no clipped content.
- [ ] Desktop nav visible ≥1024; mobile drawer + action bar <1024.
- [ ] Landscape mobile + large-text/zoom 200%.

### Accessibility (WCAG 2.2 AA)
- [ ] axe/Lighthouse a11y ≥95; manual keyboard-only pass (focus visible, logical order, traps handled).
- [ ] Screen-reader pass (VoiceOver/NVDA) on nav, forms, lightbox, carousel.
- [ ] Contrast AA on all text/controls; not color-only; reduced-motion respected.
- [ ] All inputs labelled; errors announced; images alt-checked.

### SEO
- [ ] Unique title (≤60) + description (≤160) per page; trim the long ones.
- [ ] Canonicals, `robots`, `sitemap.xml`, JSON-LD valid (Rich Results Test).
- [ ] OG/Twitter images render in share debuggers.
- [ ] `og-default.jpg` exists at web root.

### Performance
- [ ] Lighthouse (mobile, built output, incognito) ≥95 Performance.
- [ ] LCP <2.5s, CLS <0.1, INP <200ms; images WebP/AVIF + sized; no long tasks.

### Security / Best Practices
- [ ] HTTPS + HSTS; security headers present (`_headers`/`vercel.json`).
- [ ] No console errors/warnings; external links `rel="noopener noreferrer"`.
- [ ] No secrets in client bundle; dependencies audited (`npm audit`).

### Cross-browser (see §7)
- [ ] Chrome, Edge, Firefox, Safari (macOS + iOS), Samsung Internet — core flows.

---

## 2. Launch Checklist

### Pre-launch (T-7 to T-1)
- [ ] Production domain + DNS; SSL issued & forced; www↔apex 301 canonical.
- [ ] Env vars set (Sanity projectId/dataset, form/ESP/payment keys, GA4/GTM IDs).
- [ ] Forms wired + tested against production endpoints; notification emails deliver.
- [ ] CMS content entered & published (hours, menus, functions, hero, reviews, SEO).
- [ ] Real photography/video swapped in; `og-default.jpg` added.
- [ ] SSR/prerender build verified; all routes return correct status + meta in HTML source.
- [ ] Analytics + GTM + consent banner installed & firing in a staging property.
- [ ] `robots.txt` allows prod (blocks staging); `sitemap.xml` accurate.
- [ ] Redirects from any legacy URLs mapped (301).
- [ ] Legal pages + cookie/consent live.
- [ ] Google Business Profile claimed, categories/attributes/photos/hours updated, booking+menu links added.
- [ ] Backup: export Sanity dataset; tag the release in git.

### Launch day
- [ ] Deploy to production CDN; smoke-test every route + all forms live.
- [ ] Submit `sitemap.xml` in Search Console + Bing; request indexing of key pages.
- [ ] Verify analytics receiving live hits; test one of each conversion event end-to-end.
- [ ] Confirm SSL, security headers, and caching headers on production.
- [ ] Share/OG preview check (Facebook, iMessage, WhatsApp).
- [ ] Announce (socials, GBP post, newsletter).

### Post-launch (T+1 to T+7)
- [ ] Search Console: coverage, enhancements (FAQ/Event/Breadcrumb), Core Web Vitals.
- [ ] Confirm real form submissions arriving; watch for spam (add honeypot/reCAPTCHA if needed).
- [ ] Monitor errors (Sentry) and uptime; fix any 404s reported.
- [ ] First analytics review; verify conversions recording with values.

---

## 3. Post-Launch Monitoring Plan

| What | Tool | Cadence | Alert |
|---|---|---|---|
| Uptime / availability | UptimeRobot / Pingdom | 1-min checks | Down >2 min → email/SMS |
| JS errors | Sentry | Real-time | New/spiking errors |
| Core Web Vitals (field) | Search Console + CrUX / PageSpeed | Weekly | LCP/CLS/INP regressions |
| Index coverage & rich results | Google Search Console | Weekly | Coverage drops, manual actions |
| Rankings (money terms) | Rank tracker / GSC queries | Weekly | Position loss in 3-pack |
| Traffic & conversions | GA4 | Weekly | Conversion drop >20% |
| Form deliverability | ESP/CRM + test submits | Weekly | Failed/queued sends |
| Reviews & GBP | Google Business Profile | 2–3×/week | New review (respond <48h) |
| Broken links | Screaming Frog / Ahrefs | Monthly | New 404s |
| Security headers / SSL expiry | securityheaders.com / SSL Labs | Monthly | Cert expiry, header drift |
| Dependency vulns | `npm audit` / Dependabot | Monthly | High/critical CVEs |
| CMS backup | Sanity dataset export | Weekly (automated) | Export failure |

**Escalation:** define an on-call owner; anything affecting booking/enquiry submission is P1 (revenue path).

---

## 4. Analytics Setup

**Stack:** Google Tag Manager (container) → **GA4** (primary) + Google Search Console + Bing Webmaster + GBP Insights. Optional: Microsoft Clarity/Hotjar for heatmaps & session replay.

**Install**
1. Add GTM container in `index.html` (`<head>` + `<body>` noscript); or a partytown/deferred load to protect performance.
2. Create GA4 property; connect to Search Console & Google Ads (for remarketing/future).
3. **Consent Mode v2** + a compliant cookie banner (Australian Privacy Act / APPs) — default deny analytics/ads storage until consent.
4. Verify via GA4 DebugView and GTM Preview before publish.

**Baseline config**
- Enhanced measurement on (scrolls, outbound clicks, site search — wire `/menu` & `/faqs` search).
- Cross-domain if NowBookIt/payment happens off-domain (link the domains).
- Filter internal/staff traffic; mark staging as non-indexable + separate GA property.
- IP/PII hygiene; document a simple data-retention + privacy note.

---

## 5. Conversion Tracking

Track the revenue actions from the strategy (bookings, function enquiries, gift cards, takeaway) as GA4 **events → conversions**, fired via GTM (dataLayer pushes on success states).

| Event (GA4) | Trigger | Value | Mark as conversion |
|---|---|---|---|
| `book_table` | Booking success screen | est. avg cover $ | ✅ (primary) |
| `function_enquiry` | Enquiry success | high (lead) | ✅ (primary) |
| `gift_card_purchase` | Purchase success | card amount | ✅ |
| `newsletter_signup` | Newsletter success | micro | ✅ |
| `contact_submit` | Contact success | micro | ✅ |
| `click_to_call` | `tel:` link click (header/footer/bar) | micro | ✅ |
| `get_directions` | Maps/directions link click | micro | ✅ |
| `order_drivethru` | "Order Drive-Thru" CTA | mid | ✅ |
| `menu_view` | `/menu` reached | — | (engagement) |
| `cta_click` | Book/Enquire/Order buttons (params: label, location) | — | (engagement) |

**Implementation notes**
- Push `dataLayer.push({event:'book_table', ...})` in each form's success handler (the `done`/`sent` state already exists — add the push there).
- Add `value` + `currency: 'AUD'` where known so GA4 reports revenue.
- Mirror the two primary conversions (booking, function enquiry) to Google Ads if paid campaigns run.
- GBP: enable "Bookings" and track calls/direction requests in GBP Insights (offline-ish but crucial for a pub).
- Attribution: GA4 data-driven; watch assisted conversions from Local/Organic.

---

## 6. "Definition of Done" for production
Ready to launch when: SSR/prerender live · all forms wired + tested · CMS connected & content published · real media in place · analytics + consent + conversions firing · Lighthouse ≥95×4 on built output · a11y manual pass · GBP optimised · sitemap submitted · monitoring + backups running.

---

## 7. Cross-Browser Test Matrix

Run the **core flows** (load → navigate → book a table → submit function enquiry → gallery lightbox → mobile drawer) on each:

| Browser | Platform | Priority |
|---|---|---|
| Chrome (latest) | Windows / Android | P0 |
| Safari (latest) | macOS / **iOS** | P0 (iOS is a big AU share) |
| Edge (latest) | Windows | P1 |
| Firefox (latest) | Windows / macOS | P1 |
| Samsung Internet | Android | P1 |
| Chrome / Safari | tablet (iPad) | P2 |

**Watch-items:** iOS Safari `100svh`/`svh` behaviour and bottom safe-area (action bar), `backdrop-blur` fallback, autoplay-muted video policy, date/`inputmode` pickers, sticky headers, and reduced-motion. Provide graceful fallbacks (solid header bg if blur unsupported; poster if video blocked — already implemented).
