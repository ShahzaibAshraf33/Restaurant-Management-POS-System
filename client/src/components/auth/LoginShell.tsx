import type { ReactNode } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { APP_NAME } from '@/constants/routes';

interface LoginShellProps {
  children: ReactNode;
  illustration: ReactNode;
}

/**
 * Split-panel shell for the login page: a large white rounded container on a
 * light backdrop, with the brand at the top-left, the form in the left column
 * and an illustration in the right column. On small screens the form comes
 * first and the illustration stacks beneath it.
 */
export function LoginShell({ children, illustration }: LoginShellProps) {
  return (
    <div className="flex min-h-screen items-center justify-center overflow-x-hidden overflow-y-auto bg-slate-100 px-3 py-6 sm:px-6 sm:py-10">
      <div className="w-full max-w-6xl animate-slide-in-up rounded-3xl border border-slate-200/80 bg-white p-5 shadow-pop sm:p-8 lg:p-10">
        <header className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-brand-glow sm:h-12 sm:w-12">
            <UtensilsCrossed className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {APP_NAME}
            </p>
            <p className="text-xs text-slate-500 sm:text-sm">Restaurant Management System</p>
          </div>
        </header>

        <div className="mt-6 grid items-stretch gap-6 sm:mt-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <div className="order-1 mx-auto w-full max-w-md self-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lifted sm:p-8 lg:mx-0">
            {children}
          </div>
          <div className="order-2 flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-brand-50/70 sm:h-64 lg:h-auto lg:min-h-[420px]">
            <div className="flex h-full w-full items-center justify-center p-4">{illustration}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
