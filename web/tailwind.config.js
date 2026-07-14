/** Kelly's Hotel — Tailwind config (consumes design-system tokens) */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.625rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.875rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.375rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.75rem', letterSpacing: '-0.01em' }],
      '5xl': ['3rem', { lineHeight: '3.25rem', letterSpacing: '-0.015em' }],
      '6xl': ['3.75rem', { lineHeight: '4rem', letterSpacing: '-0.02em' }],
      '7xl': ['4.5rem', { lineHeight: '4.75rem', letterSpacing: '-0.02em' }],
      '8xl': ['6rem', { lineHeight: '6rem', letterSpacing: '-0.025em' }],
    },
    extend: {
      colors: {
        // Primary — Sage Green (#558B6E). 600–900 deepened for white-text AA.
        green: { 50:'#EFF5F1',100:'#DBE9E1',200:'#B6D0C1',300:'#8FB6A0',400:'#6E9E82',500:'#558B6E',600:'#3E6B4F',700:'#315540',800:'#264232',900:'#182A20' },
        // Accent — Dusty Rose (#B88C9E) + light pink (#F1C8DB). "brass" token role.
        brass: { 50:'#FCEFF4',100:'#F1C8DB',200:'#E7B4CB',300:'#D9A2BB',400:'#C79AAB',500:'#B88C9E',600:'#9E7285',700:'#7E5A6A',800:'#5E434F',900:'#3D2C34' },
        // Secondary — Plum (#704C5E). "wine" token role.
        wine: { 50:'#F4EAEF',100:'#E4CBD6',200:'#C99DAF',300:'#AE7089',400:'#8E5670',500:'#7E4E63',600:'#704C5E',700:'#5A3D4C',800:'#442E3A',900:'#2C1E26' },
        // Muted — Sage Grey (#88A09E). "clay" token role.
        clay: { 400:'#88A09E',500:'#6E8583',600:'#566A68' },
        // Neutral surfaces — soft, faintly warm off-whites.
        cream: { 50:'#F8F7F5',100:'#EEEFEC',200:'#E1E4E1' },
        sand: { 300:'#C7D2CE' },
        taupe: { 400:'#A6B4B1' },
        stone: { 500:'#5E6B69' },
        // Ink — plum-charcoal for cohesion with the palette.
        ink: { 700:'#4A434A',800:'#2E282E',900:'#201B21' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        script: ['Marcellus', 'Fraunces', 'serif'],
      },
      maxWidth: { prose: '68ch', container: '80rem', wide: '90rem' },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(33,30,24,.05)',
        sm: '0 1px 3px 0 rgba(33,30,24,.08), 0 1px 2px -1px rgba(33,30,24,.06)',
        md: '0 4px 10px -2px rgba(33,30,24,.10), 0 2px 6px -2px rgba(33,30,24,.06)',
        lg: '0 12px 24px -6px rgba(33,30,24,.12), 0 4px 8px -4px rgba(33,30,24,.07)',
        xl: '0 24px 48px -12px rgba(33,30,24,.18)',
        brass: '0 6px 20px -6px rgba(184,140,158,.5)',
      },
      transitionTimingFunction: { warm: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      zIndex: { dropdown:'10', sticky:'20', header:'30', overlay:'40', modal:'50', toast:'60' },
      keyframes: {
        bouncey: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(8px)' } },
        kenburns: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.12)' } },
      },
      animation: {
        bouncey: 'bouncey 1.8s cubic-bezier(0.22,1,0.36,1) infinite',
        kenburns: 'kenburns 20s ease-out forwards',
      },
    },
  },
  plugins: [],
};
