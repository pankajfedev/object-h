import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { DEMO_ACCOUNTS } from '../data/demoAccounts'
import type { UserRole } from '../types/auth'

export type { UserRole }

interface AuthState {
  isAuthenticated: boolean
  role: UserRole | null
  displayName: string
}

interface AuthContextValue extends AuthState {
  login: (
    email: string,
    password: string,
    selectedRole: UserRole,
  ) => { ok: true } | { ok: false; error: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'medequip-auth'

function loadStored(): AuthState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { isAuthenticated: false, role: null, displayName: '' }
    }
    const parsed = JSON.parse(raw) as AuthState
    return {
      isAuthenticated: Boolean(parsed.isAuthenticated),
      role: parsed.role ?? null,
      displayName: parsed.displayName ?? 'Administrator',
    }
  } catch {
    return { isAuthenticated: false, role: null, displayName: '' }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(loadStored)

  const login = useCallback(
    (email: string, password: string, selectedRole: UserRole) => {
      const e = email.trim().toLowerCase()
      const acc = DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === e)
      if (!acc) {
        return { ok: false as const, error: 'Unknown email. Use a demo account from the credentials box.' }
      }
      if (acc.password !== password) {
        return { ok: false as const, error: 'Incorrect password.' }
      }
      if (acc.role !== selectedRole) {
        return {
          ok: false as const,
          error: `This account is for "${acc.role}". Select that role card and try again.`,
        }
      }
      const next = {
        isAuthenticated: true,
        role: acc.role,
        displayName: acc.displayName,
      }
      setState(next)
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return { ok: true as const }
    },
    [],
  )

  const logout = useCallback(() => {
    const next = { isAuthenticated: false, role: null, displayName: '' }
    setState(next)
    sessionStorage.removeItem(STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      login,
      logout,
    }),
    [state, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
