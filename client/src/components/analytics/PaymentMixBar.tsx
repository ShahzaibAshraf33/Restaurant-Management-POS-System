import type { PaymentMethodReport } from '@restaurant/shared';
import { PAYMENT_METHOD_LABELS } from '@/constants/payment';

const SEGMENT_COLOURS = ['bg-ember-600', 'bg-ember-300', 'bg-brand-300', 'bg-brand-100'];

/**
 * Share of takings per payment method as one stacked bar. Amounts are net of
 * refunds and can be negative, so only positive amounts take up space.
 */
export function PaymentMixBar({ report }: { report: PaymentMethodReport }) {
  const segments = report.items
    .map((item) => ({ method: item.method, amount: Math.max(0, Number(item.amount)) }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  const total = segments.reduce((sum, item) => sum + item.amount, 0);
  if (total === 0) return null;

  return (
    <div className="mb-3">
      <div className="flex h-2.5 gap-px overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
        {segments.map((item, index) => (
          <span
            key={item.method}
            className={SEGMENT_COLOURS[Math.min(index, SEGMENT_COLOURS.length - 1)]}
            style={{ width: `${(item.amount / total) * 100}%` }}
          />
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        {segments
          .map(
            (item) =>
              `${PAYMENT_METHOD_LABELS[item.method]} ${Math.round((item.amount / total) * 100)}%`,
          )
          .join(' · ')}
      </p>
    </div>
  );
}
