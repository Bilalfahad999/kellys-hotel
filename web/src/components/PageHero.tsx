import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_WARM } from '../lib/motion';

type Crumb = { label: string; to?: string };

/** Standard sub-page hero: dark banner, breadcrumb, eyebrow, h1, optional intro + CTA. */
export default function PageHero({
  eyebrow, title, intro, image, crumbs = [], cta,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image: string;
  crumbs?: Crumb[];
  cta?: { label: string; to: string };
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/60 to-ink-900/50" />
        <div className="absolute inset-0 bg-green-900/25 mix-blend-multiply" />
      </div>

      <div className="container-x pb-14 pt-36 md:pb-20 md:pt-44">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_WARM }}
          className="max-w-2xl"
        >
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-cream-100/80">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-brass-300">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span className="text-brass-400" aria-hidden>/</span>
                  {c.to ? <Link to={c.to} className="hover:text-brass-300">{c.label}</Link> : <span className="text-cream-50">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow && <p className="font-script text-xs uppercase tracking-[0.2em] text-brass-300">{eyebrow}</p>}
          <h1 className="mt-3 font-display font-semibold text-cream-50 text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.08] tracking-tight">
            {title}
          </h1>
          {intro && <p className="mt-4 max-w-xl text-lg text-cream-100">{intro}</p>}
          {cta && <Link to={cta.to} className="btn btn-gold btn-lg mt-8">{cta.label}</Link>}
        </motion.div>
      </div>
    </section>
  );
}
