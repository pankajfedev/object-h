import clsx from 'clsx'

const variants: Record<string, string> = {
  Completed: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  Processing: 'bg-sky-50 text-sky-800 ring-sky-600/15',
  Overdue: 'bg-rose-50 text-rose-800 ring-rose-600/15',
  Active: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  Pending: 'bg-amber-50 text-amber-900 ring-amber-600/20',
  'In Stock': 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  Sold: 'bg-sky-50 text-sky-800 ring-sky-600/15',
  'Under Service': 'bg-amber-50 text-amber-900 ring-amber-600/20',
  'Partially Paid': 'bg-amber-50 text-amber-900 ring-amber-600/20',
  Paid: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  'In Transit': 'bg-sky-50 text-sky-800 ring-sky-600/15',
  Delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  Unpaid: 'bg-rose-50 text-rose-800 ring-rose-600/15',
  Partial: 'bg-amber-50 text-amber-900 ring-amber-600/20',
  Ordered: 'bg-sky-50 text-sky-800 ring-sky-600/15',
  Received: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
}

export function StatusBadge({ label }: { label: string }) {
  const cls = variants[label] ?? 'bg-slate-100 text-slate-700 ring-slate-600/10'
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        cls,
      )}
    >
      {label}
    </span>
  )
}
