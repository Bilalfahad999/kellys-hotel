# Kelly's Hotel — Local SEO Strategy

**Goal: dominate local search across Cranbourne and the surrounding City of Casey growth corridor.**
Kelly's Hotel, 38–56 High Street, Cranbourne VIC 3977 · family-owned since 1917.

This is the complete organic-search playbook: keyword research, page-level metadata for every page, schema, internal linking, and the location / function / dining / FAQ / technical plans. Concrete artifacts generated alongside it: enriched JSON-LD in [`web/src/components/Seo.tsx`](web/src/components/Seo.tsx), [`web/public/robots.txt`](web/public/robots.txt), and [`web/public/sitemap.xml`](web/public/sitemap.xml).

---

## 0. The opportunity

Cranbourne sits in the City of Casey — forecast to grow ~66% (+244k people) by 2046. Thousands of new residents are actively searching for a "local," a place to eat, and a function venue. Whoever ranks for those queries wins the catchment. Kelly's has three durable ranking assets: **a 100+ year brand**, **a fixed local address with heavy foot traffic**, and **a wide service surface** (dining, functions, events, gift cards, drive-thru) that supports a large, non-cannibalising keyword footprint.

**North-star KPIs**
- Rank in the local 3-pack for "pub Cranbourne", "restaurant Cranbourne", "function venue Cranbourne".
- Own page-1 for the money terms below within 6 months; grow non-brand organic clicks 3× in 12 months.
- Google Business Profile (GBP): +40% "direction requests" and "calls"; review velocity ≥ 15/month at ≥ 4.5★.

---

## 1. Keyword Research

### Method
Seed from the venue's revenue lines → expand with local modifiers (suburb, "near me", "open now") → layer intent (transactional / commercial / informational) → map one primary keyword per page (no two pages compete). Validate against Google autocomplete, "People also ask", and GBP "how people find you" once live.

### 1a. Money keywords (transactional / commercial)

| Keyword | Intent | Est. local demand | Difficulty | Target page |
|---|---|---|---|---|
| pub cranbourne | Commercial | High | Med | `/` |
| restaurant cranbourne / restaurants cranbourne | Commercial | High | Med-High | `/` → `/menu` |
| bistro cranbourne | Commercial | Med | Low | `/eat-drink` |
| function venue cranbourne | Commercial | Med | Low-Med | `/functions` |
| function rooms cranbourne | Commercial | Med | Low-Med | `/functions` |
| birthday venue cranbourne | Commercial | Med | Low | `/functions` |
| book a table cranbourne | Transactional | Low-Med | Low | `/book` |
| beer garden cranbourne | Commercial | Med | Low | `/beer-garden` |
| pub near me (Cranbourne geo) | Commercial | Very High | Med | GBP + `/` |
| places to eat cranbourne | Commercial | High | Med | `/menu` |
| gift card / pub voucher cranbourne | Transactional | Low | Low | `/gift-cards` |
| whats on cranbourne this weekend | Commercial | Med | Low | `/whats-on` |
| drive thru bottle shop cranbourne | Commercial | Med | Low | `/contact` (drive-thru) |

### 1b. Long-tail & question keywords (informational — win featured snippets + PAA)

- "is there parking at kelly's hotel", "pub open late cranbourne", "pub with beer garden near me"
- "kids eat pub cranbourne", "gluten free pub meals cranbourne", "sunday roast cranbourne"
- "21st birthday venues cranbourne", "engagement party venue casey", "EOFY function south east melbourne", "wake venue cranbourne", "christmas function cranbourne"
- "dog friendly pub cranbourne", "pub showing the footy cranbourne", "melbourne cup lunch cranbourne"
- "where to watch AFL cranbourne", "cheap eats cranbourne family"

### 1c. Keyword clusters (topic → pages)

1. **Dining** — pub/restaurant/bistro/menu/kids/GF/Sunday roast → `/`, `/eat-drink`, `/menu`, `/cafe`
2. **Functions** — function venue/room, birthday/engagement/corporate/EOFY/wake/Christmas → `/functions` + location pages
3. **Location** — "{suburb}" + pub/function/near me → home + `/functions/[suburb]` cluster
4. **Events** — what's on, live sport/AFL, trivia, Melbourne Cup → `/whats-on`
5. **Beer garden / outdoor** — beer garden, alfresco, dog-friendly → `/beer-garden`
6. **Gifting / retail** — gift card, bottle shop, drive-thru → `/gift-cards`, `/contact`
7. **Brand / heritage** — "kelly's hotel", "motor club hotel", since 1917 → `/`, `/our-story`

### 1d. Local modifiers to weave into copy, titles, alt text & GBP
Cranbourne, Cranbourne East/North/West/South, Clyde, Clyde North, Botanic Ridge, Junction Village, Devon Meadows, Skye, Sandhurst, Lynbrook, Lyndhurst, Hampton Park, Narre Warren South; plus landmarks: **Casey Fields, Royal Botanic Gardens Cranbourne, Cranbourne Park Shopping Centre, Casey RACE, South Gippsland Highway**.

---

## 2. URL Structure

**Rules:** lowercase, hyphenated, no trailing slash, no query strings for content, HTTPS, one canonical per page, stable (never change a ranking URL without a 301).

**Current (keep — clean & keyword-appropriate):**
```
/            /eat-drink   /menu       /beer-garden   /cafe
/functions   /gift-cards  /our-story  /community     /gallery
/whats-on    /faqs        /contact    /book
```

**New (location SEO — build as a cluster):**
```
/functions/clyde-north          /functions/cranbourne-east
/functions/cranbourne-north     /functions/botanic-ridge
/functions/clyde                /functions/hampton-park      … (one per priority suburb)
```
Rationale: function bookings are the highest-value conversion and the least location-locked (people travel for a venue), so suburb landing pages target "function venue near {suburb}" without cannibalising the core `/functions` page. Optionally mirror for events: `/whats-on` stays single (events are date-driven, not suburb-driven).

**Canonical & params:** self-referencing canonical on every page; `?utm_*` and filter/query variants canonicalise to the clean URL (also `Disallow: /*?*` in robots).

---

## 3. Page-Level Optimization — metadata for every page

Titles ≤ 60 chars, descriptions ≤ 155 chars, one `<h1>` each, primary keyword front-loaded. These align with (and slightly sharpen) what's already wired into each page's `<Seo>` component.

| URL | H1 | Title tag | Meta description | Primary KW |
|---|---|---|---|---|
| `/` | Cranbourne's local, since 1917 | **Kelly's Hotel Cranbourne \| Pub, Bistro & Functions** | Cranbourne's family-owned pub since 1917 — bistro, beer garden, sports bar, functions & drive-thru. Book a table at Kelly's Hotel today. | pub cranbourne |
| `/eat-drink` | Four rooms, one warm welcome | **Eat & Drink in Cranbourne \| Bistro & Bar \| Kelly's** | Dine at Kelly's Hotel Cranbourne — chef-led bistro, café bar with local wines, 80-seat beer garden & sports bar. Open 7 days. Book a table. | bistro cranbourne |
| `/menu` | Made fresh, served generous | **Menu \| Cranbourne Bistro, Grill & Kids' Meals \| Kelly's** | The full menu at Kelly's Hotel Cranbourne: pub classics, grill, share plates, kids' menu & desserts. Gluten-free & vegetarian options. | places to eat cranbourne |
| `/beer-garden` | Our favourite room has no roof | **Beer Garden Cranbourne \| Alfresco Deck \| Kelly's Hotel** | Kelly's beer garden — 80 seats under century-old elms, open late, dog-friendly, live sport on the big screen. Reserve your spot in Cranbourne. | beer garden cranbourne |
| `/cafe` | Coffee by day, a local drop by night | **Café Bar Cranbourne \| Coffee & Local Wine \| Kelly's** | The Café Bar at Kelly's Hotel Cranbourne — locally roasted coffee by day, Gippsland & Mornington wines by night. Relaxed, all-day. | café cranbourne |
| `/functions` | Trusted for celebrations since 1917 | **Function Venue Cranbourne \| Birthdays & Corporate \| Kelly's** | Host your celebration at Kelly's Hotel Cranbourne. Private function room, packages from $1,400, catering platters. Enquire online — reply within a day. | function venue cranbourne |
| `/gift-cards` | Give the gift of Kelly's | **Gift Cards \| Kelly's Hotel Cranbourne Pub Voucher** | Give the gift of Kelly's. Digital gift cards from $50, redeemable across the bistro, bar & bottle shop. Delivered by email, valid 3 years. | gift card cranbourne pub |
| `/our-story` | A hundred years of welcome | **Our Story \| Family Pub in Cranbourne Since 1917 \| Kelly's** | Four generations of the Kelly family have run Kelly's Hotel Cranbourne since 1917. The story of the Motor Club Hotel. | kelly's hotel history |
| `/community` | More than a pub — a part of the town | **Community \| Local Pub Supporting Cranbourne \| Kelly's** | Kelly's Hotel proudly supports Cranbourne — club sponsorships, fundraisers & a gathering place since 1917. Get involved. | community pub cranbourne |
| `/gallery` | Have a look around | **Gallery \| Inside Kelly's Hotel Cranbourne** | Photos of Kelly's Hotel Cranbourne — the bistro, beer garden, functions & events. Take a look inside the family pub since 1917. | kelly's hotel photos |
| `/whats-on` | There's always something on | **What's On in Cranbourne \| Live Sport, Trivia & Events \| Kelly's** | Live music, trivia, AFL, Sunday roasts & Melbourne Cup at Kelly's Hotel Cranbourne. See what's on this week and book your table. | whats on cranbourne |
| `/faqs` | Good to know | **FAQs \| Parking, Bookings & Functions \| Kelly's Cranbourne** | Answers about Kelly's Hotel Cranbourne — parking, opening hours, bookings, dietary options, functions & gift cards. | kelly's hotel cranbourne faq |
| `/contact` | Come say hello | **Contact & Location \| Kelly's Hotel, High St Cranbourne** | Find Kelly's Hotel at 38–56 High Street, Cranbourne VIC. Hours, parking, drive-thru & phone (03) 5996 1004. Get directions. | kelly's hotel cranbourne address |
| `/book` | Book a table | **Book a Table \| Kelly's Hotel Cranbourne Reservations** | Reserve your table at Kelly's Hotel Cranbourne. Choose party size, date, time & area — bistro, deck or café bar. Walk-ins welcome. | book a table cranbourne |

On-page checklist per page: primary KW in H1, title, first 100 words, one image alt, and one internal anchor; secondary KWs in H2s; descriptive alt text on every image; internal links out to 2–4 related pages.

---

## 4. Schema Markup

Emitted as JSON-LD (already wired via the `<Seo>` component; enriched in this pass).

**Global (every page):** `BarOrPub` + `Restaurant` LocalBusiness node with `@id`, geo coordinates, `openingHoursSpecification`, `areaServed` (16 suburbs), `amenityFeature` (parking, outdoor seating, family-friendly, function room, drive-thru, accessible), `aggregateRating`, `hasMap`, and `sameAs` (Facebook, Instagram, TripAdvisor). → [`RESTAURANT_LD`](web/src/components/Seo.tsx).

**Homepage:** additionally emits `WebSite` (with `publisher` → business `@id`) to enable the sitelinks search box, and `Organization` identity.

**Per-page additions (recommended / partly wired):**
- `/menu` → **`Menu` / `MenuSection` / `MenuItem`** with `Offer` prices (wired).
- `/whats-on` → **`Event`** per listing (name, startDate, location, offers) (wired).
- `/faqs` → **`FAQPage`** with Q&A pairs — eligible for FAQ rich results (wired).
- All pages → **`BreadcrumbList`** matching the visible breadcrumb (recommend wiring from `PageHero` crumbs).
- `/functions` → **`Service`/`Offer`** for each package (name, price, areaServed).
- `/gift-cards` → **`Product`/`Offer`** (gift card, price range, availability).
- Reviews → **`Review`** nodes on the LocalBusiness once real reviews are syndicated (keep `aggregateRating` honest and matched to GBP).

Validate everything in the **Rich Results Test** and **Schema Markup Validator**; monitor "Enhancements" in Search Console.

---

## 5. Internal Linking

**Hub-and-spoke.** Three hubs — **Dining** (`/eat-drink`), **Functions** (`/functions`), **Events** (`/whats-on`) — each links down to its spokes and up to `/book`. Every page routes to the two money actions (`/book`, `/functions`).

**Priority link flows**
- Home → eat-drink, menu, beer-garden, functions, whats-on, gift-cards, book (already present).
- Menu ↔ eat-drink ↔ beer-garden ↔ cafe (sibling cross-links).
- Functions → book, contact; location pages → `/functions` (child→parent) and each other sparingly.
- Whats-on → book (every event card); our-story → book; faqs → contact, book, functions.
- Footer = site-wide equity distributor (Explore + Services columns already link the key pages).

**Anchor text:** descriptive and keyword-bearing ("Cranbourne function room", "view the bistro menu") — never "click here". Keep ~2–5 contextual internal links per page; deepest page ≤ 3 clicks from home.

---

## 6. Location SEO

**Google Business Profile is the #1 local lever** (often outweighs the website for map-pack ranking):
- Primary category **Pub**; secondary **Restaurant, Bar, Function room facility, Bottle shop**.
- Complete every field: hours (incl. late/holiday hours), attributes (outdoor seating, family-friendly, wheelchair, parking, LGBTQ-friendly), 20+ photos, menu link, booking link, products (gift cards), services.
- **Google Posts** weekly (events, specials, functions) — freshness signal + real estate.
- **Reviews:** ask at point of sale + post-visit SMS/email; respond to 100% within 48h; target ≥ 4.5★ and steady velocity. Reviews mentioning "function", "Sunday roast", "beer garden" reinforce those keywords.
- **Q&A:** seed and answer the top questions (parking, functions, kids, dog-friendly).

**Citations / NAP consistency.** Exact, identical Name-Address-Phone across GBP, Apple/Bing Maps, TripAdvisor, Yelp, TrueLocal, Yellow Pages, Zomato, AGFG, pub directories (clubsandpubsnearme, Pubfinda, Localista), and the Casey business directory. Fix any legacy "Motor Club Hotel" mismatches. Embed the same NAP + LocalBusiness schema site-wide.

**Location landing pages** (`/functions/[suburb]`) for priority suburbs — Clyde North, Cranbourne East/North, Botanic Ridge, Clyde, Hampton Park, Junction Village, Devon Meadows. Each: unique H1 ("Function Venue near {Suburb}"), locally-specific intro (distance, landmarks, "minutes from {suburb}"), the shared packages, a testimonial, `BreadcrumbList` + `Service` schema, and a link back to `/functions`. **No doorway pages** — each must carry genuinely useful, distinct content.

**Local links & PR:** sponsor local clubs (Cranbourne FC, Casey Cardinia) and earn links from their sites; get listed by City of Casey / Casey Cardinia tourism; local press for the heritage angle (108 years); partner with nearby venues (Botanic Gardens, Casey Fields events).

---

## 7. Function Venue SEO

Functions are the highest-value, least-competitive opportunity.
- **Occasion pages** (as sections or child routes): birthdays (18th/21st/30th/40th/50th), engagements, corporate/EOFY, Christmas functions, wakes, community/club — each targeting "{occasion} venue Cranbourne".
- **Transparent pricing is an SEO + CRO asset** — the published $1,400 / $2,500 packages match "function packages Cranbourne price" intent that competitors hide.
- Schema: `Service` + `Offer` per package with `areaServed`. Rich media gallery (`ImageObject`).
- Capture "near me" via the `/functions/[suburb]` cluster + GBP "Function room facility" category.
- Seasonal pushes: **Christmas functions (Aug–Nov)** and **EOFY (Apr–Jun)** — publish/refresh dedicated content ahead of each season.

---

## 8. Dining SEO

- `/menu` as a **crawlable HTML menu** (not a PDF/image) with `Menu` schema and `Offer` prices — this is what ranks for "menu" and "prices" queries and feeds Google's food attributes.
- Dedicated intent surfaces: kids' menu ("kids eat pub cranbourne"), dietary ("gluten free / vegetarian pub meals cranbourne"), Sunday roast, share plates, grill/steak.
- Space pages (`/eat-drink`, `/beer-garden`, `/cafe`) each target a distinct dining intent (sit-down bistro, outdoor, casual café) — no overlap.
- Enable GBP menu + "Order/Reserve" links; keep dish names descriptive for long-tail matches.
- Photos with descriptive alt ("chicken parmigiana at Kelly's Hotel Cranbourne") support image search.

---

## 9. FAQ SEO

- `/faqs` uses **`FAQPage` schema** (wired) — eligible for expandable FAQ rich results and "People also ask" capture.
- Group by intent (Visiting, Dining & Bookings, Functions, Gift Cards) and phrase questions exactly as people search: "Is there parking at Kelly's Hotel?", "Do I need to book a table?", "How do I book a function?".
- Sprinkle mini-FAQ blocks (2–3 Q&As with FAQ schema) on `/functions`, `/beer-garden`, `/book` to win page-specific PAA.
- Keep answers concise (40–55 words) and lead with the direct answer for snippet eligibility.

---

## 10. Technical SEO

**⚠️ Priority — rendering/indexation.** The site is a client-rendered SPA (Vite + React Router). Google can render JS, but for reliable indexation of titles, descriptions and JSON-LD across all routes, **add prerendering or SSR** before launch — migrate to **Next.js** (best) or add `vite-plugin-ssr`/prerender so each route ships static HTML with its meta already in the source. This is the single most important technical action for the SEO goal.

**Core Web Vitals / performance** (already strong foundations): LCP < 2.5s — preload the hero image, `font-display: swap` (in place), lazy-load below-fold images (in place), serve WebP/AVIF via `srcset`, compress the hero video/poster. CLS ~0 — explicit image dimensions. INP — motion is transform/opacity only and respects reduced-motion.

**Crawl & indexation**
- `robots.txt` + `sitemap.xml` generated (submit sitemap in Search Console).
- Self-referencing canonical on every page (the `<Seo>` component sets it).
- Clean 200s; real **404** page (in place) returns proper status once SSR'd; 301 any legacy URLs.
- Unique title + meta description per route (in place); no duplication.

**Foundations**
- HTTPS + HSTS; www↔non-www canonical (pick one, 301 the other).
- Mobile-first, responsive, ≥16px text, ≥44px targets, no horizontal scroll (in place).
- Descriptive alt text on all images (enforced in the CMS schema).
- XML sitemap auto-generated at build (include location/blog URLs as they ship); `lastmod` accurate.
- Structured-data monitoring + Search Console + GA4 + Bing Webmaster Tools.

---

## 11. Sitemap Strategy

- **XML sitemap** at `/sitemap.xml` (generated) — priorities weighted to commercial value (home 1.0; book & functions 0.9; menu & whats-on 0.8), `changefreq` matched to real update cadence. Regenerate at build so `lastmod` is truthful.
- **Segment as it grows:** a sitemap index with child sitemaps for `pages`, `events`, `functions-locations`, `blog` once volumes justify it.
- **Image sitemap** (or `image:image` entries) for the gallery to feed Google Images.
- Submit in Search Console + Bing; reference in `robots.txt` (done).
- **HTML sitemap / footer** already distributes internal links for users and crawlers.

---

## 12. Content Recommendations

**Foundation (now):** tighten every page's H1/title/meta to §3; ensure crawlable HTML menu; publish FAQ; build the `/functions/[suburb]` cluster (start with Clyde North, Cranbourne East, Botanic Ridge).

**Ongoing content engine** (local relevance + freshness + link bait):
- **Events cadence** — keep `/whats-on` current; a Google Post per event.
- **Seasonal landing content** — Christmas functions (from Aug), EOFY functions (from Apr), Melbourne Cup lunch (Oct), Mother's/Father's Day, footy finals, school-holiday family deals.
- **Local guide posts** (a light `/blog` or news section): "Best Sunday roast in Cranbourne", "Where to watch the AFL in Cranbourne", "21st birthday venue ideas in Casey", "Things to do near the Royal Botanic Gardens Cranbourne" — target long-tail + earn local links.
- **Heritage story** — the 108-year "bona fide traveller" narrative is genuine PR bait for local media and a strong E-E-A-T signal.
- **Review-generation content** — post-visit flows that route happy guests to Google.

**Cadence:** 1 evergreen/local post per 2 weeks + weekly GBP posts + monthly seasonal refresh. Every post links to a money page with descriptive anchors.

---

## 13. 90-Day Roadmap

**Days 0–30 (foundation & GBP)**
Prerender/SSR decision + implement · finalise titles/meta (§3) · submit sitemap + robots · GBP fully optimised (categories, attributes, photos, booking/menu links) · fix NAP citations · validate all schema · launch review-generation flow.

**Days 31–60 (content & location)**
Build `/functions/[suburb]` cluster (top 6 suburbs) · crawlable menu + Menu schema · occasion function sections + Service schema · FAQ expansion + on-page mini-FAQs · first 3 local guide posts · weekly GBP posts.

**Days 61–90 (authority & scale)**
Local link outreach (clubs, Casey directories, press for the heritage angle) · image sitemap + gallery optimisation · seasonal landing (whichever season is next) · monitor Search Console (impressions, positions, CTR), iterate titles on low-CTR winners, expand keywords that gain traction.

**Ongoing:** track map-pack positions for the money terms, review velocity/rating, non-brand organic clicks, direction requests & calls from GBP, and function-enquiry conversions from organic.
