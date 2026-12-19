import MovieCard from '../../components/MovieCard/MovieCard'
import type { Movie } from '../../types/omdb'
import './HomeView.css'

type HomeViewProps = {
  movies: Movie[]
  loading: boolean
  error: string | null
  notice: string | null
  savingFavouriteId: string | null
  onFavourite: (movie: Movie) => void
}

function HomeView({
  movies,
  loading,
  error,
  notice,
  savingFavouriteId,
  onFavourite,
}: HomeViewProps) {
  return (
    <main style={{ padding: '1.5rem' }}>
      {loading && <p>Searching...</p>}
      {error && <p role="alert">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      {!loading && !error && movies.length === 0 && <p>Search for a movie to get started.</p>}
      <section className="movie-grid" aria-label="Movie results">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onFavourite={onFavourite}
            savingFavourite={savingFavouriteId === movie.imdbID}
          />
        ))}
      </section>
    </main>
  )
}

export default HomeView
