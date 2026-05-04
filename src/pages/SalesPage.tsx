import { Eye, Pencil, Plus, Printer, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { StatusBadge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { useAppData } from '../context/AppDataContext'
import { newId } from '../lib/time'
import type { InvoiceRow, SaleOrder, SaleDelivery, SalePayment } from '../types/domain'
import clsx from 'clsx'

const tabs = ['Sales Orders', 'Purchase Orders', 'Invoices'] as const

const payOptions: SalePayment[] = ['Partially Paid', 'Paid']
const deliveryOptions: SaleDelivery[] = ['In Transit', 'Delivered', 'Processing']

export function SalesPage() {
  const { state, upsertSaleOrder, deleteSaleOrder, addPurchaseOrder, addInvoice, addActivity } =
    useAppData()
  const [tab, setTab] = useState<(typeof tabs)[number]>('Sales Orders')
  const [q, setQ] = useState('')
  const [saleModal, setSaleModal] = useState<'new' | 'edit' | null>(null)
  const [saleForm, setSaleForm] = useState<SaleOrder | null>(null)
  const [viewSale, setViewSale] = useState<SaleOrder | null>(null)
  const [poModal, setPoModal] = useState(false)
  const [invModal, setInvModal] = useState(false)
  const [poForm, setPoForm] = useState({
    vendor: '',
    items: '',
    amount: '',
    etaLabel: '',
  })
  const [invForm, setInvForm] = useState({
    customer: '',
    amount: '',
    status: 'Unpaid' as InvoiceRow['status'],
  })

  const filteredSales = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.salesOrders.filter(
      (o) =>
        !needle ||
        `${o.orderId} ${o.customer} ${o.loc} ${o.items}`.toLowerCase().includes(needle),
    )
  }, [state.salesOrders, q])

  const filteredPo = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.purchaseOrders.filter(
      (o) => !needle || `${o.poId} ${o.vendor} ${o.items}`.toLowerCase().includes(needle),
    )
  }, [state.purchaseOrders, q])

  const filteredInv = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return state.invoices.filter(
      (o) => !needle || `${o.invId} ${o.customer}`.toLowerCase().includes(needle),
    )
  }, [state.invoices, q])

  function openNewSale() {
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
    setSaleForm({
      id: newId(),
      orderId: `SO-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
      dateLabel: today,
      etaLabel: today,
      customer: '',
      loc: '',
      items: '',
      amount: '₹0',
      gst: 'GST 18% included',
      pay: 'Partially Paid',
      paid: '',
      delivery: 'Processing',
      deliverySub: 'Awaiting confirmation',
    })
    setSaleModal('new')
  }

  function saveSale() {
    if (!saleForm || !saleForm.customer.trim() || !saleForm.orderId.trim()) return
    upsertSaleOrder(saleForm)
    addActivity({
      activity: saleModal === 'new' ? 'New Sale' : 'Sale Updated',
      activitySub: saleForm.orderId,
      product: saleForm.items.split('·')[1]?.trim() || saleForm.items,
      customer: saleForm.customer,
      city: saleForm.loc.split(',')[0]?.trim() || '—',
      status: saleForm.delivery === 'Delivered' ? 'Completed' : 'Processing',
      tone: 'blue',
    })
    setSaleModal(null)
    setSaleForm(null)
  }

  function removeSale(o: SaleOrder) {
    if (!window.confirm(`Delete order ${o.orderId}?`)) return
    deleteSaleOrder(o.id)
  }

  function savePo() {
    if (!poForm.vendor.trim()) return
    const today = new Date().toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    addPurchaseOrder({
      poId: `PO-${Date.now().toString(36).toUpperCase()}`,
      vendor: poForm.vendor,
      placedLabel: today,
      etaLabel: poForm.etaLabel || 'TBD',
      items: poForm.items || '—',
      amount: poForm.amount || '₹0',
      status: 'Ordered',
    })
    addActivity({
      activity: 'Purchase Order',
      activitySub: 'Procurement',
      product: poForm.items,
      customer: poForm.vendor,
      city: '—',
      status: 'Processing',
      tone: 'blue',
    })
    setPoModal(false)
    setPoForm({ vendor: '', items: '', amount: '', etaLabel: '' })
  }

  function saveInv() {
    if (!invForm.customer.trim()) return
    const today = new Date().toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    addInvoice({
      invId: `INV-${Date.now().toString(36).toUpperCase()}`,
      issuedLabel: today,
      customer: invForm.customer,
      amount: invForm.amount || '₹0',
      status: invForm.status,
    })
    addActivity({
      activity: 'Invoice Issued',
      activitySub: 'Billing',
      product: invForm.amount,
      customer: invForm.customer,
      city: '—',
      status: 'Pending',
      tone: 'amber',
    })
    setInvModal(false)
    setInvForm({ customer: '', amount: '', status: 'Unpaid' })
  }

  return (
    <div className="space-y-8">
      <RecentActivitiesTable />
      <div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sales & Purchase</h1>
            <p className="mt-1 text-slate-600">Manage sales orders, purchase orders, and invoices.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={openNewSale}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700"
            >
              <Plus className="size-4" />
              New Sale Order
            </button>
            <button
              type="button"
              onClick={() => setPoModal(true)}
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
                onClick={() => {
                  setTab(t)
                  setQ('')
                }}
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
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search…"
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4"
              />
            </div>
            {tab === 'Invoices' ? (
              <button
                type="button"
                onClick={() => setInvModal(true)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                New Invoice
              </button>
            ) : null}
          </div>

          {tab === 'Sales Orders' ? (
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
                  {filteredSales.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4">
                        <p className="font-mono text-xs font-semibold text-slate-900">{o.orderId}</p>
                        <p className="text-xs text-slate-500">
                          {o.dateLabel} · Expected {o.etaLabel}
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
                          <button
                            type="button"
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                            onClick={() => setViewSale(o)}
                          >
                            <Eye className="size-4" />
                          </button>
                          <button
                            type="button"
                            className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                            onClick={() => {
                              setSaleForm({ ...o })
                              setSaleModal('edit')
                            }}
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            type="button"
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                            onClick={() =>
                              window.alert(
                                `${o.orderId}\n${o.customer}\n${o.amount}\n${o.items}`,
                              )
                            }
                          >
                            <Printer className="size-4" />
                          </button>
                          <button
                            type="button"
                            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                            onClick={() => removeSale(o)}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredSales.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-500">No sales orders match.</p>
              ) : null}
            </div>
          ) : null}

          {tab === 'Purchase Orders' ? (
            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3">PO</th>
                    <th className="px-5 py-3">Vendor</th>
                    <th className="px-5 py-3">Items</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPo.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4 font-mono text-xs font-semibold">{o.poId}</td>
                      <td className="px-5 py-4">{o.vendor}</td>
                      <td className="px-5 py-4 text-xs text-slate-600">{o.items}</td>
                      <td className="px-5 py-4 font-medium">{o.amount}</td>
                      <td className="px-5 py-4">
                        <StatusBadge label={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredPo.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-500">
                  No purchase orders yet. Create one with the green button above.
                </p>
              ) : null}
            </div>
          ) : null}

          {tab === 'Invoices' ? (
            <div className="overflow-x-auto">
              <table className="min-w-[720px] w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-5 py-3">Invoice</th>
                    <th className="px-5 py-3">Issued</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Amount</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInv.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-4 font-mono text-xs font-semibold">{o.invId}</td>
                      <td className="px-5 py-4 text-slate-600">{o.issuedLabel}</td>
                      <td className="px-5 py-4 font-medium text-slate-900">{o.customer}</td>
                      <td className="px-5 py-4">{o.amount}</td>
                      <td className="px-5 py-4">
                        <StatusBadge label={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredInv.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-500">
                  No invoices yet. Use &quot;New Invoice&quot;.
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <Modal
        open={saleModal !== null && saleForm !== null}
        title={saleModal === 'new' ? 'New sale order' : 'Edit sale order'}
        onClose={() => {
          setSaleModal(null)
          setSaleForm(null)
        }}
        footer={
          <>
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => {
                setSaleModal(null)
                setSaleForm(null)
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              onClick={saveSale}
            >
              Save
            </button>
          </>
        }
      >
        {saleForm ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <label>
              <span className="text-xs font-medium text-slate-600">Order ID</span>
              <input
                value={saleForm.orderId}
                onChange={(e) => setSaleForm((f) => f && { ...f, orderId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label>
              <span className="text-xs font-medium text-slate-600">Order date label</span>
              <input
                value={saleForm.dateLabel}
                onChange={(e) => setSaleForm((f) => f && { ...f, dateLabel: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="text-xs font-medium text-slate-600">Customer</span>
              <input
                value={saleForm.customer}
                onChange={(e) => setSaleForm((f) => f && { ...f, customer: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="text-xs font-medium text-slate-600">Location</span>
              <input
                value={saleForm.loc}
                onChange={(e) => setSaleForm((f) => f && { ...f, loc: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label className="sm:col-span-2">
              <span className="text-xs font-medium text-slate-600">Line items</span>
              <input
                value={saleForm.items}
                onChange={(e) => setSaleForm((f) => f && { ...f, items: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label>
              <span className="text-xs font-medium text-slate-600">Amount</span>
              <input
                value={saleForm.amount}
                onChange={(e) => setSaleForm((f) => f && { ...f, amount: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label>
              <span className="text-xs font-medium text-slate-600">Payment</span>
              <select
                value={saleForm.pay}
                onChange={(e) =>
                  setSaleForm((f) => f && { ...f, pay: e.target.value as SalePayment })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {payOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="text-xs font-medium text-slate-600">Amount paid note</span>
              <input
                value={saleForm.paid}
                onChange={(e) => setSaleForm((f) => f && { ...f, paid: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
            <label>
              <span className="text-xs font-medium text-slate-600">Delivery</span>
              <select
                value={saleForm.delivery}
                onChange={(e) =>
                  setSaleForm((f) => f && { ...f, delivery: e.target.value as SaleDelivery })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {deliveryOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="text-xs font-medium text-slate-600">ETA / delivery note</span>
              <input
                value={saleForm.deliverySub}
                onChange={(e) => setSaleForm((f) => f && { ...f, deliverySub: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </label>
          </div>
        ) : null}
      </Modal>

      <Modal open={viewSale !== null} title="Order details" onClose={() => setViewSale(null)}>
        {viewSale ? (
          <pre className="whitespace-pre-wrap text-sm text-slate-700">
            {JSON.stringify(viewSale, null, 2)}
          </pre>
        ) : null}
      </Modal>

      <Modal
        open={poModal}
        title="New purchase order"
        onClose={() => setPoModal(false)}
        footer={
          <>
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
              onClick={() => setPoModal(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
              onClick={savePo}
            >
              Create PO
            </button>
          </>
        }
      >
        <div className="grid gap-3">
          <label>
            <span className="text-xs font-medium text-slate-600">Vendor</span>
            <input
              value={poForm.vendor}
              onChange={(e) => setPoForm((f) => ({ ...f, vendor: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Items</span>
            <input
              value={poForm.items}
              onChange={(e) => setPoForm((f) => ({ ...f, items: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Amount</span>
            <input
              value={poForm.amount}
              onChange={(e) => setPoForm((f) => ({ ...f, amount: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">ETA note</span>
            <input
              value={poForm.etaLabel}
              onChange={(e) => setPoForm((f) => ({ ...f, etaLabel: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
        </div>
      </Modal>

      <Modal
        open={invModal}
        title="New invoice"
        onClose={() => setInvModal(false)}
        footer={
          <>
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
              onClick={() => setInvModal(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
              onClick={saveInv}
            >
              Create invoice
            </button>
          </>
        }
      >
        <div className="grid gap-3">
          <label>
            <span className="text-xs font-medium text-slate-600">Customer</span>
            <input
              value={invForm.customer}
              onChange={(e) => setInvForm((f) => ({ ...f, customer: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Amount</span>
            <input
              value={invForm.amount}
              onChange={(e) => setInvForm((f) => ({ ...f, amount: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
          </label>
          <label>
            <span className="text-xs font-medium text-slate-600">Status</span>
            <select
              value={invForm.status}
              onChange={(e) =>
                setInvForm((f) => ({ ...f, status: e.target.value as InvoiceRow['status'] }))
              }
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="Unpaid">Unpaid</option>
              <option value="Partial">Partial</option>
              <option value="Paid">Paid</option>
            </select>
          </label>
        </div>
      </Modal>
    </div>
  )
}
