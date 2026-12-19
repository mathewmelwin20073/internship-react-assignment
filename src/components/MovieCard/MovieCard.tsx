import { useState } from 'react'
import type { Movie } from '../../types/omdb'
import './MovieCard.css'

type MovieCardProps = {
  movie: Movie
  onFavourite?: (movie: Movie) => void
  savingFavourite?: boolean
  onRemove?: (imdbID: string) => void
}

function MovieCard({ movie, onFavourite, savingFavourite = false, onRemove }: MovieCardProps) {
  const [posterUnavailable, setPosterUnavailable] = useState(false)

  return (
    <article className="movie-card">
      <div className="movie-card-poster">
        {movie.Poster && movie.Poster !== 'N/A' && !posterUnavailable ? (
          <img
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
            onError={() => setPosterUnavailable(true)}
          />
        ) : (
          <p>Poster unavailable</p>
        )}
      </div>
      <div className="movie-card-content">
        <h2>{movie.Title}</h2>
        <p className="movie-card-meta">{movie.Year} <span aria-hidden="true">·</span> {movie.Type}</p>
        <button
          type="button"
          className="movie-card-favourite"
          onClick={() => {
            if (onRemove) {
              onRemove(movie.imdbID)
            } else {
              onFavourite?.(movie)
            }
          }}
          disabled={savingFavourite}
        >
          {onRemove ? 'Remove from favourites' : savingFavourite ? 'Saving...' : 'Favourite'}
        </button>
      </div>
    </article>
  )
}

export default MovieCard
