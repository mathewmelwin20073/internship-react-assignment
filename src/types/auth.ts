import type { User } from 'firebase/auth'
import type { PropsWithChildren } from 'react'

export type AuthProviderProps = PropsWithChildren

export type AuthContextValue = {
  user: User | null
  authLoading: boolean
  logout: () => Promise<void>
}
