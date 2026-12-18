import type { Exercise, Quote, ReflectionPrompt, Theme } from '../types/content'

export function dayIndex(length: number, date = new Date()): number {
  if (length === 0) return 0
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate()
  return seed % length
}

export function nextIndex(currentId: string, items: { id: string }[]): number {
  if (items.length <= 1) return 0
  const current = items.findIndex((item) => item.id === currentId)
  let next = (current + 1) % items.length
  if (next === current) next = (next + 1) % items.length
  return next
}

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
  const pool = relevant.length > 1 && previousId
    ? relevant.filter((exercise) => exercise.id !== previousId)
    : relevant
  const source = pool.length ? pool : relevant.length ? relevant : exercises
  return source[Math.floor(Math.random() * source.length)]
}

export function selectReflection(reflections: ReflectionPrompt[], date = new Date()): ReflectionPrompt {
  return reflections[dayIndex(reflections.length, date)]
}

export function selectQuote(quotes: Quote[], date = new Date()): Quote {
  return quotes[dayIndex(quotes.length, date)]
}
