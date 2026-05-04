import { AlertTriangle, IndianRupee, Layers, MessageCircle, Plus, XCircle } from 'lucide-react'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { RecentActivitiesTable } from '../components/RecentActivitiesTable'
import { useAppData } from '../context/AppDataContext'

export function InventoryPage() {
  const navigate = useNavigate()
  const { state } = useAppData()

  const kpis = useMemo(() => {
    const total = state.products.length
    const low = state.products.filter((p) => p.stock > 0 && p.stock < 5).length
    const out = state.products.filter((p) => p.stock === 0).length
    const valueNum = state.products.reduce((s, p) => s + p.stock * 1000, 0)
    const valueL = (valueNum / 100000).toFixed(1)
    return [
      { label: 'Total Items', value: String(total), sub: 'SKUs in catalog', color: 'text-blue-600', bg: 'bg-blue-50', icon: Layers },
      { label: 'Low Stock Alerts', value: String(low), sub: 'Under 5 units', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertTriangle },
      { label: 'Out of Stock', value: String(out), sub: 'Zero on hand', color: 'text-rose-600', bg: 'bg-rose-50', icon: XCircle },
      { label: 'Est. stock value', value: `₹${valueL}L`, sub: 'Demo valuation (₹1k × unit)', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: IndianRupee },
    ] as const
  }, [state.products])

  function bulkNotify() {
    const low = state.products.filter((p) => p.stock > 0 && p.stock < 5)
    const lines = low.map((p) => `${p.name}: ${p.stock} left`).join('\n') || 'No low-stock SKUs.'
    window.open(`https://wa.me/?text=${encodeURIComponent(`Inventory:\n${lines}`)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={bulkNotify}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700"
        >
          <MessageCircle className="size-4" />
          Send Bulk Notifications
        </button>
      </div>
      <RecentActivitiesTable />
      <div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Inventory Management</h1>
            <p className="mt-1 text-slate-600">
              Monitor stock levels, track inventory movements, and manage reorders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/products', { state: { openAdd: true } })}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 sm:self-auto"
          >
            <Plus className="size-4" />
            Update Stock
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => {
            const Icon = k.icon
            return (
              <div
                key={k.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium text-slate-500">{k.label}</p>
                  <div
                    className={`flex size-10 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5 ${k.bg}`}
                  >
                    <Icon className={`size-5 ${k.color}`} strokeWidth={2} />
                  </div>
                </div>
                <p className={`mt-3 text-3xl font-bold tracking-tight ${k.color}`}>{k.value}</p>
                {k.sub ? <p className="mt-1 text-xs text-slate-500">{k.sub}</p> : null}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
