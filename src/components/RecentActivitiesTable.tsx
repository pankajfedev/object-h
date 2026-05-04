import { useMemo, useState } from 'react'
import { Eye, MessageCircle } from 'lucide-react'
import clsx from 'clsx'
import type { ActivityRow } from '../data/mock'
import type { ActivityStatus } from '../data/mock'
import { StatusBadge } from './ui/Badge'
import { Modal } from './ui/Modal'
import { useAppData } from '../context/AppDataContext'
import { downloadCsv } from '../lib/csv'

const toneRing: Record<ActivityRow['tone'], string> = {
  emerald: 'bg-emerald-500',
  blue: 'bg-sky-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  amber: 'bg-amber-500',
}

const STATUSES: (ActivityStatus | 'All')[] = [
  'All',
  'Completed',
  'Processing',
  'Overdue',
  'Active',
  'Pending',
]

const PAGE_SIZE = 5

export function RecentActivitiesTable() {
  const { activityRows } = useAppData()
  const [status, setStatus] = useState<ActivityStatus | 'All'>('All')
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const [detail, setDetail] = useState<ActivityRow | null>(null)

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return activityRows.filter((row) => {
      if (status !== 'All' && row.status !== status) return false
      if (!needle) return true
      const blob = `${row.activity} ${row.activitySub} ${row.product} ${row.customer} ${row.city}`.toLowerCase()
      return blob.includes(needle)
    })
  }, [activityRows, status, q])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageSlice = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  function exportCsv() {
    downloadCsv(
      `activities-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Activity', 'Sub', 'Product', 'Customer', 'City', 'Status', 'Date'],
      filtered.map((r) => [
        r.activity,
        r.activitySub,
        r.product,
        r.customer,
        r.city,
        r.status,
        r.date,
      ]),
    )
  }

  function whatsApp(row: ActivityRow) {
    const text = `${row.activity} — ${row.product} @ ${row.customer} (${row.city}). Status: ${row.status}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">Recent Activities</h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setPage(1)
              }}
              placeholder="Search…"
              className="w-40 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-52"
            />
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as ActivityStatus | 'All')
                setPage(1)
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-blue-500/20 focus:ring-4"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All statuses' : s}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              onClick={() => {
                setQ('')
                setStatus('All')
                setPage(1)
              }}
            >
              Reset
            </button>
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition hover:bg-blue-700"
              onClick={exportCsv}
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
              {pageSlice.map((row) => (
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
                        onClick={() => setDetail(row)}
                      >
                        <Eye className="size-4" />
                      </button>
                      <button
                        type="button"
                        className="rounded-lg p-2 text-emerald-600 transition hover:bg-emerald-50"
                        aria-label="Message"
                        onClick={() => whatsApp(row)}
                      >
                        <MessageCircle className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No activities match your filters.</p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-600">
          <p>
            {filtered.length === 0
              ? 'No results'
              : `Showing ${(safePage - 1) * PAGE_SIZE + 1}–${(safePage - 1) * PAGE_SIZE + pageSlice.length} of ${filtered.length}`}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            {totalPages <= 10
              ? Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={clsx(
                      'min-w-9 rounded-lg px-3 py-1.5 font-medium',
                      p === safePage
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                        : 'border border-slate-200 text-slate-700 hover:bg-slate-50',
                    )}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                ))
              : (
                  <span className="px-2 text-sm font-medium text-slate-700">
                    Page {safePage} / {totalPages}
                  </span>
                )}
            <button
              type="button"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={detail !== null}
        title="Activity details"
        onClose={() => setDetail(null)}
      >
        {detail ? (
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="font-medium text-slate-500">Activity</dt>
              <dd className="text-slate-900">{detail.activity}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Detail</dt>
              <dd className="text-slate-900">{detail.activitySub}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Product / asset</dt>
              <dd className="text-slate-900">{detail.product}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Customer / site</dt>
              <dd className="text-slate-900">{detail.customer}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">City</dt>
              <dd className="text-slate-900">{detail.city}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">Status</dt>
              <dd>
                <StatusBadge label={detail.status} />
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">When</dt>
              <dd className="text-slate-900">{detail.date}</dd>
            </div>
          </dl>
        ) : null}
      </Modal>
    </>
  )
}
