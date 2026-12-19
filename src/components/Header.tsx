import { useState, type FormEvent } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuthContext } from '../context/useAuthContext'
import './Header.css'

type HeaderProps = {
  query: string
  setQuery: (query: string) => void
  onSearch: () => void
  onHome: () => void
  loading: boolean
}

function Header({ query, setQuery, onSearch, onHome, loading }: HeaderProps) {
  const { user, logout } = useAuthContext()
  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch()
  }

  async function handleLogout() {
    setLoggingOut(true)
    setLogoutError(null)

    try {
      await logout()
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Unable to log out. Please try again.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="header">
      <nav className="header-nav">
        <NavLink to="/" end onClick={onHome}>
          Home
        </NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
        {user ? (
          <button
            type="button"
            className="header-logout"
            onClick={() => void handleLogout()}
            disabled={loggingOut}
          >
            {loggingOut ? 'Logging out...' : 'Log out'}
          </button>
        ) : (
          <NavLink to="/auth">Log in</NavLink>
        )}
      </nav>
      {logoutError && <p className="header-logout-error" role="alert">{logoutError}</p>}
      <form className="header-search" onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Search movies"
          aria-label="Search movies"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </header>
  )
}

export default Header
