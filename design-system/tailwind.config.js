/**
 * Kelly's Hotel — Tailwind Design System Configuration
 * Premium Australian Hospitality · Warm · Elegant · Timeless · Historic yet Modern
 *
 * Single source of truth for the visual language. All page/component work
 * consumes these tokens — never hard-code hex, px, or ad-hoc values.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './**/*.{html,js,ts,jsx,tsx,vue,svelte}',
  ],
  darkMode: 'class',
  theme: {
    // ---- Type scale (fluid-ready; rems assume 16px root) ----
    fontSize: {
      xs:      ['0.75rem',  { lineHeight: '1rem' }],       // 12 / 16
      sm:      ['0.875rem', { lineHeight: '1.25rem' }],    // 14 / 20
      base:    ['1rem',     { lineHeight: '1.625rem' }],   // 16 / 26  (body)
      lg:      ['1.125rem', { lineHeight: '1.75rem' }],    // 18 / 28
      xl:      ['1.25rem',  { lineHeight: '1.875rem' }],   // 20 / 30
      '2xl':   ['1.5rem',   { lineHeight: '2rem' }],       // 24 / 32
      '3xl':   ['1.875rem', { lineHeight: '2.375rem' }],   // 30 / 38
      '4xl':   ['2.25rem',  { lineHeight: '2.75rem', letterSpacing: '-0.01em' }],  // 36 / 44
      '5xl':   ['3rem',     { lineHeight: '3.25rem', letterSpacing: '-0.015em' }], // 48 / 52
      '6xl':   ['3.75rem',  { lineHeight: '4rem',    letterSpacing: '-0.02em' }],  // 60 / 64
      '7xl':   ['4.5rem',   { lineHeight: '4.75rem', letterSpacing: '-0.02em' }],  // 72 / 76
      '8xl':   ['6rem',     { lineHeight: '6rem',    letterSpacing: '-0.025em' }], // 96
    },

    extend: {
      // ---- Brand color system ----
      colors: {
        // Heritage Green — PRIMARY (bottle-green pub heritage)
        green: {
          50:  '#EEF3EF',
          100: '#D6E2D9',
          200: '#ADC5B4',
          300: '#7FA389',
          400: '#547E62',
          500: '#3B6248',
          600: '#2C4B38', // ← primary brand
          700: '#21382A',
          800: '#182A20',
          900: '#101C15',
        },
        // Antique Brass — ACCENT (warm gold, service, premium)
        brass: {
          50:  '#FBF6EC',
          100: '#F4E8CF',
          200: '#E8D0A1',
          300: '#D9B573',
          400: '#C99E52',
          500: '#B4863B', // ← accent (decorative / large only for contrast)
          600: '#987030',
          700: '#785828', // ← brass text on light bg (AA)
          800: '#5A4220',
          900: '#3D2D17',
        },
        // Oxblood / Wine — SECONDARY (occasions, functions, warmth)
        wine: {
          50:  '#F7ECEC',
          100: '#ECCFCF',
          200: '#D89F9F',
          300: '#C06F6F',
          400: '#A44A4A',
          500: '#833333',
          600: '#6B2A2A', // ← secondary brand
          700: '#521F1F',
          800: '#3B1717',
          900: '#260F0F',
        },
        // Terracotta / Clay — warm highlight (badges, illustration)
        clay: {
          400: '#C87E5A',
          500: '#B4623C',
          600: '#96492A',
        },
        // Warm neutrals — surfaces, ink
        cream: {
          50:  '#FBF8F2', // page background
          100: '#F5EFE3', // raised surface / muted section
          200: '#EAE0CE', // hairline on cream, chips
        },
        sand:  { 300: '#D9CBB2' }, // borders on cream
        taupe: { 400: '#B3A488' }, // disabled / placeholder
        stone: { 500: '#857A66' }, // subtle meta text
        ink: {
          700: '#4A423A', // muted body / secondary text (AA on cream)
          800: '#2E2A24', // body text
          900: '#211E18', // headings — warm near-black
        },
        // Semantic
        success: '#3B6248',
        warning: '#B4863B',
        danger:  '#A44A4A',
        info:    '#547E62',
      },

      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans:    ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        script:  ['Marcellus', 'Fraunces', 'serif'], // heritage eyebrow / flourish
      },

      // ---- Spacing: 4px base / 8pt rhythm ----
      spacing: {
        px: '1px',
        0.5: '0.125rem', // 2
        1: '0.25rem',    // 4
        2: '0.5rem',     // 8
        3: '0.75rem',    // 12
        4: '1rem',       // 16
        5: '1.25rem',    // 20
        6: '1.5rem',     // 24
        7: '1.75rem',    // 28
        8: '2rem',       // 32
        10: '2.5rem',    // 40
        12: '3rem',      // 48
        14: '3.5rem',    // 56
        16: '4rem',      // 64
        20: '5rem',      // 80
        24: '6rem',      // 96
        28: '7rem',      // 112
        32: '8rem',      // 128
        40: '10rem',     // 160
        section: '6rem', // vertical section rhythm (mobile scales down via clamp)
      },

      borderRadius: {
        none: '0',
        sm: '0.25rem',  // 4  — inputs, chips
        md: '0.5rem',   // 8  — buttons
        lg: '0.75rem',  // 12 — cards
        xl: '1rem',     // 16 — feature cards / media
        '2xl': '1.5rem',// 24 — hero panels
        full: '9999px',
      },

      // ---- Warm-tinted elevation (shadows carry brand warmth, not cold grey) ----
      boxShadow: {
        xs:  '0 1px 2px 0 rgba(33, 30, 24, 0.05)',
        sm:  '0 1px 3px 0 rgba(33, 30, 24, 0.08), 0 1px 2px -1px rgba(33, 30, 24, 0.06)',
        md:  '0 4px 10px -2px rgba(33, 30, 24, 0.10), 0 2px 6px -2px rgba(33, 30, 24, 0.06)',
        lg:  '0 12px 24px -6px rgba(33, 30, 24, 0.12), 0 4px 8px -4px rgba(33, 30, 24, 0.07)',
        xl:  '0 24px 48px -12px rgba(33, 30, 24, 0.18)',
        brass: '0 6px 20px -6px rgba(180, 134, 59, 0.45)', // glow under gold CTA
        inner: 'inset 0 1px 2px 0 rgba(33, 30, 24, 0.08)',
      },

      maxWidth: {
        prose: '68ch',       // readable line length (~65–75 chars)
        container: '80rem',  // 1280 site max
        wide: '90rem',       // 1440 immersive/hero
      },

      // ---- Motion ----
      transitionTimingFunction: {
        warm: 'cubic-bezier(0.22, 1, 0.36, 1)', // gentle, refined → utility `ease-warm`
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 500ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },

      zIndex: {
        base: '0', dropdown: '10', sticky: '20', header: '30', overlay: '40', modal: '50', toast: '60',
      },
    },
  },
  plugins: [],
};
