import { Bell, LogOut, Search, Stethoscope } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export function TopHeader() {
  const { displayName, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-4 border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
          <Stethoscope className="size-5" strokeWidth={2} />
        </div>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-bold tracking-tight text-slate-900">
            MedEquip ERP
          </p>
          <p className="text-xs text-slate-500">Medical equipment suite</p>
        </div>
      </div>

      <div className="mx-auto hidden max-w-2xl flex-1 md:block">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search by Serial No, Customer, Order No…"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none ring-blue-500/20 transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4"
          />
        </label>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell className="size-5" />
          <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>
        <div className="hidden h-9 w-px bg-slate-200 sm:block" />
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white shadow-inner">
            {displayName
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-semibold text-slate-900">{displayName}</p>
            <p className="truncate text-xs text-slate-500">Administrator · Mumbai, Maharashtra</p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/login?logout=1')
            }}
            className="ml-1 rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            title="Log out"
            aria-label="Log out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
