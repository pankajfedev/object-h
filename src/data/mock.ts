export type ActivityStatus =
  | 'Completed'
  | 'Processing'
  | 'Overdue'
  | 'Active'
  | 'Pending'

export interface ActivityRow {
  id: string
  activity: string
  activitySub: string
  product: string
  customer: string
  city: string
  status: ActivityStatus
  date: string
  tone: 'emerald' | 'blue' | 'rose' | 'violet' | 'amber'
}

export const recentActivities: ActivityRow[] = [
  {
    id: '1',
    activity: 'Service Completed',
    activitySub: 'Maintenance',
    product: 'MRI Scanner Pro 3000',
    customer: 'Max Healthcare',
    city: 'Mumbai',
    status: 'Completed',
    date: '2 hours ago',
    tone: 'emerald',
  },
  {
    id: '2',
    activity: 'New Sale',
    activitySub: 'Order #SO-2024-0155',
    product: 'Ultrasound System HD',
    customer: 'Apollo Hospitals',
    city: 'Delhi',
    status: 'Processing',
    date: '4 hours ago',
    tone: 'blue',
  },
  {
    id: '3',
    activity: 'Service Overdue',
    activitySub: 'Calibration',
    product: 'CT Scanner Elite',
    customer: 'Fortis Healthcare',
    city: 'Bangalore',
    status: 'Overdue',
    date: '1 day ago',
    tone: 'rose',
  },
  {
    id: '4',
    activity: 'New Customer',
    activitySub: 'Registration',
    product: 'Medanta Hospital',
    customer: 'Gurgaon',
    city: 'Gurgaon',
    status: 'Active',
    date: '1 day ago',
    tone: 'violet',
  },
  {
    id: '5',
    activity: 'Product Delivered',
    activitySub: 'Logistics',
    product: 'Digital X-Ray System',
    customer: 'AIIMS Hospital',
    city: 'Chennai',
    status: 'Pending',
    date: '3 days ago',
    tone: 'amber',
  },
]

export const cityServiceData = [
  { city: 'Mumbai', completed: 42, pending: 8, inProgress: 12, overdue: 5 },
  { city: 'Delhi', completed: 38, pending: 10, inProgress: 9, overdue: 4 },
  { city: 'Bangalore', completed: 35, pending: 12, inProgress: 11, overdue: 6 },
  { city: 'Chennai', completed: 28, pending: 7, inProgress: 8, overdue: 3 },
  { city: 'Hyderabad', completed: 31, pending: 9, inProgress: 7, overdue: 4 },
  { city: 'Pune', completed: 24, pending: 6, inProgress: 5, overdue: 2 },
  { city: 'Kolkata', completed: 22, pending: 5, inProgress: 6, overdue: 3 },
]

export const smartAlerts = [
  {
    id: 'a1',
    type: 'overdue' as const,
    title: 'Overdue Service',
    detail: 'MRI Scanner — Apollo Hospital Mumbai',
    meta: 'Due: 3 days ago',
  },
  {
    id: 'a2',
    type: 'warranty' as const,
    title: 'Warranty Expiring',
    detail: 'X-Ray Machine — Fortis Delhi',
    meta: 'Expires in 7 days',
  },
  {
    id: 'a3',
    type: 'stock' as const,
    title: 'Low Stock Alert',
    detail: 'Ultrasound Probes',
    meta: 'Only 3 units left',
  },
]
