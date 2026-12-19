import { useEffect, useMemo, useState } from 'react'
import type { User } from 'firebase/auth'
import { logoutUser, subscribeToAuthChanges } from '../services/authService'
import type { AuthProviderProps } from '../types/auth'
import { AuthContext } from './authContextValue'

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((currentUser) => {
      setUser(currentUser)
      setAuthLoading(false)
    })

    return unsubscribe
  }, [])

  const value = useMemo(
    () => ({ user, authLoading, logout: logoutUser }),
    [user, authLoading],
  )

  if (authLoading) {
    return <div role="status">Checking authentication...</div>
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
