import { createContext, useContext, useEffect, useMemo, useState } from 'react'

interface AuthState {
  accessToken: string | null
  userEmail: string | null
}

interface AuthContextValue extends AuthState {
  login: (accessToken: string, userEmail: string) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const AUTH_STORAGE_KEY = 'react-e-auth'

const parseStoredAuth = (): AuthState => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return { accessToken: null, userEmail: null }
    return JSON.parse(raw) as AuthState
  } catch {
    return { accessToken: null, userEmail: null }
  }
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>({ accessToken: null, userEmail: null })

  useEffect(() => {
    setAuth(parseStoredAuth())
  }, [])

  const login = (accessToken: string, userEmail: string) => {
    const nextAuth = { accessToken, userEmail }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextAuth))
    setAuth(nextAuth)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setAuth({ accessToken: null, userEmail: null })
  }

  const value = useMemo(
    () => ({
      ...auth,
      login,
      logout,
      isAuthenticated: Boolean(auth.accessToken),
    }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
