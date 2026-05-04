import { MessageCircle, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { recentActivities } from '../data/mock'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'

const customers = [
  {
    name: 'Apollo Hospitals',
    email: 'procurement@apollohospitals.in',
    phone: '+91 98765 43210',
    location: 'Mumbai, Maharashtra',
    products: 12,
    done: 45,
    pending: 2,
  },
  {
    name: 'Fortis Healthcare',
    email: 'ops@fortishealthcare.com',
    phone: '+91 98100 11223',
    location: 'Delhi, NCR',
    products: 8,
    done: 30,
    pending: 0,
  },
  {
    name: 'Max Healthcare',
    email: 'assets@maxhealthcare.org',
    phone: '+91 91234 55667',
    location: 'Gurgaon, Haryana',
    products: 15,
    done: 52,
    pending: 1,
  },
]

export function CustomersPage() {
  return (
    <div className="space-y-8">
      <RecentActivitiesTable rows={recentActivities} />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Customer Management</h1>
            <p className="mt-1 text-slate-600">
              Manage customer information and service history.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 sm:self-auto"
          >
            <Plus className="size-4" />
            Add New Customer
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <h2 className="text-lg font-semibold text-slate-900">Customer Database</h2>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  placeholder="Search customers…"
                  className="w-52 rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-64"
                />
              </div>
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-blue-500/20 focus:ring-4">
                <option>All Cities</option>
                <option>Mumbai</option>
                <option>Delhi</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[900px] w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Products</th>
                  <th className="px-5 py-3">Services</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.email} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-700">{c.phone}</span>
                        <button
                          type="button"
                          className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50"
                          aria-label="WhatsApp"
                        >
                          <MessageCircle className="size-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{c.location}</td>
                    <td className="px-5 py-4 font-medium text-slate-900">{c.products} Products</td>
                    <td className="px-5 py-4 text-sm">
                      <span className="font-semibold text-slate-900">{c.done} Completed</span>
                      {c.pending > 0 && (
                        <span className="ml-2 font-semibold text-rose-600">{c.pending} Pending</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                          aria-label="Edit"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                          aria-label="Delete"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
