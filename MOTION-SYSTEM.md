# Kelly's Hotel — Motion System

A cohesive, premium motion language built on **Framer Motion** (single runtime for the whole app) with **GSAP used in exactly one place** where it genuinely wins: the scroll-scrubbed heritage timeline. Everything is transform/opacity-driven (60fps, GPU-composited), mobile-optimised, and degrades to fully static under `prefers-reduced-motion`.

Source: [`web/src/motion/`](web/src/motion). One import surface: `import { … } from '../motion'`.

## Architecture

```
motion/
├── tokens.ts        Source of truth: EASE, DUR, DIST, STAGGER, SPRING, VIEWPORT
├── variants.ts      Framer variants: fadeUp, fadeIn, scaleIn, blurIn, maskChild, pageVariants
├── hooks.ts         useReducedMotion, useIsTouch, useMotionEnabled
├── Reveal.tsx       Reveal / RevealGroup / RevealChild  (scroll reveals)
├── AnimatedText.tsx Word-mask heading reveal
├── ImageReveal.tsx  Brass-curtain wipe + settle (+ optional parallax)
├── MotionCard.tsx   Hover-lift card (no layout shift; touch-safe)
├── Magnetic.tsx     Cursor-magnet CTA (desktop only)
├── Pop.tsx          Spring confirmation accent
├── PageTransition   Route fade (persistent header/footer)
├── ScrollProgress   Brass reading-progress bar
├── LoadingScreen    Branded first-load preloader
└── index.ts         Barrel export + system docs
```

`web/src/lib/motion.tsx` remains as a backward-compatible primitives module (the original `Reveal`/`fadeUp`/`stagger` used across sections); the new `motion/` module is the richer, canonical system.

## Design principles

1. **One hand drew it.** All timing/easing comes from `tokens.ts`. House ease is `warm` = `cubic-bezier(0.22,1,0.36,1)` — a gentle ease-out, never a bounce (except deliberate `SPRING.pop` on confirmations).
2. **Restraint = premium.** Small travel (12–48px), short durations (micro < 0.3s, reveals 0.5–0.8s), one motion idea per view.
3. **60fps contract.** Hot paths animate only `transform` + `opacity`. `blur` is hero-only and never on mobile. Off-screen hero video is paused.
4. **Accessibility first.** Every component checks `useReducedMotion` and renders static (no transform/opacity tweening). Hover flourishes never fire on touch (`useIsTouch`). Motion never conveys information alone.

## The twelve deliverables — where they live

| # | Motion | Implementation |
|---|---|---|
| 1 | **Page transitions** | [`PageTransition`](web/src/motion/PageTransition.tsx) — pathname-keyed fade inside the persistent [`Layout`](web/src/components/Layout.tsx); header/footer never remount |
| 2 | **Hero animations** | [`Hero`](web/src/components/home/Hero.tsx) — `AnimatedText` word-mask headline, staggered eyebrow/sub/CTA, Ken-Burns video, `Magnetic` gold CTA |
| 3 | **Scroll reveals** | [`Reveal` / `RevealGroup` / `RevealChild`](web/src/motion/Reveal.tsx) — `whileInView`, once, staggered; used across every section/page |
| 4 | **Image reveals** | [`ImageReveal`](web/src/motion/ImageReveal.tsx) — brass curtain wipe + scale-settle, optional scroll parallax |
| 5 | **Timeline animations** | [`Timeline`](web/src/components/home/Timeline.tsx) — **GSAP ScrollTrigger** scrub draws the brass line; milestones batch-reveal |
| 6 | **Card hover effects** | [`MotionCard`](web/src/motion/MotionCard.tsx) + existing CSS `group-hover` (elevation + lift, no reflow) |
| 7 | **Navigation animations** | [`Header`](web/src/components/home/Header.tsx) — brass underline slide, transparent→solid on scroll, focus-trapped mobile drawer |
| 8 | **Gallery animations** | [`Gallery`](web/src/pages/Gallery.tsx) — `AnimatePresence` + `layout` filter reflow, keyboard-accessible lightbox |
| 9 | **Review slider** | [`Reviews`](web/src/components/home/Reviews.tsx) — `AnimatePresence` crossfade, auto-advance (paused under reduced-motion), dot/arrow controls |
| 10 | **Form interactions** | Loading→success states, inline validation, `Pop` spring checkmark ([`Book`](web/src/pages/Book.tsx), `Functions`, `Contact`, `GiftCards`, `Newsletter`) |
| 11 | **Loading screen** | [`LoadingScreen`](web/src/motion/LoadingScreen.tsx) — branded curtain, wordmark draw, lifts away; once per session |
| 12 | **Scroll progress** | [`ScrollProgress`](web/src/motion/ScrollProgress.tsx) — spring-smoothed brass bar |

## Why GSAP only once

Framer Motion's `useScroll`/`useTransform` cover parallax and progress-linked motion with one runtime (smaller bundle, no dual scroll listeners). GSAP earns its place solely on the **timeline scrub**, where `ScrollTrigger`'s frame-accurate `scrub` + per-node triggers are cleaner and smoother than hand-rolled scroll math. It's isolated to one component via `gsap.context()` with full cleanup on unmount, and short-circuits to a static line under reduced-motion.

## Usage examples

```tsx
import { Reveal, RevealGroup, RevealChild, AnimatedText, ImageReveal, MotionCard, Magnetic, Pop } from '../motion';

<Reveal preset="fadeUp"><h2>Section title</h2></Reveal>

<RevealGroup className="grid gap-6 md:grid-cols-3">
  {items.map(i => <RevealChild key={i.id}><MotionCard className="card">…</MotionCard></RevealChild>)}
</RevealGroup>

<AnimatedText as="h1" trigger="mount" text="Cranbourne's local, since 1917." />
<ImageReveal src={img} alt="The deck" parallax />
<Magnetic className="w-full sm:w-auto"><a className="btn btn-gold">Book a Table</a></Magnetic>
<Pop className="rounded-full bg-green-600 p-3"><CheckIcon /></Pop>
```

## Verification

- `tsc` passes clean; dev server runs with **no console/runtime errors**.
- All 14 routes render in sync through `PageTransition` (verified after fixing the `useOutlet` frozen-outlet desync).
- GSAP timeline scrub confirmed drawing; scroll-progress bar live; hero word-mask + magnetic CTA working; reduced-motion paths verified via guard clauses in every component.
