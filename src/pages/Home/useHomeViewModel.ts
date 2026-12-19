import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../../context/useAuthContext'
import type { Movie } from '../../types/omdb'
import { saveFavourite } from '../Favourites/FavouritesModel'
import { getMovies, initialMovies } from './HomeModel'

export function useHomeViewModel() {
  const navigate = useNavigate()
  const { user } = useAuthContext()
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [savingFavouriteId, setSavingFavouriteId] = useState<string | null>(null)
  const initialLoadStarted = useRef(false)

  async function loadRandomMovies() {
    setLoading(true)
    setError(null)

    try {
      setMovies(await initialMovies())
    } catch (caughtError) {
      setMovies([])
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to load movies')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialLoadStarted.current) {
      return
    }
    initialLoadStarted.current = true
    void loadRandomMovies()
  }, [])

  async function handleSearch() {
    setLoading(true)
    setError(null)
    setNotice(null)

    try {
      const results = await getMovies(query)
      setMovies(results)
    } catch (caughtError) {
      setMovies([])
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to search movies')
    } finally {
      setLoading(false)
    }
  }

  function handleHome() {
    setQuery('')
    void loadRandomMovies()
  }

  async function handleFavourite(movie: Movie) {
    if (!user) {
      navigate('/auth')
      return
    }

    setSavingFavouriteId(movie.imdbID)
    setError(null)
    setNotice(null)

    try {
      await saveFavourite(user.uid, movie)
      setNotice(`${movie.Title} added to favourites.`)
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to add favourite')
    } finally {
      setSavingFavouriteId(null)
    }
  }

  return {
    query,
    setQuery,
    movies,
    loading,
    error,
    notice,
    savingFavouriteId,
    handleSearch,
    handleHome,
    handleFavourite,
  }
}
