import { searchMovies } from '../../services/omdbMovieService'
import type { Movie } from '../../types/omdb'

const searchSeeds = [
  'Batman',
  'Avengers',
  'Harry Potter',
  'Star Wars',
  'Spider-Man',
  'Marvel',
  'Disney',
  'Matrix',
  'Lord of the Rings',
  'Fast',
  'Mission Impossible',
  'Pixar',
  'Horror',
  'Comedy',
  'Action',
]

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const currentItem = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = currentItem
  }

  return shuffled
}

export async function initialMovies(): Promise<Movie[]> {
  const randomizedSeeds = shuffle(searchSeeds)
  const moviesById = new Map<string, Movie>()

  for (let index = 0; index < randomizedSeeds.length && moviesById.size < 20; index += 5) {
    const seedBatch = randomizedSeeds.slice(index, index + 5)
    const movieLists = await Promise.all(seedBatch.map((seed) => searchMovies(seed)))

    for (const movie of movieLists.flat()) {
      if (!moviesById.has(movie.imdbID)) {
        moviesById.set(movie.imdbID, movie)
      }
    }
  }

  const uniqueMovies = shuffle([...moviesById.values()])

  if (uniqueMovies.length < 20) {
    throw new Error(`Could not load 20 unique movies. Only found ${uniqueMovies.length}.`)
  }

  return uniqueMovies.slice(0, 20)
}

export async function getMovies(query: string): Promise<Movie[]> {
  const cleanedQuery = query.trim()

  if (cleanedQuery.length < 2) {
    throw new Error('Search query must contain at least two characters')
  }

  return searchMovies(cleanedQuery)
}
