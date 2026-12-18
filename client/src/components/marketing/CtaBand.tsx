import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaBandProps {
  title: string;
  lede?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

/**
 * Closing conversion band on forest green, reused at the bottom of every page.
 */
export function CtaBand({
  title,
  lede,
  primaryLabel = 'Create your workspace',
  primaryTo = '/register',
  secondaryLabel,
  secondaryTo = '/contact',
}: CtaBandProps) {
  return (
    <section className="border-t border-white/10 bg-brand-600">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-32">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-ember-200">Start free</p>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-bone-50 sm:text-5xl lg:text-[60px]">
          {title}
        </h2>
        {lede ? (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-200 sm:text-lg">
            {lede}
          </p>
        ) : null}

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={primaryTo}
            className="btn-primary btn-lg group w-full sm:w-auto"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {secondaryLabel ? (
            <Link
              to={secondaryTo}
              className="btn btn-lg w-full border border-white/25 text-white hover:border-white/50 hover:bg-white/5 sm:w-auto"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>

        <p className="mt-6 text-sm text-brand-200/90">
          No credit card required &middot; Your workspace is ready in minutes
        </p>
      </div>
    </section>
  );
}
