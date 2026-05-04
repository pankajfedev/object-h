import { BarChart3, Download, HeartPulse, Wrench } from 'lucide-react'
import { recentActivities } from '../data/mock'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'

const cards = [
  { title: 'Sales Report', sub: 'Monthly Analysis', icon: BarChart3, accent: 'text-blue-600 bg-blue-50' },
  { title: 'Service Report', sub: 'Performance Metrics', icon: Wrench, accent: 'text-violet-600 bg-violet-50' },
  { title: 'Customer Report', sub: 'Satisfaction Analytics', icon: HeartPulse, accent: 'text-emerald-600 bg-emerald-50' },
] as const

export function ReportsPage() {
  return (
    <div className="space-y-8">
      <RecentActivitiesTable rows={recentActivities} />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Reports & Analytics</h1>
            <p className="mt-1 text-slate-600">
              Generate comprehensive reports and analyze business performance.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 sm:self-auto"
          >
            <Download className="size-4" />
            Export Report
          </button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon
            return (
              <button
                key={c.title}
                type="button"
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
