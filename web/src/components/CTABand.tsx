import { Link } from 'react-router-dom';
import { Reveal } from '../lib/motion';

/** Reusable conversion band placed near the foot of most pages. */
export default function CTABand({
  title = 'Come down to Kelly\'s',
  text = 'Book a table, plan a function, or just pull up a chair. We\'ll keep one warm for you.',
  primary = { label: 'Book a Table', to: '/book' },
  secondary = { label: 'Enquire About a Function', to: '/functions' },
}: {
  title?: string;
  text?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="bg-green-700">
      <div className="container-x py-16 text-center md:py-20">
        <Reveal className="mx-auto max-w-2xl">
          <p className="font-script text-xs uppercase tracking-[0.18em] text-brass-300">Est. 1917</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-cream-50 sm:text-4xl">{title}</h2>
          <p className="mt-3 text-cream-100">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to={primary.to} className="btn btn-gold btn-lg">{primary.label}</Link>
            <Link to={secondary.to} className="btn btn-on-dark btn-lg">{secondary.label}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
