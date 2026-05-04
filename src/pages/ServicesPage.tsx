import { Bell, CheckCircle2, Clock, Plus, Wrench } from 'lucide-react'
import { useMemo } from 'react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { useAppData } from '../context/AppDataContext'

export function ServicesPage() {
  const { state } = useAppData()

  const stats = useMemo(() => {
    const pending = state.activities.filter((a) => a.status === 'Pending').length
    const inProg = state.activities.filter((a) => a.status === 'Processing').length
    const done = state.activities.filter((a) => a.status === 'Completed').length
    const overdue = state.activities.filter((a) => a.status === 'Overdue').length
    return [
      { label: 'Pending Services', value: String(pending), color: 'text-amber-600', bg: 'bg-amber-50', icon: Clock },
      { label: 'In Progress', value: String(inProg), color: 'text-sky-600', bg: 'bg-sky-50', icon: Wrench },
      { label: 'Completed (log)', value: String(done), color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2 },
      { label: 'Overdue', value: String(overdue), color: 'text-rose-600', bg: 'bg-rose-50', icon: Bell },
    ] as const
  }, [state.activities])

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Service Management</h1>
            <p className="mt-1 text-slate-600">
              Track and manage all service requests, SLAs, and engineer assignments.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              window.alert(
                'Create a service request by logging activity from Products or contacting customers from the customer table (WhatsApp). Full ticketing can plug in here.',
              )
            }
            className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 sm:self-auto"
          >
            <Plus className="size-4" />
            Create Service Request
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">{s.label}</p>
                  <div
                    className={`flex size-10 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 ${s.bg}`}
                  >
                    <Icon className={`size-5 ${s.color}`} strokeWidth={2} />
                  </div>
                </div>
                <p className={`mt-3 text-3xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
