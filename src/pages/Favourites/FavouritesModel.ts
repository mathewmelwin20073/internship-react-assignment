import {
  addFavourite,
  getFavourites,
  removeFavourite,
} from '../../services/firebaseService'
import type { Movie } from '../../types/omdb'

export function loadFavourites(userId: string): Promise<Movie[]> {
  return getFavourites(userId)
}

export function saveFavourite(userId: string, movie: Movie): Promise<void> {
  return addFavourite(userId, movie)
}

export function deleteFavourite(userId: string, imdbID: string): Promise<void> {
  return removeFavourite(userId, imdbID)
}
