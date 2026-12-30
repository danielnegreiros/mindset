const FAVORITE_QUOTES = 'still.favoriteQuotes'
const FAVORITE_EXERCISES = 'still.favoriteExercises'
const SEEN_QUOTES = 'still.seenQuotes'

// Keeps the rotation working for this visit when storage is unavailable.
let seenFallback: string[] = []

function readIds(key: string): string[] {
  try {
    const value = localStorage.getItem(key)
    const parsed: unknown = value ? JSON.parse(value) : []
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function writeIds(key: string, ids: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(ids))
  } catch {
    // The app remains fully usable when storage is unavailable.
  }
}

export function getSeenQuotes(): string[] {
  const stored = readIds(SEEN_QUOTES)
  return stored.length ? stored : seenFallback
}

export function setSeenQuotes(ids: string[]): void {
  seenFallback = ids
  writeIds(SEEN_QUOTES, ids)
}

export function getFavoriteQuotes(): string[] {
  return readIds(FAVORITE_QUOTES)
}

export function getFavoriteExercises(): string[] {
  return readIds(FAVORITE_EXERCISES)
}

export function toggleFavorite(key: 'quote' | 'exercise', id: string): boolean {
  const storageKey = key === 'quote' ? FAVORITE_QUOTES : FAVORITE_EXERCISES
  const ids = readIds(storageKey)
  const exists = ids.includes(id)
  writeIds(storageKey, exists ? ids.filter((savedId) => savedId !== id) : [...ids, id])
  return !exists
}
