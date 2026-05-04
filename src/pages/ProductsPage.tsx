import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { recentActivities } from '../data/mock'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { StatusBadge } from '../components/ui/Badge'

interface ProductRow {
  serial: string
  name: string
  sub: string
  model: string
  mfr: string
  status: 'In Stock' | 'Sold' | 'Under Service'
  warranty: string
  warrantyUrgent?: boolean
}

const rows: ProductRow[] = [
  {
    serial: 'ME-MRI-2024-0892',
    name: 'MRI Scanner Pro 3000',
    sub: 'High-field MRI System',
    model: 'Pro 3000',
    mfr: 'Siemens Healthineers',
    status: 'In Stock' as const,
    warranty: 'Mar 12, 2027',
  },
  {
    serial: 'ME-US-2023-4410',
    name: 'Ultrasound System HD',
    sub: 'Cart-based ultrasound',
    model: 'HD-500',
    mfr: 'GE Healthcare',
    status: 'Sold' as const,
    warranty: 'Expires in 7 days',
    warrantyUrgent: true,
  },
  {
    serial: 'ME-XR-2024-1201',
    name: 'Digital X-Ray Suite',
    sub: 'DR retrofit package',
    model: 'DX-R 100',
    mfr: 'Agfa Healthcare',
    status: 'Under Service' as const,
    warranty: 'Jun 02, 2026',
  },
]

export function ProductsPage() {
  return (
    <div className="space-y-8">
      <RecentActivitiesTable rows={recentActivities} />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Product Management</h1>
            <p className="mt-1 text-slate-600">
              Manage your medical equipment inventory and specifications.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 sm:self-auto"
          >
            <Plus className="size-4" />
            Add New Product
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <h2 className="text-lg font-semibold text-slate-900">Product Inventory</h2>
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  placeholder="Search products…"
                  className="w-52 rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-64"
                />
              </div>
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-blue-500/20 focus:ring-4">
                <option>All Status</option>
                <option>In Stock</option>
                <option>Sold</option>
              </select>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[960px] w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Serial Number</th>
                  <th className="px-5 py-3">Product Name</th>
                  <th className="px-5 py-3">Model</th>
                  <th className="px-5 py-3">Manufacturer</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Warranty</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.serial} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4 font-mono text-xs text-slate-700">{r.serial}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{r.name}</p>
                      <p className="text-xs text-slate-500">{r.sub}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{r.model}</td>
                    <td className="px-5 py-4 text-slate-700">{r.mfr}</td>
                    <td className="px-5 py-4">
                      <StatusBadge label={r.status} />
                    </td>
                    <td
                      className={
                        r.warrantyUrgent
                          ? 'px-5 py-4 text-sm font-medium text-rose-600'
                          : 'px-5 py-4 text-slate-700'
                      }
                    >
                      {r.warranty}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          aria-label="View"
                        >
                          <Eye className="size-4" />
                        </button>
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
