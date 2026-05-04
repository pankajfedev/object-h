import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { StatusBadge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { useAppData } from '../context/AppDataContext'
import { newId } from '../lib/time'
import type { Product, ProductStatus } from '../types/domain'

function emptyProduct(): Product {
  return {
    id: '',
    serial: '',
    name: '',
    sub: '',
    model: '',
    mfr: '',
    status: 'In Stock',
    warranty: '',
    stock: 0,
  }
}

export function ProductsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { state, upsertProduct, deleteProduct, addActivity } = useAppData()

  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState<ProductStatus | 'All'>('All')
  const [editor, setEditor] = useState<'add' | 'edit' | null>(null)
  const [form, setForm] = useState<Product>(emptyProduct)
  const [view, setView] = useState<Product | null>(null)

  useEffect(() => {
    const s = location.state as { openAdd?: boolean } | null
    if (s?.openAdd) {
      /* eslint-disable react-hooks/set-state-in-effect -- bootstrap modal from dashboard route state */
      setForm({ ...emptyProduct(), id: newId() })
      setEditor('add')
      /* eslint-enable react-hooks/set-state-in-effect */
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location, navigate])

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.products.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false
      if (!needle) return true
      const blob = `${p.serial} ${p.name} ${p.sub} ${p.model} ${p.mfr}`.toLowerCase()
      return blob.includes(needle)
    })
  }, [state.products, q, statusFilter])

  function openAdd() {
    setForm({ ...emptyProduct(), id: newId() })
    setEditor('add')
  }

  function openEdit(p: Product) {
    setForm({ ...p })
    setEditor('edit')
  }

  function save() {
    if (!form.serial.trim() || !form.name.trim()) return
    const warrantyUrgent = /expire|7\s*day|urgent/i.test(form.warranty)
    const row: Product = {
      ...form,
      warrantyUrgent: warrantyUrgent || form.warrantyUrgent,
    }
    upsertProduct(row)
    addActivity({
      activity: editor === 'add' ? 'Product Added' : 'Product Updated',
      activitySub: row.serial,
      product: row.name,
      customer: row.mfr,
      city: '—',
      status: 'Processing',
      tone: 'blue',
    })
    setEditor(null)
  }

  function remove(p: Product) {
    if (!window.confirm(`Delete product ${p.serial}? This cannot be undone.`)) return
    deleteProduct(p.id)
    addActivity({
      activity: 'Product Removed',
      activitySub: p.serial,
      product: p.name,
      customer: p.mfr,
      city: '—',
      status: 'Pending',
      tone: 'amber',
    })
  }

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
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
            onClick={openAdd}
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
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products…"
                  className="w-52 rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-64"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ProductStatus | 'All')}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-blue-500/20 focus:ring-4"
              >
                <option value="All">All Status</option>
                <option value="In Stock">In Stock</option>
                <option value="Sold">Sold</option>
                <option value="Under Service">Under Service</option>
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
                  <th className="px-5 py-3">Stock</th>
                  <th className="px-5 py-3">Warranty</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60">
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
                    <td className="px-5 py-4 text-slate-700">{r.stock}</td>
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
                          onClick={() => setView(r)}
                        >
                          <Eye className="size-4" />
                        </button>
                        <button
                          type="button"
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                          aria-label="Edit"
                          onClick={() => openEdit(r)}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                          aria-label="Delete"
                          onClick={() => remove(r)}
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
          {rows.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">No products match filters.</p>
          ) : null}
        </div>
      </div>

      <Modal
        open={editor !== null}
        title={editor === 'add' ? 'Add product' : 'Edit product'}
        onClose={() => setEditor(null)}
        footer={
          <>
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setEditor(null)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              onClick={save}
            >
              Save
            </button>
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Serial number</span>
            <input
              value={form.serial}
              onChange={(e) => setForm((f) => ({ ...f, serial: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Product name</span>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Description</span>
            <input
              value={form.sub}
              onChange={(e) => setForm((f) => ({ ...f, sub: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Model</span>
            <input
              value={form.model}
              onChange={(e) => setForm((f) => ({ ...f, model: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Manufacturer</span>
            <input
              value={form.mfr}
              onChange={(e) => setForm((f) => ({ ...f, mfr: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Status</span>
            <select
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as ProductStatus }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="In Stock">In Stock</option>
              <option value="Sold">Sold</option>
              <option value="Under Service">Under Service</option>
            </select>
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Stock (units)</span>
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm((f) => ({ ...f, stock: Number(e.target.value) || 0 }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Warranty note</span>
            <input
              value={form.warranty}
              onChange={(e) => setForm((f) => ({ ...f, warranty: e.target.value }))}
              placeholder="e.g. Mar 12, 2027 or Expires in 7 days"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="flex items-center gap-2 sm:col-span-2">
            <input
              type="checkbox"
              checked={Boolean(form.warrantyUrgent)}
              onChange={(e) => setForm((f) => ({ ...f, warrantyUrgent: e.target.checked }))}
            />
            <span className="text-sm text-slate-700">Mark warranty as urgent</span>
          </label>
        </div>
      </Modal>

      <Modal open={view !== null} title="Product details" onClose={() => setView(null)}>
        {view ? (
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-slate-500">Serial</dt>
              <dd className="font-mono text-slate-900">{view.serial}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Name</dt>
              <dd className="text-slate-900">{view.name}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Model / Mfr</dt>
              <dd className="text-slate-900">
                {view.model} · {view.mfr}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Status</dt>
              <dd>
                <StatusBadge label={view.status} />
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Stock</dt>
              <dd className="text-slate-900">{view.stock}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Warranty</dt>
              <dd className="text-slate-900">{view.warranty}</dd>
            </div>
          </dl>
        ) : null}
      </Modal>
    </div>
  )
}
