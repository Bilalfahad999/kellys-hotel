import type { ReactNode } from 'react';

/** Small shared presentational primitives used across home sections. */

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  invert?: boolean;
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-prose ${alignCls}`}>
      {eyebrow && <Eyebrow className={invert ? '!text-brass-300' : ''}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-2 font-display font-semibold text-3xl sm:text-4xl ${
          invert ? 'text-cream-50' : 'text-ink-900'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg ${invert ? 'text-cream-100' : 'text-ink-700'}`}>{intro}</p>
      )}
    </div>
  );
}

export function Stars({ n = 5, className = '' }: { n?: number; className?: string }) {
  return (
    <span className={`text-brass-500 tracking-[2px] ${className}`} aria-label={`${n} out of 5 stars`}>
      {'★★★★★'.slice(0, n)}
    </span>
  );
}
