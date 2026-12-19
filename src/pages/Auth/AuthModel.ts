import type { User } from 'firebase/auth'
import { loginUser, logoutUser, registerUser } from '../../services/authService'

export type AuthCredentials = {
  email: string
  password: string
}

export type AuthMode = 'login' | 'register'

function normalizeCredentials(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase()

  if (!normalizedEmail || !password.trim()) {
    throw new Error('Email and password are required.')
  }

  if (password.length < 6) {
    throw new Error('Password must contain at least six characters.')
  }

  return { email: normalizedEmail, password }
}

export async function register(email: string, password: string): Promise<User> {
  const credentials = normalizeCredentials(email, password)
  return registerUser(credentials.email, credentials.password)
}

export async function login(email: string, password: string): Promise<User> {
  const credentials = normalizeCredentials(email, password)
  return loginUser(credentials.email, credentials.password)
}

export function logout(): Promise<void> {
  return logoutUser()
}
