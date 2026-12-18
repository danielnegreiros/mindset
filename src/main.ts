import './styles/theme.css'
import './styles/base.css'
import './styles/components.css'
import quotesData from './content/quotes.json'
import exercisesData from './content/exercises.json'
import reflectionsData from './content/reflections.json'
import type { Exercise, Quote, ReflectionPrompt, Theme } from './types/content'
import { selectExercise, selectRandom } from './utils/selection'
import { getFavoriteExercises, getFavoriteQuotes, toggleFavorite } from './utils/storage'

const quotes = quotesData as Quote[]
const exercises = exercisesData as Exercise[]
const reflections = reflectionsData as ReflectionPrompt[]

const quoteText = document.querySelector<HTMLParagraphElement>('#quote-text')!
const quoteAuthor = document.querySelector<HTMLElement>('#quote-author')!
const quoteSource = document.querySelector<HTMLElement>('#quote-source')!
const quoteTheme = document.querySelector<HTMLElement>('#quote-theme')!
const quoteInterpretation = document.querySelector<HTMLParagraphElement>('#quote-interpretation')!
const quoteFavorite = document.querySelector<HTMLButtonElement>('#quote-favorite')!

const exercisePanel = document.querySelector<HTMLElement>('#exercise-panel')!
const exerciseTitle = document.querySelector<HTMLHeadingElement>('#exercise-title')!
const exerciseDescription = document.querySelector<HTMLParagraphElement>('#exercise-description')!
const exerciseDuration = document.querySelector<HTMLElement>('#exercise-duration')!
const exerciseTheme = document.querySelector<HTMLElement>('#exercise-theme')!
const exerciseInstructions = document.querySelector<HTMLOListElement>('#exercise-instructions')!
const reflectionPrompt = document.querySelector<HTMLParagraphElement>('#reflection-prompt')!
const exerciseFavorite = document.querySelector<HTMLButtonElement>('#exercise-favorite')!
const timer = document.querySelector<HTMLElement>('#timer')!
const timerDisplay = document.querySelector<HTMLTimeElement>('#timer-display')!
const timerToggle = document.querySelector<HTMLButtonElement>('#timer-toggle')!

let currentQuote = selectRandom(quotes)
let currentExercise: Exercise | null = null
let selectedThemes: Theme[] = []
let timerSeconds = 0
let timerInterval: number | undefined

function titleTheme(theme: Theme): string {
  return theme.replaceAll('-', ' ').replace(/(^|\s)\w/g, (letter) => letter.toUpperCase())
}

function updateSavedCount(): void {
  const count = getFavoriteQuotes().length + getFavoriteExercises().length
  const savedCount = document.querySelector<HTMLElement>('#saved-count')!
  savedCount.textContent = String(count)
  savedCount.setAttribute('aria-label', `${count} saved items`)
}

function updateQuoteFavorite(): void {
  const saved = getFavoriteQuotes().includes(currentQuote.id)
  quoteFavorite.setAttribute('aria-pressed', String(saved))
  quoteFavorite.setAttribute('aria-label', saved ? 'Remove this thought from favorites' : 'Save this thought')
}

function renderQuote(quote: Quote): void {
  currentQuote = quote
  quoteText.textContent = quote.text
  quoteAuthor.textContent = quote.author ? `— ${quote.author}` : '— A reflection from Still'
  quoteSource.textContent = quote.source ?? ''
  quoteTheme.textContent = titleTheme(quote.theme)
  quoteInterpretation.textContent = quote.interpretation ?? ''
  updateQuoteFavorite()
}

quoteFavorite.addEventListener('click', () => {
  toggleFavorite('quote', currentQuote.id)
  updateQuoteFavorite()
  updateSavedCount()
})

document.querySelector<HTMLButtonElement>('#another-thought')!.addEventListener('click', () => {
  renderQuote(selectRandom(quotes, currentQuote.id))
})

function stopTimer(): void {
  if (timerInterval !== undefined) window.clearInterval(timerInterval)
  timerInterval = undefined
  timerToggle.textContent = 'Start'
}

function formatTimer(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

function resetTimer(exercise: Exercise): void {
  stopTimer()
  timerSeconds = exercise.durationMinutes * 60
  timerDisplay.textContent = formatTimer(timerSeconds)
  timerDisplay.setAttribute('datetime', `PT${timerSeconds}S`)
}

function updateExerciseFavorite(): void {
  if (!currentExercise) return
  const saved = getFavoriteExercises().includes(currentExercise.id)
  exerciseFavorite.setAttribute('aria-pressed', String(saved))
  exerciseFavorite.setAttribute('aria-label', saved ? 'Remove this exercise from favorites' : 'Save this exercise')
}

function renderExercise(exercise: Exercise): void {
  currentExercise = exercise
  stopTimer()
  exercisePanel.hidden = false
  const exerciseInvitation = document.querySelector<HTMLElement>('#exercise-invitation')
  const intentions = document.querySelector<HTMLElement>('.intentions')
  if (exerciseInvitation) exerciseInvitation.hidden = true
  if (intentions) intentions.hidden = true
  exerciseTitle.textContent = exercise.title
  exerciseDescription.textContent = exercise.description
  exerciseDuration.textContent = `${exercise.durationMinutes} min${exercise.durationMinutes === 1 ? '' : 's'}`
  exerciseTheme.textContent = titleTheme(exercise.theme)
  exerciseInstructions.replaceChildren(...exercise.instructions.map((instruction) => {
    const item = document.createElement('li')
    item.textContent = instruction
    return item
  }))
  reflectionPrompt.textContent = exercise.reflectionPrompt ?? ''
  reflectionPrompt.hidden = !exercise.reflectionPrompt
  timer.hidden = !exercise.hasTimer
  if (exercise.hasTimer) resetTimer(exercise)
  updateExerciseFavorite()
}

function chooseExercise(): void {
  const exercise = selectExercise(exercises, selectedThemes, currentExercise?.id)
  renderExercise(exercise)
}

document.querySelector<HTMLButtonElement>('#give-moment')!.addEventListener('click', chooseExercise)
document.querySelector<HTMLButtonElement>('#another-exercise')!.addEventListener('click', chooseExercise)
document.querySelector<HTMLButtonElement>('#dismiss-exercise')!.addEventListener('click', () => {
  stopTimer()
  exercisePanel.hidden = true
  const exerciseInvitation = document.querySelector<HTMLElement>('#exercise-invitation')
  const intentions = document.querySelector<HTMLElement>('.intentions')
  if (exerciseInvitation) exerciseInvitation.hidden = false
  if (intentions) intentions.hidden = false
  document.querySelector<HTMLButtonElement>('#give-moment')!.focus()
})

exerciseFavorite.addEventListener('click', () => {
  if (!currentExercise) return
  toggleFavorite('exercise', currentExercise.id)
  updateExerciseFavorite()
  updateSavedCount()
})

timerToggle.addEventListener('click', () => {
  if (!currentExercise?.hasTimer) return
  if (timerInterval !== undefined) {
    stopTimer()
    return
  }
  timerToggle.textContent = 'Pause'
  timerInterval = window.setInterval(() => {
    timerSeconds -= 1
    timerDisplay.textContent = formatTimer(Math.max(timerSeconds, 0))
    timerDisplay.setAttribute('datetime', `PT${Math.max(timerSeconds, 0)}S`)
    if (timerSeconds <= 0) {
      stopTimer()
      timerToggle.textContent = 'Begin again'
    }
  }, 1000)
})

document.querySelector<HTMLButtonElement>('#timer-reset')!.addEventListener('click', () => {
  if (currentExercise) resetTimer(currentExercise)
})

const intentionButtons = document.querySelectorAll<HTMLButtonElement>('#intention-list button')
intentionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    intentionButtons.forEach((item) => item.classList.remove('active'))
    button.classList.add('active')
    selectedThemes = (button.dataset.themes?.split(',') ?? []) as Theme[]
    const relevantQuotes = quotes.filter((quote) => selectedThemes.includes(quote.theme))
    if (relevantQuotes.length) {
      const quote = relevantQuotes[Math.floor(Math.random() * relevantQuotes.length)]
      renderQuote(quote)
    }
    chooseExercise()
  })
})

const reflection = selectRandom(reflections)
document.querySelector<HTMLHeadingElement>('#reflection-title')!.textContent = reflection.text

const favoritesSection = document.querySelector<HTMLElement>('#favorites')!
const favoritesContent = document.querySelector<HTMLElement>('#favorites-content')!

function renderFavorites(): void {
  const quoteIds = getFavoriteQuotes()
  const exerciseIds = getFavoriteExercises()
  const savedQuotes = quotes.filter((quote) => quoteIds.includes(quote.id))
  const savedExercises = exercises.filter((exercise) => exerciseIds.includes(exercise.id))

  if (!savedQuotes.length && !savedExercises.length) {
    favoritesContent.innerHTML = '<p class="empty-state">Nothing saved yet. A favorite can begin with any thought or moment that feels useful.</p>'
    return
  }

  const quoteMarkup = savedQuotes.map((quote) => `
    <article class="saved-item">
      <p>“${quote.text}”</p>
      <span>${quote.author ? `— ${quote.author}` : 'A reflection from Still'}</span>
      <button type="button" data-remove-quote="${quote.id}">Remove</button>
    </article>
  `).join('')

  const exerciseMarkup = savedExercises.map((exercise) => `
    <article class="saved-item">
      <p>${exercise.title}</p>
      <span>${exercise.durationMinutes} min · ${titleTheme(exercise.theme)}</span>
      <button type="button" data-remove-exercise="${exercise.id}">Remove</button>
    </article>
  `).join('')

  favoritesContent.innerHTML = `${savedQuotes.length ? `<h3>Thoughts</h3>${quoteMarkup}` : ''}${savedExercises.length ? `<h3>Exercises</h3>${exerciseMarkup}` : ''}`

  favoritesContent.querySelectorAll<HTMLButtonElement>('[data-remove-quote]').forEach((button) => {
    button.addEventListener('click', () => {
      toggleFavorite('quote', button.dataset.removeQuote!)
      if (currentQuote.id === button.dataset.removeQuote) updateQuoteFavorite()
      updateSavedCount()
      renderFavorites()
    })
  })
  favoritesContent.querySelectorAll<HTMLButtonElement>('[data-remove-exercise]').forEach((button) => {
    button.addEventListener('click', () => {
      toggleFavorite('exercise', button.dataset.removeExercise!)
      updateExerciseFavorite()
      updateSavedCount()
      renderFavorites()
    })
  })
}

const carouselTrack = document.querySelector<HTMLElement>('#carousel-track')!
const carouselDots = document.querySelectorAll<HTMLButtonElement>('.carousel-dot')
let carouselIndex = 0
let carouselInterval: number | undefined

function showSlide(index: number): void {
  carouselIndex = (index + 3) % 3
  carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`
  carouselDots.forEach((dot, dotIndex) => {
    const active = dotIndex === carouselIndex
    dot.classList.toggle('active', active)
    dot.setAttribute('aria-current', active ? 'true' : 'false')
  })
}

function restartCarouselTimer(): void {
  if (carouselInterval !== undefined) window.clearInterval(carouselInterval)
  carouselInterval = window.setInterval(() => showSlide(carouselIndex + 1), 10 * 60 * 1000)
}

document.querySelector<HTMLButtonElement>('#carousel-prev')!.addEventListener('click', () => {
  showSlide(carouselIndex - 1)
  restartCarouselTimer()
})

document.querySelector<HTMLButtonElement>('#carousel-next')!.addEventListener('click', () => {
  showSlide(carouselIndex + 1)
  restartCarouselTimer()
})

carouselDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.slide ?? 0))
    restartCarouselTimer()
  })
})

document.querySelector<HTMLButtonElement>('#favorites-nav')!.addEventListener('click', () => {
  renderFavorites()
  favoritesSection.hidden = false
})

document.querySelector<HTMLButtonElement>('#close-favorites')!.addEventListener('click', () => {
  favoritesSection.hidden = true
  document.querySelector<HTMLButtonElement>('#favorites-nav')!.focus()
})

renderQuote(selectRandom(quotes))
updateSavedCount()
showSlide(0)
restartCarouselTimer()
