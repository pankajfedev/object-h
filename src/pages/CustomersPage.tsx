import { useMemo, useState } from 'react'
import { MessageCircle, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { Modal } from '../components/ui/Modal'
import { useAppData } from '../context/AppDataContext'
import { newId } from '../lib/time'
import type { Customer } from '../types/domain'

function emptyCustomer(): Customer {
  return {
    id: '',
    name: '',
    email: '',
    phone: '',
    location: '',
    productCount: 0,
    done: 0,
    pending: 0,
  }
}

export function CustomersPage() {
  const { state, upsertCustomer, deleteCustomer, addActivity } = useAppData()
  const [q, setQ] = useState('')
  const [cityQ, setCityQ] = useState('')
  const [editor, setEditor] = useState<'add' | 'edit' | null>(null)
  const [form, setForm] = useState<Customer>(emptyCustomer())

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const cityNeedle = cityQ.trim().toLowerCase()
    return state.customers.filter((c) => {
      if (cityNeedle && !c.location.toLowerCase().includes(cityNeedle)) return false
      if (!needle) return true
      const blob = `${c.name} ${c.email} ${c.phone} ${c.location}`.toLowerCase()
      return blob.includes(needle)
    })
  }, [state.customers, q, cityQ])

  function save() {
    if (!form.name.trim() || !form.email.trim()) return
    const row = { ...form, id: form.id || newId() }
    upsertCustomer(row)
    addActivity({
      activity: editor === 'add' ? 'New Customer' : 'Customer Updated',
      activitySub: row.email,
      product: row.name,
      customer: row.location,
      city: row.location.split(',')[0]?.trim() || '—',
      status: 'Active',
      tone: 'violet',
    })
    setEditor(null)
  }

  function remove(c: Customer) {
    if (!window.confirm(`Remove customer ${c.name}?`)) return
    deleteCustomer(c.id)
    addActivity({
      activity: 'Customer Removed',
      activitySub: c.email,
      product: c.name,
      customer: c.location,
      city: c.location.split(',')[0]?.trim() || '—',
      status: 'Pending',
      tone: 'amber',
    })
  }

  function waLink(phone: string) {
    const digits = phone.replace(/\D/g, '')
    const num = digits.startsWith('91') ? digits : `91${digits}`
    window.open(`https://wa.me/${num}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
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
            onClick={() => {
              setForm({ ...emptyCustomer(), id: newId() })
              setEditor('add')
            }}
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
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search customers…"
                  className="w-52 rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-64"
                />
              </div>
              <input
                value={cityQ}
                onChange={(e) => setCityQ(e.target.value)}
                placeholder="Filter city…"
                className="w-40 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4 sm:w-48"
              />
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
                {rows.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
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
                          onClick={() => waLink(c.phone)}
                        >
                          <MessageCircle className="size-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-700">{c.location}</td>
                    <td className="px-5 py-4 font-medium text-slate-900">{c.productCount} Products</td>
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
                          onClick={() => {
                            setForm({ ...c })
                            setEditor('edit')
                          }}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                          aria-label="Delete"
                          onClick={() => remove(c)}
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
            <p className="px-5 py-8 text-center text-sm text-slate-500">No customers match filters.</p>
          ) : null}
        </div>
      </div>

      <Modal
        open={editor !== null}
        title={editor === 'add' ? 'Add customer' : 'Edit customer'}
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
            <span className="text-xs font-medium text-slate-600">Hospital / customer name</span>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Phone</span>
            <input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Location</span>
            <input
              value={form.location}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="City, State"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Products (count)</span>
            <input
              type="number"
              min={0}
              value={form.productCount}
              onChange={(e) => setForm((f) => ({ ...f, productCount: Number(e.target.value) || 0 }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Services completed</span>
            <input
              type="number"
              min={0}
              value={form.done}
              onChange={(e) => setForm((f) => ({ ...f, done: Number(e.target.value) || 0 }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="text-xs font-medium text-slate-600">Services pending</span>
            <input
              type="number"
              min={0}
              value={form.pending}
              onChange={(e) => setForm((f) => ({ ...f, pending: Number(e.target.value) || 0 }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
        </div>
      </Modal>
    </div>
  )
}
