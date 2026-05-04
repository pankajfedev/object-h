import { Bell, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { useAppData } from '../context/AppDataContext'
import clsx from 'clsx'

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      className={clsx(
        'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition',
        on ? 'bg-blue-600' : 'bg-slate-200',
      )}
    >
      <span
        className={clsx(
          'pointer-events-none inline-block size-6 rounded-full bg-white shadow ring-0 transition',
          on ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
  )
}

export function AlertsPage() {
  const { state } = useAppData()
  const [toggles, setToggles] = useState({
    overdue: true,
    warranty: true,
    stock: true,
  })

  function bulkNotify() {
    const overdue = state.activities.filter((a) => a.status === 'Overdue')
    const lines =
      overdue.map((a) => `Overdue: ${a.product} @ ${a.customer}`).join('\n') ||
      'No overdue rows in activity log.'
    window.open(`https://wa.me/?text=${encodeURIComponent(lines)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Smart Alerts</h1>
            <p className="mt-1 text-slate-600">
              Monitor system alerts, notifications, and automated reminders.
            </p>
          </div>
          <button
            type="button"
            onClick={bulkNotify}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700"
          >
            <MessageCircle className="size-4" />
            Send Bulk Notifications
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-6 shadow-sm">
            <div className="flex gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <Bell className="size-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-rose-900">Overdue Service Alert</h2>
                <p className="mt-1 text-sm text-rose-800/90">
                  8 services are overdue and require immediate attention.
                </p>
                <button
                  type="button"
                  className="mt-4 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
                >
                  View overdue list
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
            <h2 className="text-lg font-semibold text-slate-900">Alert Settings</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {[
                { key: 'overdue' as const, title: 'Service Overdue Alerts', desc: 'Escalate to ops lead after SLA breach' },
                { key: 'warranty' as const, title: 'Warranty Expiry Notifications', desc: 'Email + WhatsApp nudges' },
                { key: 'stock' as const, title: 'Low Stock Alerts', desc: 'When SKU drops below safety stock' },
              ].map((row) => (
                <li key={row.key} className="flex items-center justify-between gap-4 py-4 first:pt-0">
                  <div>
                    <p className="font-semibold text-slate-900">{row.title}</p>
                    <p className="text-xs text-slate-500">{row.desc}</p>
                  </div>
                  <Toggle
                    on={toggles[row.key]}
                    onToggle={() => setToggles((t) => ({ ...t, [row.key]: !t[row.key] }))}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
