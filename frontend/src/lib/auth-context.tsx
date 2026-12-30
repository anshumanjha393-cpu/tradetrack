import { createContext, useContext, useState, ReactNode, useCallback } from 'react'
import { getToken, removeToken, setToken } from './api'
import { DEMO_USER } from './demo-data'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  login: (token: string, user: User) => void
  logout: () => void
  isAuthenticated: boolean
  isDemo: boolean
  enterDemo: () => void
  exitDemo: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

const DEMO_STORAGE_KEY = 'tradetrack_demo_mode'

/**
 * Provides authentication state (user, token) and interactive demo mode state
 * to the component tree. Persists token and user to localStorage for session recovery.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(getToken())
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user')
    return stored ? JSON.parse(stored) : null
  })
  const [isDemo, setIsDemo] = useState<boolean>(
    () => !getToken() && sessionStorage.getItem(DEMO_STORAGE_KEY) === 'true',
  )

  const login = useCallback((token: string, user: User) => {
    sessionStorage.removeItem(DEMO_STORAGE_KEY)
    setIsDemo(false)
    setToken(token)
    localStorage.setItem('user', JSON.stringify(user))
    setTokenState(token)
    setUser(user)
  }, [])

  const logout = useCallback(() => {
    removeToken()
    localStorage.removeItem('user')
    sessionStorage.removeItem(DEMO_STORAGE_KEY)
    setIsDemo(false)
    setTokenState(null)
    setUser(null)
  }, [])

  const enterDemo = useCallback(() => {
    sessionStorage.setItem(DEMO_STORAGE_KEY, 'true')
    setIsDemo(true)
  }, [])

  const exitDemo = useCallback(() => {
    sessionStorage.removeItem(DEMO_STORAGE_KEY)
    setIsDemo(false)
  }, [])

  return (
    <AuthContext.Provider value={{
      user: isDemo && !token ? DEMO_USER : user,
      token,
      login,
      logout,
      isAuthenticated: !!token,
      isDemo: isDemo && !token,
      enterDemo,
      exitDemo,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

/** Hook to access auth context. Throws if used outside `<AuthProvider>`. */
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
