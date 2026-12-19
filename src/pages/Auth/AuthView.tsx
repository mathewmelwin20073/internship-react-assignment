import type { FormEvent } from 'react'
import { useAuthViewModel } from './useAuthViewModel'
import './AuthView.css'

function AuthView() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel()

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void handleSubmit()
  }

  const isLogin = mode === 'login'

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-brand" aria-hidden="true">CINEMA</div>
        <p className="auth-eyebrow">{isLogin ? 'Welcome back' : 'Join the community'}</p>
        <h1 id="auth-title">{isLogin ? 'Sign in to your account' : 'Create your account'}</h1>
        <p className="auth-description">
          {isLogin
            ? 'Sign in to keep track of the movies you love.'
            : 'Create an account to save your favourite movies.'}
        </p>

        <form className="auth-form" onSubmit={onSubmit}>
          <label htmlFor="auth-email">Email address</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            placeholder="At least 6 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />

          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch-prompt">
          {isLogin ? 'New to Cinema?' : 'Already have an account?'}
          <button className="auth-switch" type="button" onClick={toggleMode} disabled={loading}>
            {isLogin ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </section>
    </main>
  )
}

export default AuthView
