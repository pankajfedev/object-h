import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Lock,
  Shield,
  Truck,
  UserRound,
  Wrench,
  User,
} from 'lucide-react'
import clsx from 'clsx'
import { useAuth, type UserRole } from '../context/AuthContext'

const roles: { id: UserRole; label: string; icon: typeof Shield; color: string }[] = [
  { id: 'admin', label: 'Admin', icon: Shield, color: 'text-blue-600 bg-blue-50' },
  { id: 'distributor', label: 'Distributor', icon: Truck, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'customer', label: 'Customer', icon: UserRound, color: 'text-violet-600 bg-violet-50' },
  { id: 'engineer', label: 'Engineer', icon: Wrench, color: 'text-amber-600 bg-amber-50' },
]

export function LoginPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { login, isAuthenticated } = useAuth()
  const [role, setRole] = useState<UserRole>('admin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const showLogoutToast = params.get('logout') === '1'

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, navigate])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = login(email, password, role)
    if (!res.ok) {
      setError(res.error)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome Back</h1>
          <p className="mt-2 text-slate-500">Please sign in to your account</p>

          <p className="mt-8 text-sm font-semibold text-slate-700">Login as</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {roles.map((r) => {
              const Icon = r.icon
              const selected = role === r.id
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={clsx(
                    'flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center transition',
                    selected
                      ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300',
                  )}
                >
                  <span
                    className={clsx(
                      'flex size-11 items-center justify-center rounded-xl',
                      r.color,
                    )}
                  >
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-semibold text-slate-900">{r.label}</span>
                </button>
              )
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {error ? (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {error}
              </div>
            ) : null}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Email or Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4"
                  placeholder="Enter your email or username"
                  autoComplete="username"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-10 text-sm outline-none ring-blue-500/20 focus:border-blue-500 focus:ring-4"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                <input type="checkbox" className="size-4 rounded border-slate-300 text-blue-600" />
                Remember me
              </label>
              <button type="button" className="font-semibold text-blue-600 hover:text-blue-700">
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <button type="button" className="font-semibold text-blue-600 hover:text-blue-700">
              Register here
            </button>
          </p>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">Demo credentials</p>
            <ul className="mt-2 space-y-1.5">
              <li>
                <span className="font-medium text-slate-700">Admin:</span> admin@medequip.com /{' '}
                <code className="rounded bg-white px-1 py-0.5">admin123</code>
              </li>
              <li>
                <span className="font-medium text-slate-700">Distributor:</span> dist.mumbai@medequip.com /{' '}
                <code className="rounded bg-white px-1 py-0.5">dist123</code>
              </li>
              <li>
                <span className="font-medium text-slate-700">Customer:</span> hospital@client.com /{' '}
                <code className="rounded bg-white px-1 py-0.5">cust123</code>
              </li>
              <li>
                <span className="font-medium text-slate-700">Engineer:</span> field.tech@medequip.com /{' '}
                <code className="rounded bg-white px-1 py-0.5">eng123</code>
              </li>
            </ul>
            <p className="mt-2 text-[11px] text-slate-500">
              Pick the role card that matches the account. Data is stored in this browser only (demo).
            </p>
          </div>
        </div>
      </div>

      <div className="relative hidden min-h-[320px] overflow-hidden bg-slate-900 lg:block">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,58,138,0.75) 45%, rgba(14,116,144,0.55) 100%), url(https://images.unsplash.com/photo-1516549655169-df83a0774516?auto=format&fit=crop&w=1600&q=80)',
          }}
        />
        {showLogoutToast && (
          <div className="absolute right-6 top-6 flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
            <span aria-hidden>✓</span> You have been logged out successfully.
          </div>
        )}
        <div className="relative flex h-full flex-col justify-end p-10 text-white">
          <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight">
            Comprehensive Medical Equipment Management
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85">
            Track inventory, orchestrate field service, and stay audit-ready across hospitals and
            imaging centers — from procurement to end-of-life.
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {[
              'Real-time inventory tracking',
              'Automated service scheduling',
              'Multi-location support',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-white/20 text-xs">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
