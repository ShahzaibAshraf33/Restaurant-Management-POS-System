import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

/** Eyebrow + display heading + lede, used at the top of every major section. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  const dark = tone === 'dark';

  return (
    <div className={`${centered ? 'mx-auto max-w-[940px] text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow ? (
        <p className={dark ? 'eyebrow-dark' : 'eyebrow-plain'}>{eyebrow}</p>
      ) : null}
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[52px] ${
          centered ? 'text-balance' : ''
        } ${dark ? 'text-bone-50' : 'text-brand-600'}`}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${centered ? 'mx-auto max-w-3xl' : 'max-w-[620px]'} ${
            dark ? 'text-brand-200' : 'text-ink-700/80'
          }`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
