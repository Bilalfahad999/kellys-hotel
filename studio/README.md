# Kelly's Hotel — Sanity Studio (CMS)

The content back-office for the Kelly's Hotel website. Everything the owner sees on the site is editable here — no code required.

## Getting started

```bash
cd studio
npm install
cp .env.example .env          # add your Sanity projectId (sanity.io/manage)
npm run dev                   # http://localhost:3333
# npm run deploy              # publish the Studio to <project>.sanity.studio
```

First run: create a project at [sanity.io/manage](https://sanity.io/manage), put the `projectId` in `.env`, then invite the owner as an **Editor**.

---

## Architecture

Three layers keep the model clean and the editing experience simple.

```
Objects (reusable field groups — never created on their own)
  seo · cta · blockContent · hoursDay · holidayEntry · menuItem · menuSection

Documents (collections — many of each, drag-to-order where it matters)
  menu · special · event · functionPackage · cateringPlatter
  galleryImage · heroSlide · review · communityInitiative · communityPartner

Singletons (one editable page each — cannot be duplicated or deleted)
  siteSettings · openingHours · homepage · functionsPage · ourStoryPage
  communityPage · seoSettings
```

### Owner task → where it lives

| Owner wants to manage | Type | Notes |
|---|---|---|
| **Menus** | `menu` (doc) | Sections → items, dietary tags, favourites, per-menu active toggle |
| **Specials** | `special` (doc) | Auto-hides after its end date; day-of-week targeting |
| **Events** | `event` (doc) | Sorted by date; past one-offs auto-hidden; recurring label supported |
| **Functions** | `functionPackage` + `cateringPlatter` (docs) + `functionsPage` (singleton) | Packages/platters shown automatically; page holds framing copy & enquiry emails |
| **Gallery** | `galleryImage` (doc) | Drag to reorder; category filter; alt text required |
| **Hero Images** | `heroSlide` (doc) | Assigned to a page; homepage can also take a video URL |
| **Opening Hours** | `openingHours` (singleton) | Weekly grid, seeded with all 7 days |
| **Holiday Hours** | `openingHours` (singleton) | Dated overrides; frontend only shows today + future |
| **Community Content** | `communityInitiative` + `communityPartner` (docs) + `communityPage` (singleton) | |
| **Reviews** | `review` (doc) | `approved` gate + `featured` for homepage |
| **Homepage Content** | `homepage` (singleton) | Welcome copy, stats, newsletter, curated featured refs |
| **SEO Metadata** | `seoSettings` (singleton) + `seo` field on each page singleton | Per-page overrides with sensible fallbacks |

---

## Relationships

- **Homepage → Menus / Specials / Reviews** via reference arrays (`featuredMenus`, `featuredSpecials`, `featuredReviews`). The owner curates the homepage by picking existing items — no duplicate content.
- **Hero Images → Pages** by a `page` value; the frontend queries `heroSlide` where `page == $page`.
- **Functions page → Packages / Platters**: not hard references — packages and platters are independent documents rendered automatically in `orderRank` order, so the owner just adds/removes/reorders them.
- **SEO fallback chain (frontend):** page singleton `seo` → `seoSettings.pages[page]` → `siteSettings.defaultSeo`.

All read patterns are in [`queries.ts`](queries.ts) — copy them into the web app with `@sanity/client`.

---

## Validation rules (highlights)

- **Required everywhere it matters:** titles, prices, event dates, review author/rating/source.
- **Images require alt text** (accessibility + SEO) on gallery, specials, events.
- **Times** validate against a 24-hour `HH:MM` pattern; after-midnight closes (e.g. `04:00`) are supported.
- **Date sanity:** special/event end must be after start; no two holiday entries or SEO pages share a key; weekly hours can't repeat a day.
- **Ratings** constrained 1–5. **Meta title/description** length warnings mirror Google truncation.
- **CTAs** conditionally require an internal path *or* an external href based on link type.

---

## Admin workflows

**Singletons are locked.** Site settings, hours, homepage and the page documents can't be created, duplicated or deleted — there's exactly one of each, opened straight from the sidebar. (Enforced in `sanity.config.ts` via `document.actions` + template filtering.)

**Ordering.** Hero images, gallery, function packages, platters and community items use **drag-to-reorder** lists (`@sanity/orderable-document-list`). The site renders them in that order.

**Publishing.** Draft → **Publish**. Drafts are invisible to the live site (the frontend reads published content via the CDN). The owner can safely work on a menu update and publish when ready.

**Review moderation.** New reviews default to `approved: false` and never appear until an editor ticks **Approved**. Tick **Feature on homepage** to surface the best ones.

**Time-limited content.** Specials and events disappear from the site automatically once their end date / start time passes — no manual cleanup, though old entries can be deleted.

**Seasonal hours.** Add a Holiday Hours row (e.g. *Christmas Day — Closed*, *Melbourne Cup — 11:00–late*); it overrides the weekly grid for that date and auto-expires from display afterwards.

**Roles.** Invite the owner/staff as **Editor** in sanity.io/manage; keep **Administrator** for the developer. Consider a read-only **Viewer** for anyone who only needs to look.

---

## Type safety (optional)

```bash
npm run typegen   # extracts schema + generates TS types for the frontend
```

Generates `sanity.types.ts` so the web app gets fully typed query results.
