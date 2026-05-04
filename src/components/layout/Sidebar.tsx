import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Users,
  Wrench,
  ShoppingCart,
  Layers,
  Bell,
  BarChart3,
} from 'lucide-react'
import clsx from 'clsx'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Product Management', icon: Package },
  { to: '/customers', label: 'Customer Management', icon: Users },
  { to: '/services', label: 'Service Management', icon: Wrench },
  { to: '/sales', label: 'Sales & Purchase', icon: ShoppingCart },
  { to: '/inventory', label: 'Inventory', icon: Layers },
  { to: '/alerts', label: 'Smart Alerts', icon: Bell },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
] as const

export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200/80 bg-white">
      <nav className="flex flex-1 flex-col gap-1 p-3 pt-6">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition',
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                  : 'text-slate-700 hover:bg-slate-100',
              )
            }
          >
            <Icon className="size-[18px] shrink-0 opacity-90" strokeWidth={1.75} />
            <span className="leading-snug">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          System Online
        </div>
      </div>
    </aside>
  )
}
