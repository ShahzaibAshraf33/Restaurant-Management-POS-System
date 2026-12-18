import { type ReactNode } from 'react';
import { Bell, ShoppingCart } from 'lucide-react';
import {
  SAMPLE_CATEGORIES,
  SAMPLE_DISHES,
  SAMPLE_PAYMENT_MIX,
  SAMPLE_SALES_BARS,
  SAMPLE_TICKETS,
  SAMPLE_TOP_DISHES,
  SAMPLE_STATS,
  SAMPLE_TICKET_TOTAL,
  SAMPLE_VENUE,
  type SampleDish,
} from './sampleData';

/**
 * Illustrative product previews. These are hand-built mock-ups of the real
 * workspace screens (POS, kitchen display, reports) reusing the same colours,
 * density and terminology as the application - not screenshots, so they can
 * never drift out of date or leak real data.
 */

// ---------------------------------------------------------------------------
// Frame
// ---------------------------------------------------------------------------

interface PreviewFrameProps {
  title?: string;
  address?: string;
  children: ReactNode;
  /** Forest-green chrome, used by the kitchen display. */
  dark?: boolean;
  className?: string;
}

/** Browser-style chrome that stages a preview like a real product window. */
export function PreviewFrame({
  title = 'Restaurant POS',
  address = 'app.restaurant-pos.example',
  children,
  dark = false,
  className = '',
}: PreviewFrameProps) {
  const dot = `h-2.5 w-2.5 rounded-full ${dark ? 'bg-white/20' : 'bg-slate-200'}`;
  return (
    <div
      className={`overflow-hidden rounded-3xl border shadow-stage ${
        dark ? 'border-ink-800 bg-ink-800' : 'border-slate-200 bg-white'
      } ${className}`}
    >
      <div
        className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b px-4 py-2.5 text-xs ${
          dark ? 'border-white/10 text-brand-200/80' : 'border-slate-200 bg-bone-50 text-slate-500'
        }`}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className={dot} />
          <span className={dot} />
          <span className={dot} />
        </div>
        <p className={`truncate rounded-md px-4 py-1 ${dark ? '' : 'bg-bone-200'}`}>{address}</p>
        <p className="truncate text-right">{title}</p>
      </div>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// POS preview
// ---------------------------------------------------------------------------

function DishTile({
  dish,
  selected,
  compact,
}: {
  dish: SampleDish;
  selected: boolean;
  compact: boolean;
}) {
  const price = `$${dish.price.toFixed(2)}`;
  return (
    <div
      className={`rounded-xl border p-2.5 ${
        selected ? 'border-ember-500 bg-ember-50' : 'border-slate-200 bg-white'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex items-center justify-center rounded-lg bg-bone-200 font-display text-xl text-bone-400 ${
          compact ? 'h-10' : 'h-14'
        }`}
      >
        {dish.name.charAt(0)}
      </span>
      <p
        className={`mt-2 text-[13px] font-semibold leading-snug text-slate-800 ${compact ? '' : 'truncate'}`}
      >
        {dish.name}
      </p>
      {compact ? (
        <p className="text-xs font-semibold text-brand-600">{price}</p>
      ) : (
        <p className="mt-0.5 flex items-center justify-between gap-2 text-xs">
          <span className="truncate text-slate-500">{dish.note}</span>
          <span className="font-semibold text-brand-600">{price}</span>
        </p>
      )}
    </div>
  );
}

/**
 * Counter screen: dish grid beside the open ticket. The compact variant drops
 * the search row and shows four dishes, for half-width placements.
 */
export function PosPreview({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const dishes = compact
    ? [SAMPLE_DISHES[0], SAMPLE_DISHES[1], SAMPLE_DISHES[4], SAMPLE_DISHES[5]]
    : SAMPLE_DISHES.slice(0, 8);

  return (
    <PreviewFrame title="Point of sale" className={className}>
      <div className={`flex flex-col ${compact ? 'sm:flex-row' : 'lg:flex-row'}`}>
        {/* Dish grid */}
        <div className={`min-w-0 flex-1 ${compact ? 'p-4' : 'p-4 sm:p-5'}`}>
          {compact ? null : (
            <div className="mb-4 flex items-center gap-3">
              <div className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] text-slate-500">
                Search the menu&hellip;
              </div>
              <div className="hidden gap-1 sm:flex">
                {SAMPLE_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className={`rounded-lg px-3.5 py-2 text-[13px] ${
                      category === 'Mains' ? 'bg-brand-600 font-bold text-white' : 'text-slate-500'
                    }`}
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className={`grid grid-cols-2 gap-3 ${compact ? '' : 'md:grid-cols-4'}`}>
            {dishes.map((dish) => (
              <DishTile
                key={dish.name}
                dish={dish}
                selected={dish.name === 'Garlic Bread' || dish.name === 'Margherita Pizza'}
                compact={compact}
              />
            ))}
          </div>
        </div>

        {/* Ticket */}
        <div
          className={`border-t border-slate-200 ${
            compact
              ? 'p-4 sm:w-[42%] sm:border-l sm:border-t-0'
              : 'bg-[#fffcf4] p-5 lg:w-80 lg:border-l lg:border-t-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Open ticket
            </p>
            {compact ? null : (
              <span className="rounded-md bg-brand-100 px-2 py-1 text-[11px] font-semibold text-brand-600">
                Dine in
              </span>
            )}
          </div>
          <p className={`mt-2 font-bold text-brand-600 ${compact ? 'text-[13px]' : 'text-base'}`}>
            Table 3 &middot; #1043
          </p>

          <ul className={`mt-3 text-[13px] ${compact ? 'space-y-2' : 'space-y-3'}`}>
            {SAMPLE_TICKETS[1].lines.map((line) => (
              <li key={line.name} className="flex items-start justify-between gap-2 text-slate-800">
                <span className="min-w-0">
                  <span className="mr-1 font-bold text-ember-600">{line.qty}&times;</span>
                  {line.name}
                </span>
                <span className="shrink-0">${(line.qty * line.price).toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-dashed border-slate-300 pt-3 text-[13px]">
            {compact ? null : (
              <>
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>${SAMPLE_TICKET_TOTAL.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Service 10%</span>
                  <span>${(SAMPLE_TICKET_TOTAL * 0.1).toFixed(2)}</span>
                </div>
              </>
            )}
            <div
              className={`flex justify-between font-bold text-brand-600 ${compact ? 'text-sm' : 'text-base'}`}
            >
              <span>Total</span>
              <span>${(SAMPLE_TICKET_TOTAL * 1.1).toFixed(2)}</span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`mt-4 rounded-xl bg-ember-600 text-center font-bold text-white ${
              compact ? 'py-2.5 text-[13px]' : 'py-3 text-sm'
            }`}
          >
            Take payment
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

// ---------------------------------------------------------------------------
// Kitchen display preview
// ---------------------------------------------------------------------------

const STATUS_STYLES: Record<string, string> = {
  Cooking: 'bg-ember-300/20 text-ember-300',
  Ready: 'bg-brand-400/30 text-brand-100',
  Served: 'bg-white/10 text-brand-200',
};

/** KDS ticket board with elapsed timers. */
export function KdsPreview({ className = '' }: { className?: string }) {
  return (
    <PreviewFrame title="Kitchen display" dark className={className}>
      <div className="p-4">
        <div className="flex items-center justify-between pb-4 text-xs font-semibold text-ember-300">
          <p className="uppercase tracking-[0.12em]">Kitchen &middot; Evening service</p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-300" />
            Live
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {SAMPLE_TICKETS.map((ticket) => (
            <div key={ticket.id} className="rounded-xl bg-ink-950 p-3">
              <div className="flex items-center justify-between gap-1">
                <p className="text-sm font-bold text-white">{ticket.id}</p>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[ticket.status]}`}
                >
                  {ticket.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-brand-200/75">
                {ticket.table} &middot; {ticket.server}
              </p>

              <ul className="mt-2 space-y-1.5 text-xs font-semibold text-bone-50">
                {ticket.lines.map((line) => (
                  <li key={line.name}>
                    {line.qty}&times; {line.name}
                  </li>
                ))}
              </ul>

              <p
                className={`mt-3 text-xs font-semibold ${
                  ticket.minutes >= 8 ? 'text-ember-300' : 'text-brand-200/75'
                }`}
              >
                {ticket.minutes} min elapsed
              </p>
            </div>
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}

// ---------------------------------------------------------------------------
// Reports preview
// ---------------------------------------------------------------------------

const MIX_COLOURS = ['bg-ember-600', 'bg-ember-300', 'bg-brand-100'];

/** Dashboard/reporting screen: stat row, hourly chart, top dishes, payment mix. */
export function ReportsPreview({ className = '' }: { className?: string }) {
  return (
    <PreviewFrame title="Reports" className={className}>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="font-bold text-brand-600">Today at {SAMPLE_VENUE}</p>
          <span className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-500">
            All channels
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SAMPLE_STATS.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-bone-50 p-2.5">
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                {stat.label}
              </p>
              <p className="mt-0.5 font-bold text-brand-600">{stat.value}</p>
              <p className="text-[11px] font-semibold text-ember-600">{stat.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-5">
          {/* Hourly bars */}
          <div className="flex flex-col rounded-xl border border-slate-200 p-3 sm:col-span-3">
            <p className="text-xs font-semibold text-slate-500">Sales by hour</p>
            <div className="mt-3 flex h-32 items-end gap-1 sm:h-auto sm:flex-1" aria-hidden="true">
              {SAMPLE_SALES_BARS.map((bar) => (
                <div key={bar.hour} className="flex h-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-[3px] ${bar.value >= 85 ? 'bg-ember-600' : 'bg-brand-100'}`}
                    style={{ height: `${bar.value}%` }}
                  />
                </div>
              ))}
            </div>
            <div
              className="mt-1.5 flex justify-between text-[10px] text-slate-500"
              aria-hidden="true"
            >
              <span>{SAMPLE_SALES_BARS[0].hour}</span>
              <span>{SAMPLE_SALES_BARS[SAMPLE_SALES_BARS.length - 1].hour}</span>
            </div>
          </div>

          {/* Top dishes + payments */}
          <div className="space-y-3 sm:col-span-2">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-semibold text-slate-500">Best sellers</p>
              <ul className="mt-2 space-y-1">
                {SAMPLE_TOP_DISHES.map((dish) => (
                  <li key={dish.name} className="flex justify-between gap-2 text-xs text-slate-800">
                    <span className="min-w-0 truncate">{dish.name}</span>
                    <span className="shrink-0 font-bold text-brand-600">{dish.orders}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs font-semibold text-slate-500">Payment mix</p>
              <div className="mt-2 flex h-2 overflow-hidden rounded-full">
                {SAMPLE_PAYMENT_MIX.map((method, index) => (
                  <span
                    key={method.label}
                    className={MIX_COLOURS[index]}
                    style={{ width: `${method.share}%` }}
                  />
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                {SAMPLE_PAYMENT_MIX.map((method) => `${method.label} ${method.share}%`).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </PreviewFrame>
  );
}

// ---------------------------------------------------------------------------
// Small floating widgets
// ---------------------------------------------------------------------------

const CHIP =
  'items-center gap-3 rounded-2xl border border-slate-200/70 bg-white px-4 py-3 shadow-stage-sm';

/** One compact floating card for layered hero compositions. */
export function StatChip({
  icon,
  label,
  value,
  className = 'flex',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`${CHIP} ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-ember-600">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
          {label}
        </p>
        <p className="truncate text-lg font-bold leading-tight text-brand-600">{value}</p>
      </div>
    </div>
  );
}

/** "New order routed to kitchen" toast used in the hero composition. */
export function OrderToast({ className = 'flex' }: { className?: string }) {
  return (
    <div className={`${CHIP} ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember-600 text-white">
        <Bell className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-800">Order #1044 sent to kitchen</p>
        <p className="truncate text-xs text-slate-500">Pickup &middot; 2 items &middot; just now</p>
      </div>
    </div>
  );
}

/** Cart/orders counter chip for hero layering. */
export function CartChip({ className = 'flex' }: { className?: string }) {
  return (
    <div className={`${CHIP} ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
        <ShoppingCart className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
          Open orders
        </p>
        <p className="truncate text-lg font-bold leading-tight text-brand-600">3 running</p>
      </div>
    </div>
  );
}
