import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type UserRole = 'admin' | 'distributor' | 'customer' | 'engineer'

interface AuthState {
  isAuthenticated: boolean
  role: UserRole | null
  displayName: string
}

interface AuthContextValue extends AuthState {
  login: (role: UserRole, displayName?: string) => void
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

  const login = useCallback((role: UserRole, displayName = 'Dr. Sarah Johnson') => {
    const next = { isAuthenticated: true, role, displayName }
    setState(next)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }, [])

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
