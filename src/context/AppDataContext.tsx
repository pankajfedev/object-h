import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ActivityRow } from '../data/mock'
import { createSeedState, STORAGE_VERSION } from '../data/seed'
import { formatRelative, newId } from '../lib/time'
import type {
  AppDataState,
  Customer,
  Product,
  PurchaseOrder,
  InvoiceRow,
  SaleOrder,
  StoredActivity,
} from '../types/domain'

const LS_KEY = 'medequip-app-data-v1'

function loadState(): AppDataState {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return createSeedState()
    const parsed = JSON.parse(raw) as AppDataState
    if (!parsed || parsed.version !== STORAGE_VERSION) return createSeedState()
    return parsed
  } catch {
    return createSeedState()
  }
}

function toActivityRow(a: StoredActivity): ActivityRow {
  return {
    id: a.id,
    activity: a.activity,
    activitySub: a.activitySub,
    product: a.product,
    customer: a.customer,
    city: a.city,
    status: a.status,
    tone: a.tone,
    date: formatRelative(a.createdAt),
  }
}

interface AppDataContextValue {
  state: AppDataState
  activityRows: ActivityRow[]
  /** Sorted newest first */
  activitiesSorted: StoredActivity[]
  setStateDirect: (s: AppDataState) => void
  resetToSeed: () => void
  addActivity: (partial: Omit<StoredActivity, 'id' | 'createdAt'> & { createdAt?: string }) => void
  upsertProduct: (p: Product) => void
  deleteProduct: (id: string) => void
  upsertCustomer: (c: Customer) => void
  deleteCustomer: (id: string) => void
  upsertSaleOrder: (o: SaleOrder) => void
  deleteSaleOrder: (id: string) => void
  addPurchaseOrder: (partial: Omit<PurchaseOrder, 'id'>) => void
  addInvoice: (partial: Omit<InvoiceRow, 'id'>) => void
}

const AppDataContext = createContext<AppDataContextValue | null>(null)

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppDataState>(loadState)

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(state))
  }, [state])

  const activitiesSorted = useMemo(
    () =>
      [...state.activities].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [state.activities],
  )

  const activityRows = useMemo(
    () => activitiesSorted.map(toActivityRow),
    [activitiesSorted],
  )

  const setStateDirect = useCallback((s: AppDataState) => {
    setState(s)
  }, [])

  const resetToSeed = useCallback(() => {
    setState(createSeedState())
  }, [])

  const addActivity = useCallback(
    (partial: Omit<StoredActivity, 'id' | 'createdAt'> & { createdAt?: string }) => {
      const row: StoredActivity = {
        id: newId(),
        createdAt: partial.createdAt ?? new Date().toISOString(),
        activity: partial.activity,
        activitySub: partial.activitySub,
        product: partial.product,
        customer: partial.customer,
        city: partial.city,
        status: partial.status,
        tone: partial.tone,
      }
      setState((prev) => ({
        ...prev,
        activities: [row, ...prev.activities],
      }))
    },
    [],
  )

  const upsertProduct = useCallback((p: Product) => {
    setState((prev) => {
      const ix = prev.products.findIndex((x) => x.id === p.id)
      const products =
        ix === -1
          ? [...prev.products, p]
          : prev.products.map((x, i) => (i === ix ? p : x))
      return { ...prev, products }
    })
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }))
  }, [])

  const upsertCustomer = useCallback((c: Customer) => {
    setState((prev) => {
      const ix = prev.customers.findIndex((x) => x.id === c.id)
      const customers =
        ix === -1
          ? [...prev.customers, c]
          : prev.customers.map((x, i) => (i === ix ? c : x))
      return { ...prev, customers }
    })
  }, [])

  const deleteCustomer = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customers: prev.customers.filter((c) => c.id !== id),
    }))
  }, [])

  const upsertSaleOrder = useCallback((o: SaleOrder) => {
    setState((prev) => {
      const ix = prev.salesOrders.findIndex((x) => x.id === o.id)
      const salesOrders =
        ix === -1
          ? [...prev.salesOrders, o]
          : prev.salesOrders.map((x, i) => (i === ix ? o : x))
      return { ...prev, salesOrders }
    })
  }, [])

  const deleteSaleOrder = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      salesOrders: prev.salesOrders.filter((o) => o.id !== id),
    }))
  }, [])

  const addPurchaseOrder = useCallback((partial: Omit<PurchaseOrder, 'id'>) => {
    const row: PurchaseOrder = { ...partial, id: newId() }
    setState((prev) => ({
      ...prev,
      purchaseOrders: [...prev.purchaseOrders, row],
    }))
  }, [])

  const addInvoice = useCallback((partial: Omit<InvoiceRow, 'id'>) => {
    const row: InvoiceRow = { ...partial, id: newId() }
    setState((prev) => ({
      ...prev,
      invoices: [...prev.invoices, row],
    }))
  }, [])

  const value = useMemo(
    () => ({
      state,
      activityRows,
      activitiesSorted,
      setStateDirect,
      resetToSeed,
      addActivity,
      upsertProduct,
      deleteProduct,
      upsertCustomer,
      deleteCustomer,
      upsertSaleOrder,
      deleteSaleOrder,
      addPurchaseOrder,
      addInvoice,
    }),
    [
      state,
      activityRows,
      activitiesSorted,
      setStateDirect,
      resetToSeed,
      addActivity,
      upsertProduct,
      deleteProduct,
      upsertCustomer,
      deleteCustomer,
      upsertSaleOrder,
      deleteSaleOrder,
      addPurchaseOrder,
      addInvoice,
    ],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider')
  return ctx
}
