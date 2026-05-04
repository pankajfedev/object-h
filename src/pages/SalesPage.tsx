import { Eye, Pencil, Plus, Printer, Search } from 'lucide-react'
import { useState } from 'react'
import { recentActivities } from '../data/mock'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { StatusBadge } from '../components/ui/Badge'
import clsx from 'clsx'

const tabs = ['Sales Orders', 'Purchase Orders', 'Invoices'] as const

const orders = [
  {
    id: 'SO-2024-0156',
    date: 'Jan 18, 2024',
    eta: 'Feb 02, 2024',
    customer: 'Apollo Hospitals',
    loc: 'Chennai, Tamil Nadu',
    items: '3 items · MRI coils, patient table',
    amount: '₹8,45,000',
    gst: 'GST 18% included',
    pay: 'Partially Paid' as const,
    paid: '₹4,00,000 received',
    delivery: 'In Transit' as const,
    deliverySub: 'ETA: Jan 28 – Feb 02',
  },
  {
    id: 'SO-2024-0148',
    date: 'Jan 02, 2024',
    eta: 'Jan 20, 2024',
    customer: 'Max Healthcare',
    loc: 'Mumbai, Maharashtra',
    items: '2 items · Ultrasound probes',
    amount: '₹2,10,000',
    gst: 'GST 18% included',
    pay: 'Paid' as const,
    paid: 'Full settlement',
    delivery: 'Delivered' as const,
    deliverySub: 'Signed off Jan 19',
  },
]

export function SalesPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Sales Orders')

  return (
    <div className="space-y-8">
      <RecentActivitiesTable rows={recentActivities} />
      <div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sales & Purchase</h1>
            <p className="mt-1 text-slate-600">Manage sales orders, purchase orders, and invoices.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
            >
              <Plus className="size-4" />
              New Sale Order
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700"
            >
              <Plus className="size-4" />
              New Purchase Order
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
          <div className="flex flex-wrap border-b border-slate-100">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={clsx(
                  'relative px-5 py-3 text-sm font-semibold transition',
                  tab === t ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800',
                )}
              >
                {t}
                {tab === t && (
                  <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-blue-600" />
                )}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 border-b border-slate-100 px-5 py-3">
            <div className="relative mr-auto w-full min-w-[200px] max-w-xs sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input
                placeholder="Search orders…"
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4"
              />
            </div>
            <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-blue-500/20 focus:ring-4">
              <option>All Status</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[1100px] w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Order Details</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Products</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Delivery</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs font-semibold text-slate-900">{o.id}</p>
                      <p className="text-xs text-slate-500">
                        {o.date} · Expected {o.eta}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{o.customer}</p>
                      <p className="text-xs text-slate-500">{o.loc}</p>
                    </td>
                    <td className="max-w-[220px] px-5 py-4 text-xs text-slate-600">{o.items}</td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-900">{o.amount}</p>
                      <p className="text-xs text-slate-500">{o.gst}</p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge label={o.pay} />
                      <p className="mt-1 text-xs text-slate-500">{o.paid}</p>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge label={o.delivery} />
                      <p className="mt-1 text-xs text-slate-500">{o.deliverySub}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button type="button" className="rounded-lg p-2 text-blue-600 hover:bg-blue-50">
                          <Eye className="size-4" />
                        </button>
                        <button type="button" className="rounded-lg p-2 text-amber-600 hover:bg-amber-50">
                          <Pencil className="size-4" />
                        </button>
                        <button type="button" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100">
                          <Printer className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-slate-100 px-5 py-3 text-center text-xs text-slate-500">
            Showing {tab} — connect your API to load live rows.
          </p>
        </div>
      </div>
    </div>
  )
}
