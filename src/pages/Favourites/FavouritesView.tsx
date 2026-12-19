import MovieCard from '../../components/MovieCard/MovieCard'
import { useFavouritesViewModel } from './useFavouritesViewModel'

function FavouritesView() {
  const { favourites, loading, error, removeMovie } = useFavouritesViewModel()

  return (
    <main style={{ padding: '1.5rem' }}>
      <h1>Favourites</h1>
      {loading && <p>Loading favourites...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && favourites.length === 0 && (
        <p>You haven’t added any favourite movies yet.</p>
      )}
      <section className="movie-grid" aria-label="Favourite movies">
        {favourites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onRemove={removeMovie} />
        ))}
      </section>
    </main>
  )
}

export default FavouritesView
