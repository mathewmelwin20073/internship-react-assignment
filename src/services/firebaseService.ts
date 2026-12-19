import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import {
  get,
  getDatabase,
  ref,
  remove,
  set,
} from 'firebase/database'
import { getFirestore } from 'firebase/firestore'
import type { Movie } from '../types/omdb'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim(),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim(),
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL?.trim(),
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim(),
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim(),
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim(),
}

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key)

if (missingConfig.length > 0) {
  throw new Error(`Missing Firebase configuration: ${missingConfig.join(', ')}`)
}

const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)

const realtimeDatabase = getDatabase(firebaseApp, firebaseConfig.databaseURL)

const favouriteWriteTimeoutMs = 15000

function createOperationError(operation: string, error: unknown): Error {
  const detail = error instanceof Error ? error.message : String(error)
  return new Error(`Failed to ${operation}: ${detail}`)
}

async function waitForFavouriteWrite<T>(write: Promise<T>): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  try {
    return await Promise.race([
      write,
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error('Timed out waiting for Firebase Realtime Database. Check your connection and database rules.')),
          favouriteWriteTimeoutMs,
        )
      }),
    ])
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId)
    }
  }
}

function requireUserId(userId: string): string {
  const normalizedUserId = userId.trim()
  if (!normalizedUserId) {
    throw new Error('User ID is required to access favourites.')
  }
  return normalizedUserId
}

function getUserFavouritesPath(userId: string): string {
  return `users/${requireUserId(userId)}/favourites`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function toMovie(id: string, data: unknown): Movie {
  if (!isRecord(data)) {
    throw new Error(`Favourite movie "${id}" has invalid data.`)
  }

  if (
    typeof data.Title !== 'string' ||
    typeof data.Year !== 'string' ||
    typeof data.imdbID !== 'string' ||
    data.imdbID !== id ||
    typeof data.Type !== 'string' ||
    typeof data.Poster !== 'string'
  ) {
    throw new Error(`Favourite movie "${id}" has invalid data.`)
  }

  return {
    Title: data.Title,
    Year: data.Year,
    imdbID: data.imdbID,
    Type: data.Type,
    Poster: data.Poster,
  }
}

export async function addFavourite(userId: string, movie: Movie): Promise<void> {
  try {
    const userFavouritesPath = getUserFavouritesPath(userId)
    const imdbID = movie.imdbID.trim()
    if (!imdbID) {
      throw new Error('Movie must have an IMDb ID.')
    }

    await waitForFavouriteWrite(set(ref(realtimeDatabase, `${userFavouritesPath}/${imdbID}`), movie))
  } catch (error) {
    throw createOperationError('add favourite movie', error)
  }
}

export async function removeFavourite(userId: string, imdbID: string): Promise<void> {
  try {
    const userFavouritesPath = getUserFavouritesPath(userId)
    const movieID = imdbID.trim()
    if (!movieID) {
      throw new Error('IMDb ID is required.')
    }

    await remove(ref(realtimeDatabase, `${userFavouritesPath}/${movieID}`))
  } catch (error) {
    throw createOperationError('remove favourite movie', error)
  }
}

export async function getFavourites(userId: string): Promise<Movie[]> {
  try {
    const snapshot = await get(ref(realtimeDatabase, getUserFavouritesPath(userId)))
    const favourites = snapshot.val()

    if (!isRecord(favourites)) {
      return []
    }

    return Object.entries(favourites).map(([imdbID, movie]) => toMovie(imdbID, movie))
  } catch (error) {
    throw createOperationError('load favourite movies', error)
  }
}
