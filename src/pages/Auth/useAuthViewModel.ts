import { useState } from 'react'
import { login, register, type AuthMode } from './AuthModel'

export type AuthViewModel = {
  email: string
  setEmail: (email: string) => void
  password: string
  setPassword: (password: string) => void
  mode: AuthMode
  setMode: (mode: AuthMode) => void
  loading: boolean
  error: string | null
  handleSubmit: () => Promise<void>
  toggleMode: () => void
}

export function useAuthViewModel(): AuthViewModel {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<AuthMode>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setLoading(true)
    setError(null)

    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, password)
      }

      setPassword('')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function toggleMode() {
    setMode((currentMode) => currentMode === 'login' ? 'register' : 'login')
    setError(null)
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    setMode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  }
}
