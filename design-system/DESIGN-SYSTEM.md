# Kelly's Hotel — Premium Hospitality Design System

**Version 1.0 · Foundation release**
*Warm · Elegant · Timeless · Family-Owned · Community-Focused · Historic yet Modern*

> This is the single source of visual truth for the Kelly's Hotel website. **Build every reusable pattern here before any page is designed.** Pages are assembled from these tokens and components — nothing is invented at the page level. Files in this folder:
> - `tailwind.config.js` — Tailwind token layer
> - `tokens.css` — framework-agnostic CSS variables (mirror of the config)
> - `components.html` — living component library / style guide (open in a browser)
> - `DESIGN-SYSTEM.md` — this document

---

## 1. Brand Direction

**Who we are:** A fourth-generation family pub in Cranbourne, serving locals since 1917. The design must feel like the venue: warm timber and brass, a green beer garden under old elms, a Sunday roast, four generations of welcome — expressed with modern, uncluttered digital craft.

**Design principles**

1. **Warmth over sterility.** Cream paper, warm-tinted shadows, ink that reads brown-black, never cold grey. The screen should feel lamp-lit, not fluorescent.
2. **Heritage worn lightly.** Fraunges' old-style serif and brass detailing signal 1917; generous whitespace, clean sans body, and fast, tidy layouts signal *now*. Historic **and** modern — never a themed "vintage" pastiche.
3. **Quiet luxury.** Restraint is the premium signal: one accent per view, confident type, real photography, no gradient soup or decorative clutter.
4. **Community first, conversion always.** Every screen tells the family story *and* offers one obvious next action (Book · Enquire · Order).
5. **Legible for everyone.** A broad, multigenerational, multicultural Cranbourne audience — WCAG 2.2 AA is the floor, not the ceiling.

**Voice & tone (for microcopy):** genuine, generous, unpretentious, proud. "Pull up a chair." "Your local since 1917." Warm and plainspoken — never corporate, never try-hard.

**Brand keyword → design mapping**

| Keyword | Expressed as |
|---|---|
| Warm | Cream/linen surfaces, brass accent, warm-tinted shadows |
| Elegant | Fraunces display serif, generous spacing, thin brass rules |
| Timeless | Bottle-green + gold, classic layout, no trend-chasing effects |
| Family-Owned | Heritage eyebrows ("Est. 1917"), real portraits, signature script flourish |
| Community-Focused | Photography of people, "your local" language, events surfaced |
| Historic yet Modern | Old-style serif + clean sans; classic palette + fast, minimal UI |

---

## 2. Color Palette

Bespoke to an Australian heritage pub — deliberately **not** the generic navy/gold hotel template. Three brand hues on a warm neutral canvas.

### Core hues

| Role | Token | Hex | Use |
|---|---|---|---|
| **Primary — Heritage Green** | `green-600` | `#2C4B38` | Primary buttons, headers, brand fields, links |
| Primary hover | `green-700` | `#21382A` | Hover/active on primary |
| **Accent — Antique Brass** | `brass-500` | `#B4863B` | Decorative accent, rules, icons, gold CTA fill |
| Accent as text | `brass-700` | `#785828` | Brass used as *text* on light (AA-safe) |
| **Secondary — Oxblood/Wine** | `wine-600` | `#6B2A2A` | Functions/occasions, secondary CTAs, warmth |
| Warm highlight — Clay | `clay-500` | `#B4623C` | Badges, seasonal tags, illustration |

### Warm neutrals (canvas & ink)

| Token | Hex | Use |
|---|---|---|
| `cream-50` | `#FBF8F2` | Page background |
| `cream-100` | `#F5EFE3` | Muted section / raised surface |
| `cream-200` | `#EAE0CE` | Chips, hairlines on cream |
| `surface` | `#FFFFFF` | Cards, inputs |
| `sand-300` | `#D9CBB2` | Default borders |
| `taupe-400` | `#B3A488` | Disabled, placeholder |
| `stone-500` | `#857A66` | Meta/subtle text |
| `ink-700` | `#4A423A` | Muted/secondary text |
| `ink-800` | `#2E2A24` | Body text |
| `ink-900` | `#211E18` | Headings (warm near-black) |

Each hue ships a full **50–900 scale** (see `tailwind.config.js`) so tints/shades are consistent and never eyeballed.

### Usage ratio (the 60/30/10 discipline)
- **60%** warm neutral canvas (cream/white/ink)
- **30%** heritage green (structure, primary actions, footer)
- **10%** brass + wine (accent, occasion, emphasis)

Never let brass exceed ~10% of a view — its premium signal comes from scarcity.

### Contrast rules (must-follow — see §12)
- ✅ White text on `green-600`, `green-700`, `wine-600` (AA/AAA).
- ✅ `ink-800`/`ink-900` on `cream-50`, `cream-100`, `white` (AAA).
- ✅ `ink-700` on `cream-50` (AA for body).
- ⚠️ **Brass is decorative, not body text.** `brass-500` on cream fails AA for small text — use `brass-700` for brass-colored text, or reserve `brass-500` for large display/icons/borders.
- ⚠️ **Gold (brass-500) buttons use dark ink text** (`ink-900`), never white.

---

## 3. Typography System

Two workhorse families (+ one optional flourish). Load only the weights listed — performance is a design feature.

| Family | Font | Role |
|---|---|---|
| **Display** | **Fraunces** (opsz serif) | Headings, hero, numerals, pull quotes. Warm old-style character = historic yet modern. |
| **Body / UI** | **Inter** | Body copy, UI, labels, buttons, forms. Clean, legible, accessible. |
| Flourish (optional) | **Marcellus** | Small-caps eyebrows ("EST. 1917"), signature moments. Use sparingly. |

### Type scale (modular)

| Token | Size / line-height | Font | Typical use |
|---|---|---|---|
| Display | 60–96px | Fraunces 600 | Hero headline |
| `4xl`–`5xl` | 36–48 / 44–52 | Fraunces 600 | Section titles |
| `3xl` | 30 / 38 | Fraunces 600 | Sub-section / card feature |
| `2xl` | 24 / 32 | Fraunces 500 | Card titles |
| `xl` | 20 / 30 | Inter 600 | Lead paragraph, small headings |
| `lg` | 18 / 28 | Inter 400 | Intro body |
| `base` | 16 / 26 | Inter 400 | **Body (min 16px, always)** |
| `sm` | 14 / 20 | Inter 500 | Meta, captions, labels |
| `xs` | 12 / 16 | Inter 600 | Eyebrows/overline (uppercase, `tracking-widest`) |

### Rules
- **Headings:** Fraunces, `tracking-tight` (−0.02em) at 4xl+, weight 600. Sentence case for warmth (avoid shouty all-caps except eyebrows).
- **Body:** Inter 400, line-height 1.625, max width `68ch` (65–75 char line length).
- **Eyebrow/overline:** `xs`, uppercase, `tracking-widest` (0.18em), `brass-700` or `green-600` — the heritage signature device.
- **Numerals:** Fraunces for hero stats ("2,500 locals a week", "Est. 1917") — its old-style figures are a brand asset.
- **Never** more than 2 families on a screen (Marcellus counts as a special-occasion third).

---

## 4. Spacing System

Base unit **4px**, composed on an **8pt rhythm**. Use only scale steps — no arbitrary values.

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128`

| Context | Spacing |
|---|---|
| Inline gap (icon↔label) | 8 |
| Compact stack (form rows, list items) | 12–16 |
| Card padding | 24 (mobile) → 32 (desktop) |
| Between related blocks | 24–40 |
| **Section vertical rhythm** | 64 mobile → 96 desktop (`clamp(4rem, 8vw, 6rem)`) |
| Page gutters | 16 mobile → 24 tablet → 32+ desktop |

**Rule of proximity:** related items closer, groups separated by ≥ one step larger than internal spacing. Whitespace is the primary premium cue — when unsure, add more.

---

## 5. Grid System

- **Container:** max `1280px` (`max-w-container`); immersive/hero sections may go `1440px` (`max-w-wide`). Content is centered with responsive gutters.
- **Columns:** 12-column fluid grid, `gap-6` (24px) desktop / `gap-4` (16px) mobile.
- **Column behavior:**
  - Mobile (`<640`): 1 column, everything stacks.
  - Tablet (`640–1024`): 2 columns for cards/features.
  - Desktop (`≥1024`): 3–4 columns for card grids; 12-col for editorial/asymmetric layouts.
- **Editorial asymmetry:** hero and story sections use a 7/5 or 8/4 split (image ↔ text) for an elegant, non-boxy feel.
- **Vertical rhythm:** every section is a `<section>` with the section spacing token top & bottom; alternate `cream-50` / `cream-100` backgrounds to segment the page without borders.
- **Line length:** text columns capped at `68ch` regardless of grid width.

---

## 6. Card Designs

Cards are the primary content module (spaces, menus, functions, events, gift cards). One shared anatomy, themed variants.

**Base anatomy:** `surface` white background · `radius-lg` (12px) · `border` `sand-300` · `shadow-sm` at rest → `shadow-md` + `-translate-y-0.5` on hover (`ease-warm`, 200ms) · padding 24/32 · `cursor-pointer` if interactive.

| Variant | Use | Distinctive treatment |
|---|---|---|
| **Standard** | Generic content | White, hairline border, brass eyebrow + Fraunces title |
| **Media / Space card** | Bistro, Deck, Café Bar, Sports Bar | 16:9 or 4:3 image top, `radius-lg` clipped, title over/under, "Explore →" |
| **Function occasion** | Birthdays, Corporate, Christmas | `wine-600` top accent bar, price chip (`brass-100`/`brass-800`), "Enquire" CTA |
| **Menu item** | Dish rows | Borderless, dotted-leader between name and price, dietary chips (GF/V/VG) |
| **Event** | What's On | Date block (Fraunces numerals) left, details right, "Book"/"Add to calendar" |
| **Gift card** | Commerce | Brass-foil visual, `shadow-brass`, amount selector, "Buy now" |
| **Testimonial** | Social proof | `cream-100` fill, no border, brass quote mark, 5-star row, name + suburb |

**Rules:** entire card is one clickable target (not just the button); hover shifts **elevation and color, never layout size**; images always have `alt`; one primary action per card.

---

## 7. Button Styles

Height **44px min** (touch), `radius-md` (8px), Inter 600, `px-6`, `transition-colors`/transform 200ms `ease-warm`, always `cursor-pointer`, always a visible focus ring.

| Variant | Fill / text | Use |
|---|---|---|
| **Primary** | `green-600` bg, white text → hover `green-700` | Main action: Book a Table |
| **Gold / Feature** | `brass-500` bg, **`ink-900` text** → hover `brass-600`, `shadow-brass` | Hero / high-emphasis conversion |
| **Secondary (Wine)** | `wine-600` bg, white text → hover `wine-700` | Functions / occasions |
| **Outline** | Transparent, `1.5px green-600` border + text → hover `green-600` bg / white | Secondary actions |
| **Ghost / Text** | `green-700` text, no fill → hover `green-50` bg | Tertiary, in-card links |
| **On-dark** | `cream-50` bg, `green-800` text (on photo/footer) | Hero over imagery |

**States (all variants):** default · hover · **focus-visible** (2px brass ring, 2px offset) · active (translate-y-px) · disabled (`taupe-400` bg / muted text, `cursor-not-allowed`) · **loading** (spinner + disabled, label → "Booking…"; reserve width to avoid shift).

**Sizing:** sm 36px (`text-sm`), md 44px (default), lg 52px (`text-lg`, hero). Icon-only buttons: 44×44 with `aria-label`. Link buttons use an underlined-on-hover brass/green text treatment with a trailing "→".

---

## 8. Form Styles

Forms carry real revenue (booking, **function enquiry**, gift cards) — clarity and trust are paramount.

- **Field:** white bg, `1.5px sand-300` border, `radius-sm` (4px→can use md), height 48px, `px-4`, `text-base` (16px — prevents iOS zoom), `ink-800` text.
- **Label:** always visible above field (`sm`, 500, `ink-800`), linked via `for`/`id`. Never placeholder-as-label.
- **Placeholder:** `taupe-400`, example text only.
- **Focus:** `green-600` border + 3px `green-100` glow ring (`shadow` focus), never remove outline.
- **Helper text:** `sm`, `stone-500`, below field.
- **Required:** brass asterisk + "required" in aria; mark optional fields instead where most are required.
- **Error:** `wine-400` border, `wine-600` message with inline icon **below** the field, `aria-invalid` + `aria-describedby`. Never color-only — always text + icon.
- **Success:** `green-500` check + confirming message.
- **Select / date / guest-count:** native controls styled to match; large tap targets; guest-count stepper 44px hit areas.
- **Controls:** checkboxes/radios `green-600` when checked; toggles brass-filled when on.
- **Submit:** primary or gold button, full-width on mobile, loading state on async, inline validation on blur (not on every keystroke).
- **Function enquiry pattern:** short by default (name, contact, date, guests, occasion) with progressive disclosure for detail — plus an **instant auto-response** promise shown near the button ("We'll call you back within one business day").

---

## 9. Navigation Styles

**Header (desktop)**

- Floating, `cream-50/90` with `backdrop-blur`, hairline `sand-300` bottom border, `shadow-sm` after scroll. `z-header` (30). Height 72–80px.
- **Left:** Kelly's wordmark (Fraunces) + "Est. 1917" micro-eyebrow.
- **Center/right:** primary nav — Eat & Drink · Drive-Thru · Functions & Events · What's On · Gift Cards. Inter 500, `ink-800`, hover `green-700` with an animated brass underline (transform-based, no layout shift).
- **Far right:** **Book a Table** primary button (always visible) + Call icon.
- **Dropdowns:** for "Eat & Drink" / "Functions" — cream panel, `shadow-lg`, `radius-lg`, grouped links with subtle icons; open on click/tap (not hover-only) for accessibility.
- **Active page:** persistent brass underline + `green-700` text.

**Mobile nav**

- Sticky header (logo + Book button + hamburger, all ≥44px).
- Full-screen or slide-in drawer (`z-modal`), cream bg, large Fraunces links stacked with generous spacing, section groups, socials + phone at the bottom.
- **Persistent bottom action bar** (mobile only, `z-sticky`): **Book · Enquire · Order · Call** — the core conversion rail, thumb-reachable.
- Trap focus in the open drawer; close on Esc and backdrop tap; restore focus to the trigger.

**Breadcrumbs:** on deep pages (Functions → Birthdays), `sm`, `stone-500`, brass separators.

---

## 10. Footer Design

A warm, information-rich anchor — the "back of house" that reassures and converts.

- **Background:** `green-800` (deep heritage), `cream-50` text, brass rules and headings-accents. Dark, grounding close to every page.
- **Top band — conversion:** "Your local since 1917" line + the four CTAs (Book · Enquire · Order · Gift Cards) as on-dark buttons, and a **newsletter/SMS sign-up** ("Specials, events & offers").
- **Columns (4, collapsing to accordion on mobile):**
  1. **Visit** — address (38–56 High St, Cranbourne), map link, parking note, hours (incl. late trade).
  2. **Explore** — Eat & Drink, Functions, What's On, Our Story, Careers.
  3. **Services** — Drive-Thru, Bottle Shop, Gift Cards, Sports Bar & Gaming.
  4. **Connect** — phone `(03) 5996 1004`, Facebook, Instagram, TripAdvisor icons.
- **Signature strip:** Fraunces wordmark + short heritage line + a script "since 1917" flourish (Marcellus).
- **Legal bar:** `sm`, muted — Liquor Licence 31909150 · Responsible Gambling Code of Conduct · Privacy · Terms · Accessibility · © Kelly's Hotel.
- Brass top hairline separates footer from page; ample vertical padding (64–96px).

---

## 11. Mobile Design Rules

Mobile is the primary experience (near-me / open-now / book-now behavior dominates pub traffic).

1. **Viewport:** `width=device-width, initial-scale=1`. No horizontal scroll at 320–430px.
2. **Body text ≥ 16px** everywhere (also prevents iOS input zoom). Line-height 1.5+.
3. **Touch targets ≥ 44×44px**, ≥ 8px apart. Primary actions in the thumb zone (bottom).
4. **Persistent bottom action bar:** Book · Enquire · Order · Call — always reachable.
5. **One primary action per screen;** secondaries demoted, never competing.
6. **Layout:** single column; cards full-width; section spacing `clamp(4rem, 8vw, 6rem)`; gutters 16px.
7. **Tap, not hover:** never rely on hover for information; all menus/dropdowns work on tap.
8. **Media:** responsive `srcset`/WebP, lazy-load below fold, explicit width/height to reserve space (no layout shift). Hero image art-directed/cropped for portrait.
9. **Forms:** correct `inputmode`/`type` (tel, email, date), full-width inputs & submit, minimal fields, native pickers.
10. **Performance budget:** LCP < 2.5s on 4G; defer non-critical JS; system-font fallback while Fraunces/Inter load (`font-display: swap`).
11. **Sticky header stays slim** (logo + Book + menu); collapse the rest.
12. **Respect `prefers-reduced-motion`** and safe-area insets (notch/home indicator) on the bottom bar.

---

## 12. Accessibility Standards (WCAG 2.2 AA — the floor)

**Color & contrast**
- Body text ≥ **4.5:1**, large text (≥24px / ≥19px bold) ≥ **3:1**, UI components/borders ≥ **3:1**.
- Approved text-on-bg pairs only (see §2). **Brass-500 is decorative** — text uses `brass-700`; gold buttons use `ink-900` text.
- **Never color-only:** errors, states, chips also use text/icon/shape.

**Keyboard & focus**
- Every interactive element reachable and operable by keyboard; visible **focus-visible** ring (2px brass, 2px offset) — never `outline:none` without a replacement.
- Logical tab order = visual order; skip-to-content link first.
- Menus/modals/drawers: focus trap, Esc to close, focus returned to trigger. Dropdowns openable via keyboard (not hover-only).

**Semantics & ARIA**
- Semantic landmarks (`header/nav/main/footer`), one `h1` per page, logical heading order.
- Icon-only buttons carry `aria-label`; decorative icons `aria-hidden`.
- Form inputs have associated `<label for>`; errors via `aria-invalid` + `aria-describedby`; required communicated in the accessible name.
- Images: meaningful `alt`; decorative images `alt=""`.

**Touch & motion**
- Targets ≥ 44×44px (WCAG 2.5.8 / touch guidance).
- Honor `prefers-reduced-motion`; no essential info conveyed by motion alone; no auto-playing audio; no content flashing > 3×/sec.

**Content**
- Plain-language microcopy; link text descriptive ("Book a table", not "click here").
- Sufficient time / no surprise context changes on focus.
- Test at 200% zoom and with a screen reader before shipping any page.

**Pre-ship checklist:** contrast pass · keyboard-only pass · focus visible everywhere · labels+errors on all fields · alt text present · 320–430px no h-scroll · reduced-motion respected · one h1 + landmark structure.

---

## 13. Component Library Index

Build and verify these in `components.html` **before** page design. Each must ship all states (default/hover/focus/active/disabled/loading where applicable) and pass §12.

- **Foundations:** color swatches · type scale · spacing scale · elevation · radius
- **Actions:** buttons (6 variants × 3 sizes) · link buttons · icon buttons
- **Forms:** text/email/tel/date inputs · select · textarea · checkbox · radio · toggle · guest-stepper · field with helper/error · full booking + function-enquiry forms
- **Navigation:** desktop header + dropdown · mobile drawer · bottom action bar · breadcrumbs · pagination
- **Cards:** standard · media/space · function occasion · menu item · event · gift card · testimonial
- **Feedback:** badges/chips (GF/V/VG, "Family Favourite", price) · alerts · toast · skeleton loaders · empty states
- **Content blocks:** hero · eyebrow+title kit · stat row · section wrapper · footer · CTA band

> **Governance:** any new pattern is added *here first*, tokenized, contrast-checked, and documented — then reused across pages. This is how visual consistency scales.
