import type { Movie, OmdbSearchResponse } from '../types/omdb'

export async function searchMovies(query: string): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY?.trim()
  const apiUrl = import.meta.env.VITE_API_URL?.trim() || 'https://www.omdbapi.com/'

  if (!apiKey) {
    throw new Error('VITE_OMDB_API_KEY is missing. Add it to your .env file.')
  }

  const url = new URL(apiUrl)
  url.searchParams.set('apikey', apiKey)
  url.searchParams.set('s', query)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`OMDb request failed with status ${response.status}`)
  }

  const data: OmdbSearchResponse = await response.json()

  if (data.Response === 'False') {
    throw new Error(data.Error ?? 'OMDb search returned no results')
  }

  return data.Search as Movie[]
}
