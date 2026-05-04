import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Activity, AlertTriangle, Package, MessageCircle, Plus, ShoppingCart } from 'lucide-react'
import clsx from 'clsx'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { useAppData } from '../context/AppDataContext'
import { aggregateCityChart } from '../lib/chartFromActivities'
import type { StoredActivity } from '../types/domain'

function filterActivitiesByRange(activities: StoredActivity[], mode: 'this' | 'last'): StoredActivity[] {
  const now = Date.now()
  const MS_DAY = 86400000
  if (mode === 'this') {
    const start = now - 30 * MS_DAY
    return activities.filter((a) => new Date(a.createdAt).getTime() >= start)
  }
  const end = now - 30 * MS_DAY
  const start = now - 60 * MS_DAY
  return activities.filter((a) => {
    const t = new Date(a.createdAt).getTime()
    return t >= start && t < end
  })
}

const nf = new Intl.NumberFormat('en-IN')

function KpiCard({
  title,
  value,
  hint,
  hintClass,
  icon: Icon,
  iconWrap,
}: {
  title: string
  value: string
  hint: string
  hintClass?: string
  icon: typeof Package
  iconWrap: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className={clsx('mt-1 text-xs font-medium', hintClass ?? 'text-emerald-600')}>
            {hint}
          </p>
        </div>
        <div
          className={clsx(
            'flex size-11 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5',
            iconWrap,
          )}
        >
          <Icon className="size-5" strokeWidth={2} />
        </div>
      </div>
    </div>
  )
}

export function DashboardPage() {
  const navigate = useNavigate()
  const [period, setPeriod] = useState<'this' | 'last'>('this')
  const { state, activitiesSorted } = useAppData()

  const chartData = useMemo(() => {
    const acts = filterActivitiesByRange(state.activities, period)
    return aggregateCityChart(acts)
  }, [state.activities, period])

  const kpis = useMemo(() => {
    const completed = state.activities.filter((a) => a.status === 'Completed').length
    const pending = state.activities.filter((a) =>
      ['Pending', 'Processing', 'Overdue'].includes(a.status),
    ).length
    return {
      products: state.products.length,
      customers: state.customers.length,
      completed,
      pending,
    }
  }, [state.activities, state.products.length, state.customers.length])

  const smartAlerts = useMemo(() => {
    const list: { id: string; type: 'overdue' | 'warranty' | 'stock'; title: string; detail: string; meta: string }[] = []
    const overdue = activitiesSorted.find((a) => a.status === 'Overdue')
    if (overdue) {
      list.push({
        id: 'ov',
        type: 'overdue',
        title: 'Overdue Service',
        detail: `${overdue.product} — ${overdue.customer}`,
        meta: 'Requires escalation',
      })
    }
    const war = state.products.find((p) => p.warrantyUrgent)
    if (war) {
      list.push({
        id: 'w',
        type: 'warranty',
        title: 'Warranty Expiring',
        detail: `${war.name} — ${war.mfr}`,
        meta: war.warranty,
      })
    }
    const low = state.products.find((p) => p.stock > 0 && p.stock < 5)
    if (low) {
      list.push({
        id: 'lo',
        type: 'stock',
        title: 'Low Stock Alert',
        detail: low.name,
        meta: `Only ${low.stock} units left`,
      })
    }
    if (list.length === 0) {
      list.push({
        id: 'ok',
        type: 'warranty',
        title: 'All clear',
        detail: 'No critical alerts from current inventory.',
        meta: 'Check Smart Alerts for settings',
      })
    }
    return list
  }, [activitiesSorted, state.products])

  function bulkNotify() {
    const lines = smartAlerts.map((a) => `• ${a.title}: ${a.detail} (${a.meta})`).join('\n')
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`MedEquip alerts:\n${lines}`)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
          <p className="mt-1 text-slate-600">
            Welcome back! Here&apos;s what&apos;s happening with your medical equipment.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm outline-none ring-blue-500/20 focus:ring-4">
            <option>All Cities</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Bangalore</option>
          </select>
          <button
            type="button"
            onClick={() => navigate('/products', { state: { openAdd: true } })}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
          >
            <Plus className="size-4" />
            Add New Product
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total Products"
          value={nf.format(kpis.products)}
          hint="Live count from inventory"
          icon={Package}
          iconWrap="bg-blue-50 text-blue-600"
        />
        <KpiCard
          title="Total Customers"
          value={nf.format(kpis.customers)}
          hint="Records in customer DB"
          icon={ShoppingCart}
          iconWrap="bg-emerald-50 text-emerald-600"
        />
        <KpiCard
          title="Services Completed"
          value={nf.format(kpis.completed)}
          hint="Activities marked completed"
          icon={Activity}
          iconWrap="bg-violet-50 text-violet-600"
        />
        <KpiCard
          title="Open pipeline"
          value={nf.format(kpis.pending)}
          hint="Pending / processing / overdue"
          hintClass="text-rose-600"
          icon={AlertTriangle}
          iconWrap="bg-rose-50 text-rose-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">City-wise Service Status</h2>
            <div className="inline-flex rounded-full bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setPeriod('this')}
                className={clsx(
                  'rounded-full px-3 py-1.5 transition',
                  period === 'this' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600',
                )}
              >
                This Month
              </button>
              <button
                type="button"
                onClick={() => setPeriod('last')}
                className={clsx(
                  'rounded-full px-3 py-1.5 transition',
                  period === 'last' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600',
                )}
              >
                Last Month
              </button>
            </div>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Chart uses activity log in the selected window (rolling 30 / prior 30 days).
          </p>
          <div className="mt-4 h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="city" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.08)',
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: 16 }} />
                <Bar dataKey="completed" name="Completed" fill="#2563eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="inProgress" name="In Progress" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="overdue" name="Overdue" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Smart Alerts</h2>
            <button
              type="button"
              onClick={() => navigate('/alerts')}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>
          <ul className="mt-4 flex flex-1 flex-col gap-3">
            {smartAlerts.map((a) => (
              <li
                key={a.id}
                className={clsx(
                  'rounded-xl border p-4',
                  a.type === 'overdue' && 'border-rose-200 bg-rose-50/60',
                  a.type === 'warranty' && 'border-amber-200 bg-amber-50/60',
                  a.type === 'stock' && 'border-orange-200 bg-orange-50/50',
                )}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">{a.title}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{a.detail}</p>
                <p className="mt-0.5 text-xs text-slate-600">{a.meta}</p>
                <button
                  type="button"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  onClick={() =>
                    window.open(
                      `https://wa.me/?text=${encodeURIComponent(`${a.title}: ${a.detail}`)}`,
                      '_blank',
                      'noopener,noreferrer',
                    )
                  }
                >
                  <MessageCircle className="size-3.5" />
                  Notify
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={bulkNotify}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/25 hover:bg-emerald-700"
          >
            <MessageCircle className="size-4" />
            Send Bulk Notifications
          </button>
        </div>
      </div>

      <RecentActivitiesTable />
    </div>
  )
}
