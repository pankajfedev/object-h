import type { UserRole } from '../types/auth'

export interface DemoAccount {
  email: string
  password: string
  role: UserRole
  displayName: string
}

/** Demo-only accounts — validated on login (no server). */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: 'admin@medequip.com',
    password: 'admin123',
    role: 'admin',
    displayName: 'Dr. Sarah Johnson',
  },
  {
    email: 'dist.mumbai@medequip.com',
    password: 'dist123',
    role: 'distributor',
    displayName: 'Mumbai Distributor',
  },
  {
    email: 'hospital@client.com',
    password: 'cust123',
    role: 'customer',
    displayName: 'Medanta Hospital',
  },
  {
    email: 'field.tech@medequip.com',
    password: 'eng123',
    role: 'engineer',
    displayName: 'Field Engineer',
  },
]
