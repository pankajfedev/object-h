import { Eye, MessageCircle } from 'lucide-react'
import clsx from 'clsx'
import type { ActivityRow } from '../data/mock'
import { StatusBadge } from './ui/Badge'

const toneRing: Record<ActivityRow['tone'], string> = {
  emerald: 'bg-emerald-500',
  blue: 'bg-sky-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  amber: 'bg-amber-500',
}

interface Props {
  rows: ActivityRow[]
  showBulkWhatsApp?: boolean
}

export function RecentActivitiesTable({ rows }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          Recent Activities
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Filter
          </button>
          <button
            type="button"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
          >
            Export
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-[880px] w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3">Activity</th>
              <th className="px-5 py-3">Product / Customer</th>
              <th className="px-5 py-3">City</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span
                      className={clsx(
                        'mt-1.5 size-2.5 shrink-0 rounded-full ring-4 ring-white',
                        toneRing[row.tone],
                      )}
                      aria-hidden
                    />
                    <div>
                      <p className="font-semibold text-slate-900">{row.activity}</p>
                      <p className="text-xs text-slate-500">{row.activitySub}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-900">{row.product}</p>
                  <p className="text-xs text-slate-500">{row.customer}</p>
                </td>
                <td className="px-5 py-4 text-slate-700">{row.city}</td>
                <td className="px-5 py-4">
                  <StatusBadge label={row.status} />
                </td>
                <td className="px-5 py-4 text-slate-600">{row.date}</td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                      aria-label="View"
                    >
                      <Eye className="size-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-emerald-600 transition hover:bg-emerald-50"
                      aria-label="Message"
                    >
                      <MessageCircle className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-600">
        <p>Showing 1 to {rows.length} of 47 results</p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-600 hover:bg-slate-50"
          >
            Previous
          </button>
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              type="button"
              className={clsx(
                'min-w-9 rounded-lg px-3 py-1.5 font-medium',
                p === 1
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                  : 'border border-slate-200 text-slate-700 hover:bg-slate-50',
              )}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-600 hover:bg-slate-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
