import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import { useAuthContext } from './context/useAuthContext'
import AuthView from './pages/Auth/AuthView'
import FavouritesView from './pages/Favourites/FavouritesView'
import HomeView from './pages/Home/HomeView'
import { useHomeViewModel } from './pages/Home/useHomeViewModel'

function AppRoutes() {
  const home = useHomeViewModel()
  const { user, authLoading } = useAuthContext()

  return (
    <>
      <Header
        query={home.query}
        setQuery={home.setQuery}
        onSearch={home.handleSearch}
        onHome={home.handleHome}
        loading={home.loading}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomeView
              movies={home.movies}
              loading={home.loading}
              error={home.error}
              notice={home.notice}
              savingFavouriteId={home.savingFavouriteId}
              onFavourite={home.handleFavourite}
            />
          }
        />
        <Route
          path="/auth"
          element={
            authLoading ? (
              <p role="status">Checking authentication...</p>
            ) : user ? (
              <Navigate to="/" replace />
            ) : (
              <AuthView />
            )
          }
        />
        <Route
          path="/favourites"
          element={
            authLoading ? (
              <p role="status">Checking authentication...</p>
            ) : user ? (
              <FavouritesView />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
