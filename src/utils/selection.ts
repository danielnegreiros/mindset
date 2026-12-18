import type { Exercise, Theme } from '../types/content'

export function selectRandom<T extends { id: string }>(items: T[], previousId?: string): T {
  if (!items.length) throw new Error('Cannot select from an empty list')
  const source = items.length > 1 && previousId
    ? items.filter((item) => item.id !== previousId)
    : items
  return source[Math.floor(Math.random() * source.length)]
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
