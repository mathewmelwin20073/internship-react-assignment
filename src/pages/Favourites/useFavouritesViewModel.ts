import { useCallback, useEffect, useState } from 'react'
import { useAuthContext } from '../../context/useAuthContext'
import type { Movie } from '../../types/omdb'
import { deleteFavourite, loadFavourites } from './FavouritesModel'

export function useFavouritesViewModel() {
  const { user } = useAuthContext()
  const [favourites, setFavourites] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMovies = useCallback(async () => {
    if (!user) {
      setFavourites([])
      setLoading(false)
      return
    }

    try {
      setFavourites(await loadFavourites(user.uid))
      setError(null)
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to load favourites')
    } finally {
      setLoading(false)
    }
  }, [user])

  const loadMovies = useCallback(async () => {
    setLoading(true)
    setError(null)
    await fetchMovies()
  }, [fetchMovies])

  const removeMovie = useCallback(async (imdbID: string) => {
    if (!user) {
      setError('Sign in to manage favourite movies.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      await deleteFavourite(user.uid, imdbID)
      setFavourites((currentFavourites) =>
        currentFavourites.filter((movie) => movie.imdbID !== imdbID),
      )
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to remove favourite')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    void fetchMovies()
  }, [fetchMovies])

  return { favourites, loading, error, loadMovies, removeMovie }
}
