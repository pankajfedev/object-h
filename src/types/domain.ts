import type { ActivityStatus } from '../data/mock'

export type ProductStatus = 'In Stock' | 'Sold' | 'Under Service'

export interface Product {
  id: string
  serial: string
  name: string
  sub: string
  model: string
  mfr: string
  status: ProductStatus
  warranty: string
  warrantyUrgent?: boolean
  stock: number
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  location: string
  productCount: number
  done: number
  pending: number
}

export interface StoredActivity {
  id: string
  createdAt: string
  activity: string
  activitySub: string
  product: string
  customer: string
  city: string
  status: ActivityStatus
  tone: 'emerald' | 'blue' | 'rose' | 'violet' | 'amber'
}

export type SalePayment = 'Partially Paid' | 'Paid'
export type SaleDelivery = 'In Transit' | 'Delivered' | 'Processing'

export interface SaleOrder {
  id: string
  orderId: string
  dateLabel: string
  etaLabel: string
  customer: string
  loc: string
  items: string
  amount: string
  gst: string
  pay: SalePayment
  paid: string
  delivery: SaleDelivery
  deliverySub: string
}

export interface PurchaseOrder {
  id: string
  poId: string
  vendor: string
  placedLabel: string
  etaLabel: string
  items: string
  amount: string
  status: 'Ordered' | 'In Transit' | 'Received'
}

export interface InvoiceRow {
  id: string
  invId: string
  issuedLabel: string
  customer: string
  amount: string
  status: 'Unpaid' | 'Partial' | 'Paid'
}

export interface AppDataState {
  version: number
  products: Product[]
  customers: Customer[]
  activities: StoredActivity[]
  salesOrders: SaleOrder[]
  purchaseOrders: PurchaseOrder[]
  invoices: InvoiceRow[]
}
