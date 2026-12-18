import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { APP_NAME } from '@/constants/routes';
import { BrandMark } from './SiteHeader';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Get started', to: '/register' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Sign in', to: '/login' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', to: '/privacy' },
      { label: 'Terms', to: '/terms' },
    ],
  },
];

/** Dark forest footer of the public site. */
export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 text-brand-200/90">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="group flex w-fit items-center gap-2.5">
              <BrandMark tone="ember" />
              <span className="leading-tight">
                <span className="block text-[15px] font-bold text-white">
                  {APP_NAME}
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-brand-200/80">
                  Restaurant OS
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-200/90">
              Point of sale, kitchen display, tables, inventory, purchasing, analytics and staff
              management - one workspace per restaurant, with strict separation between venues.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="btn-primary"
              >
                Create your workspace
              </Link>
              <Link
                to="/pricing"
                className="btn border border-white/20 text-white hover:border-white/40 hover:bg-white/5"
              >
                See pricing
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-300">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="group inline-flex items-center gap-1 text-bone-50/90 transition hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3 -translate-x-0.5 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p>Built for service. Designed for speed.</p>
        </div>
      </div>
    </footer>
  );
}
