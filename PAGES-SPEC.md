# Kelly's Hotel — Site Pages Specification

13 pages built as routed React pages (`web/src/pages/`), all consuming the [design system](design-system/DESIGN-SYSTEM.md) and shared primitives (`<Seo>`, `<PageHero>`, `<CTABand>`, `<FaqAccordion>`). Global standards applied to every page:

- **SEO:** `<Seo>` sets a unique `<title>`, meta description, canonical URL, Open Graph tags, and per-page JSON-LD (Restaurant / BreadcrumbList / FAQPage / Event where relevant). One `<h1>` per page, logical heading order, descriptive link text.
- **Mobile:** single-column reflow, 16px+ text, ≥44px targets, persistent bottom action bar, `clamp()` section rhythm, no horizontal scroll.
- **Animations:** scroll-reveal (`Reveal`/`RevealGroup`), all gated by `prefers-reduced-motion`.
- **Accessibility:** WCAG 2.2 AA — skip link, landmarks, focus-visible rings, labelled controls, alt text, accordions/carousels keyboard-operable.

| Page | Route | Primary conversion goal | SEO focus (H1 + key terms) | UX strategy |
|---|---|---|---|---|
| **Eat & Drink** | `/eat-drink` | Book a table / view menu | "Eat & Drink in Cranbourne" · bistro, café bar, deck, dining | Hub overview of the 4 spaces → routes to Menu & Book |
| **Interactive Menu** | `/menu` | Book / order drive-thru | "Menu — Kelly's Hotel Cranbourne" · pub menu, kids menu, GF | Sticky category nav + filter (dietary), full dish list, Menu schema |
| **Beer Garden** | `/beer-garden` | Reserve the deck | "Beer Garden Cranbourne" · alfresco, deck, dog-friendly, sport | Immersive parallax hero → features → gallery → book |
| **Café** | `/cafe` | Visit / book | "Café Bar Cranbourne" · coffee, local wine, casual | Relaxed daytime story, drinks highlights, hours |
| **Functions** | `/functions` | **Online enquiry (top value)** | "Function Venue Cranbourne" · birthdays, corporate, EOFY, wakes | Occasions → transparent packages → catering → enquiry form |
| **Gift Cards** | `/gift-cards` | Buy gift card | "Gift Cards — Kelly's Hotel" · pub gift voucher Melbourne | Amount selector + purchase flow, gifting occasions |
| **Our Story** | `/our-story` | Brand affinity → book | "Our Story — Since 1917" · family owned, heritage, Kelly family | Full timeline, portraits, values; the emotional anchor |
| **Community** | `/community` | Newsletter / follow | "Community — Kelly's Hotel Cranbourne" · sponsorship, local | Stats, partners, initiatives, get-involved CTA |
| **Gallery** | `/gallery` | Book / follow IG | "Gallery — Kelly's Hotel" · photos, venue, food, functions | Filterable lightbox grid (venue/food/functions/events) |
| **What's On** | `/whats-on` | Book for an event | "What's On Cranbourne" · live sport, trivia, Melbourne Cup | Filterable events list, Event schema, add-to-calendar |
| **FAQs** | `/faqs` | Reduce friction → book/enquire | "FAQs — Kelly's Hotel" · parking, bookings, kids, functions | Searchable accordion, FAQPage schema, grouped topics |
| **Contact** | `/contact` | Directions / call / message | "Contact Kelly's Hotel Cranbourne" · address, phone, hours | Map, details, contact form, department routing |
| **Book a Table** | `/book` | **Complete a booking** | "Book a Table — Kelly's Hotel" · reservations Cranbourne | Focused booking form (party, date, time, area) → confirm |

### Per-page detail (conversion · animation · mobile highlights)

1. **Eat & Drink** — Cards for Bistro/Café/Deck/Sports Bar, each linking to Menu/Book. Reveal-stagger cards; hover lift. Mobile: stacked cards, sticky Book CTA.
2. **Interactive Menu** — Left/again sticky category rail (scroll-spy) + dietary filter chips; dish rows with dotted leaders + price + diet chips. Filter animates rows. Mobile: category chips become a horizontal sticky rail; single column.
3. **Beer Garden** — Reuses the parallax feature; adds a mini gallery + reservation CTA. Parallax disabled on mobile/reduced-motion.
4. **Café** — Warm daytime palette, coffee & local-wine highlights, hours card. Gentle fades. Mobile: image-first stack.
5. **Functions** — Occasion cards → packages ($1,400/$2,500) → catering platters → **enquiry form** (name/contact/date/guests/occasion) with instant-response promise + success state. Form fully labelled, inline validation. Mobile: sticky Enquire CTA.
6. **Gift Cards** — Preset amount buttons + custom, recipient details, delivery date; order summary. Buy button loading→success. Mobile: full-width controls, 16px inputs.
7. **Our Story** — Hero portrait, long-form timeline, values grid, "bona fide traveller" anecdote pull-quote. Sequential timeline reveal. Mobile: vertical spine timeline.
8. **Community** — Count-up stats, partner logos, initiatives cards, newsletter band. Count-up once, reduced-motion→static. Mobile: stacked.
9. **Gallery** — Category filter + accessible lightbox (keyboard: arrows/Esc, focus trap). Grid masonry. Mobile: 2-col grid, swipe lightbox.
10. **What's On** — Event cards (date block, category chip, book), filter by type, Event JSON-LD, "add to calendar" links. Mobile: single column, filter chips rail.
11. **FAQs** — Live text search filtering an accordion; grouped (Visiting/Dining/Functions/Gift Cards). ARIA disclosure pattern. Mobile: full-width rows.
12. **Contact** — Map + details + labelled contact form (reason dropdown) with success state. Tap-to-call/directions. Mobile: map-first.
13. **Book a Table** — Stepper-style booking: guests (stepper), date, time (slot chips), area (bistro/deck), contact; confirmation screen. Mobile: thumb-friendly, native pickers.
