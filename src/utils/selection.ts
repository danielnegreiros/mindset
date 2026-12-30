import type { Exercise, Theme } from '../types/content'

export function selectRandom<T extends { id: string }>(items: T[], previousId?: string): T {
  if (!items.length) throw new Error('Cannot select from an empty list')
  const source = items.length > 1 && previousId
    ? items.filter((item) => item.id !== previousId)
    : items
  return source[Math.floor(Math.random() * source.length)]
}

/**
 * Shuffle bag: every item is picked once, in random order, before any repeats.
 * `seen` holds the ids shown in this round, most recent last.
 */
export function selectFromBag<T extends { id: string }>(
  items: T[],
  seen: string[],
): { item: T; seen: string[] } {
  const ids = new Set(items.map((item) => item.id))
  let round = seen.filter((id) => ids.has(id))
  let pool = items.filter((item) => !round.includes(item.id))
  if (!pool.length) {
    const last = round[round.length - 1]
    pool = items.length > 1 ? items.filter((item) => item.id !== last) : items
    round = []
  }
  const item = selectRandom(pool)
  return { item, seen: [...round, item.id] }
}

export function selectExercise(
  exercises: Exercise[],
  themes: Theme[] = [],
  previousId?: string,
): Exercise {
  const relevant = themes.length
    ? exercises.filter((exercise) => themes.includes(exercise.theme))
    : exercises
  const source = relevant.length ? relevant : exercises
  const pool = source.length > 1 && previousId
    ? source.filter((exercise) => exercise.id !== previousId)
    : source
  return pool[Math.floor(Math.random() * pool.length)]
}
