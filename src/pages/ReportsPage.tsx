import { BarChart3, Download, HeartPulse, RotateCcw, Wrench } from 'lucide-react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { useAppData } from '../context/AppDataContext'
import { downloadCsv } from '../lib/csv'

const cards = [
  { title: 'Sales Report', sub: 'Monthly Analysis', icon: BarChart3, accent: 'text-blue-600 bg-blue-50' },
  { title: 'Service Report', sub: 'Performance Metrics', icon: Wrench, accent: 'text-violet-600 bg-violet-50' },
  { title: 'Customer Report', sub: 'Satisfaction Analytics', icon: HeartPulse, accent: 'text-emerald-600 bg-emerald-50' },
] as const

export function ReportsPage() {
  const { activityRows, resetToSeed } = useAppData()

  function exportSnapshot() {
    downloadCsv(
      `medequip-export-${new Date().toISOString().slice(0, 10)}.csv`,
      ['Activity', 'Sub', 'Product', 'Customer', 'City', 'Status', 'Relative'],
      activityRows.map((r) => [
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

  function restoreDemo() {
    if (
      !window.confirm(
        'Reset all demo data to factory defaults? Your local changes will be lost.',
      )
    ) {
      return
    }
    resetToSeed()
  }

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Reports & Analytics</h1>
            <p className="mt-1 text-slate-600">
              Generate comprehensive reports and analyze business performance.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportSnapshot}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
            >
              <Download className="size-4" />
              Export activity CSV
            </button>
            <button
              type="button"
              onClick={restoreDemo}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100"
            >
              <RotateCcw className="size-4" />
              Restore demo data
            </button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon
            return (
              <button
                key={c.title}
                type="button"
                onClick={() =>
                  window.alert(
                    `${c.title}: in a full deployment this opens a filtered export or BI view. Use "Export activity CSV" for now.`,
                  )
                }
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm shadow-slate-200/40 transition hover:border-blue-200 hover:shadow-md"
              >
                <div
                  className={`flex size-12 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 ${c.accent}`}
                >
                  <Icon className="size-6" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{c.title}</p>
                  <p className="text-sm text-slate-500">{c.sub}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
