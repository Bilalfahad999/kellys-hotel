# Kelly's Hotel — Homepage Design Specification

Design rationale for all 14 sections. Every section is built from the [design system](design-system/DESIGN-SYSTEM.md) tokens and follows one rule: **tell the family story *and* offer one obvious next action.** Built as production React components (`web/src/components/home/`).

Global animation strategy: scroll-triggered reveals (fade-up, 500ms, `ease-warm`), staggered children, subtle parallax on hero/imagery. **All motion respects `prefers-reduced-motion`** — reduced users get instant, static content. No motion carries information.

---

### 1. Cinematic Hero Video
- **UX reasoning:** 5-second test — a full-bleed moving image of the beer garden at golden hour communicates *warm, real, local* faster than any copy. Motion holds attention; the overlaid headline + dual CTA route the two highest-value intents immediately.
- **Layout:** Fullscreen (100svh) autoplay muted looping video with a warm dark scrim (bottom-weighted gradient) for text legibility. Eyebrow ("Est. 1917 · Cranbourne") → Fraunces display headline → sub-line → **Primary CTA "Book a Table"** + **Secondary CTA "Explore the Menu"** → animated scroll indicator.
- **Mobile:** `100svh` (handles browser chrome), art-directed portrait crop, headline scales via `clamp`, CTAs stack full-width, video falls back to a poster image on data-saver/reduced-motion; the persistent bottom action bar sits above.
- **Animation:** Slow Ken-Burns zoom on video; headline/CTAs fade-up staggered on load; scroll chevron gentle bounce (disabled on reduced-motion). Video pauses when off-screen (perf).
- **Conversion purpose:** Capture booking intent in the first viewport; secondary CTA feeds browsers into the dining funnel.

### 2. Welcome Section
- **UX reasoning:** After spectacle, ground the visitor with a warm, human introduction — the "who we are" that builds trust and sets the heritage tone.
- **Layout:** Editorial 7/5 split — left: eyebrow + Fraunces heading + two short paragraphs + signature ("The Kelly Family"); right: portrait/venue image with a brass frame detail and a floating "Since 1917 · 4 generations" stat chip.
- **Mobile:** Stacks (text over image); stat chip inline; centered.
- **Animation:** Text fade-up left, image fade-in with slight scale; stat chip pops last.
- **Conversion purpose:** Trust + brand affinity (micro-conversion). Soft link to "Our Story."

### 3. Signature Dining
- **UX reasoning:** Dining is the primary revenue driver and #1 pre-visit research need. Present the venue's spaces as desirable, distinct experiences.
- **Layout:** Section intro + 3 media cards (Bistro · Café Bar · Alfresco Deck) in a 3-col grid, each with image, brass eyebrow, Fraunces title, one line, "Explore →". A "View Full Menu" primary CTA anchors the block.
- **Mobile:** 1-col stacked cards; CTA full-width.
- **Animation:** Cards stagger-reveal on scroll; hover lifts card (elevation + image zoom), no layout shift.
- **Conversion purpose:** Drive table bookings and menu views; segment diners by space.

### 4. Interactive Food Showcase
- **UX reasoning:** Food photography sells. Interactivity (filter/tabbed categories) increases dwell time and lets each audience self-select (mains, share plates, kids, desserts).
- **Layout:** Category tabs (Share · Mains · From the Grill · Kids · Sweet) filtering an animated masonry/grid of dish cards (image, name, price, dietary chips). "Family Favourite" badges guide choice.
- **Mobile:** Tabs become a horizontal scroll chip row; grid → 1–2 col; lazy-loaded images.
- **Animation:** Filtered items animate in/out with layout transitions (framer `AnimatePresence` + `layout`); reduced-motion → instant swap.
- **Conversion purpose:** Deepen appetite/intent → "Book a Table" / "Order Drive-Thru" CTAs beneath.

### 5. Beer Garden Feature
- **UX reasoning:** The 80-seat deck under the Chinese Elms is the signature, ownable, photogenic differentiator — it deserves an immersive, full-width moment.
- **Layout:** Full-bleed parallax image band with a glass/cream content card: eyebrow, Fraunces headline, short copy, feature list (80 seats · open late · big-screen sport · dog-friendly), CTA "Reserve on the Deck."
- **Mobile:** Image top, card below (no parallax — static for perf); features as a 2-col list.
- **Animation:** Background parallax on scroll; content card fade-up; feature ticks stagger.
- **Conversion purpose:** Differentiation + booking intent for the highest-atmosphere space.

### 6. Functions Showcase
- **UX reasoning:** Functions are the **highest-value, most under-converted** line (currently phone-only). The homepage must surface transparent packages and route to the online enquiry funnel.
- **Layout:** Two occasion cards (Celebrations from $1,400 · Corporate/EOFY) with wine accent + price chips, plus a compact "Enquire in 60 seconds" panel (or CTA to the form). Trust line: "Trusted for celebrations since 1917."
- **Mobile:** Cards stack; sticky "Enquire" CTA; price chips prominent.
- **Animation:** Cards stagger-reveal; wine accent bar draws in; hover lift.
- **Conversion purpose:** #1 revenue unlock — capture function enquiries 24/7.

### 7. Community Section
- **UX reasoning:** "Community-focused" is a brand pillar; showing real local involvement (clubs, sport, causes) deepens loyalty and local SEO relevance.
- **Layout:** Warm band (cream-100) with a short manifesto + a row of community proof points / partner logos / photo strip ("2,500 locals a week"). Optional stat row.
- **Mobile:** Stacked; logos wrap in a scrollable row.
- **Animation:** Count-up on stats (once, reduced-motion → static final value); logos fade-in.
- **Conversion purpose:** Retention/affinity; supports newsletter + repeat visitation.

### 8. Historical Timeline Preview
- **UX reasoning:** 100+ years is the un-fakeable asset. A teaser timeline creates emotional depth and a reason to explore "Our Story."
- **Layout:** Horizontal timeline with 4–5 milestones (1917 Motor Club Hotel · Kelly family · 4 generations · today), Fraunces year numerals on a brass rule, each with a caption. "Read our full story →".
- **Mobile:** Vertical timeline with a left brass spine; snap-scroll optional.
- **Animation:** Milestones reveal sequentially as the brass line "draws" on scroll; reduced-motion → all visible.
- **Conversion purpose:** Brand differentiation + funnel to Our Story (micro-conversion).

### 9. Awards Section
- **UX reasoning:** Third-party credibility reduces risk and elevates the "premium" perception. Best kept understated/elegant, not badge-spammy.
- **Layout:** Slim band, centered eyebrow "Recognition," a refined row of award marks/laurels (year + title), muted on cream.
- **Mobile:** 2-col grid of award marks.
- **Animation:** Gentle fade-in stagger; no heavy motion (credibility = calm).
- **Conversion purpose:** Trust amplification supporting all CTAs.

### 10. Reviews Section
- **UX reasoning:** Social proof is the strongest conversion lever for hospitality. Real guest voices + star ratings + suburb names build local trust.
- **Layout:** Section intro with aggregate rating, then a testimonial carousel/grid (3 up desktop) using the testimonial card (quote mark, 5 stars, quote, name + suburb, source). Links to Google/TripAdvisor.
- **Mobile:** Swipeable single-card carousel with dots; large tap targets.
- **Animation:** Auto-advance (pausable, reduced-motion → static grid); cards fade/slide.
- **Conversion purpose:** De-risk the booking decision right before the map/CTA.

### 11. Instagram Feed
- **UX reasoning:** Fresh, real UGC signals a living venue and feeds the "reason to return." Also grows the social following (owned-ish audience).
- **Layout:** "@kellyshotel" heading + follow CTA, then a 6-tile responsive grid of recent posts with hover overlay (heart/like icon), each linking out.
- **Mobile:** 2–3 col grid, lazy-loaded, tap opens post.
- **Animation:** Tiles fade-in stagger; hover overlay fade (tap-safe on mobile).
- **Conversion purpose:** Social growth + freshness/trust; low-pressure engagement.

### 12. Newsletter Signup
- **UX reasoning:** The site currently captures no audience. A single-field email/SMS capture with a clear value exchange ("specials, events & offers") builds the owned list that powers repeat revenue.
- **Layout:** Warm green band, centered: Fraunces headline, one line of value, inline email field + "Sign Up" button, privacy microcopy. Success state inline.
- **Mobile:** Field + button stack full-width; 16px input (no zoom).
- **Animation:** Fade-up; success check animates in; button loading state.
- **Conversion purpose:** Owned-audience capture — the compounding retention engine.

### 13. Map & Location
- **UX reasoning:** "Where/when/how do I get there" is a top intent. Reduce friction to visit: map, address, hours, parking, directions, call.
- **Layout:** 2-col — left: embedded map (Cranbourne); right: address, hours (incl. late trade), parking note, phone, "Get Directions" + "Call" buttons, drive-thru callout.
- **Mobile:** Map on top (16:9), details below; tap-to-call and tap-to-directions.
- **Animation:** Fade-in; map lazy-loads (deferred iframe) for perf.
- **Conversion purpose:** Convert intent to a physical visit / walk-in.

### 14. Footer
- **UX reasoning:** The information-rich anchor + last-chance conversion band (per design system §10).
- **Layout:** Deep green, brass rule, conversion band (4 CTAs + newsletter), 4 link columns (Visit · Explore · Services · Connect), signature strip, legal bar (Licence 31909150, Responsible Gambling).
- **Mobile:** Columns collapse to accordions; CTAs stack; bottom action bar remains.
- **Animation:** Minimal — subtle link hovers only.
- **Conversion purpose:** Catch every unconverted intent; reinforce trust + contact.

---

**Order logic (conversion narrative):** Spectacle (Hero) → Trust (Welcome) → Desire (Dining, Food, Beer Garden) → Revenue (Functions) → Affinity (Community, Timeline, Awards) → Proof (Reviews, Instagram) → Capture (Newsletter) → Act (Map) → Safety-net (Footer). Booking/enquiry CTAs recur throughout; the mobile bottom action bar makes the core actions omnipresent.
