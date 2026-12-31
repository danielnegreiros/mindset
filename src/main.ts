import './styles/theme.css'
import './styles/base.css'
import './styles/components.css'
import quotesData from './content/quotes.json'
import quoteReflectionsData from './content/quoteReflections.json'
import exercisesData from './content/exercises.json'
import moreExercisesData from './content/moreExercises.json'
import quoteExercisesData from './content/quoteExercises.json'
import reflectionsData from './content/reflections.json'
import type { Exercise, Quote, ReflectionPrompt, Theme } from './types/content'
import { selectExercise, selectFromBag, selectRandom } from './utils/selection'
import { getFavoriteExercises, getFavoriteQuotes, getSeenQuotes, setSeenQuotes, toggleFavorite } from './utils/storage'

const quotes = (quotesData as Quote[]).filter((quote) => quote.enabled === true)
const noQuote: Quote = {
  id: 'none',
  text: 'No thoughts are enabled yet.',
  theme: 'reflection',
  attributionVerified: false,
  enabled: false,
}
const exercises = [...exercisesData, ...moreExercisesData] as Exercise[]
const quoteExercises: Record<string, string> = quoteExercisesData
const reflections = reflectionsData as ReflectionPrompt[]
const quoteReflections: Record<string, string> = quoteReflectionsData
// Used for any quote without a question of its own.
const fallbackReflection = selectRandom(reflections).text

const thoughtCard = document.querySelector<HTMLElement>('#thought-card')!
const quoteBlock = document.querySelector<HTMLQuoteElement>('#quote-block')!
const quoteImage = document.querySelector<HTMLImageElement>('#quote-image')!
const anotherThought = document.querySelector<HTMLButtonElement>('#another-thought')!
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
const exerciseCategory = document.querySelector<HTMLSelectElement>('#exercise-category')!
const timer = document.querySelector<HTMLElement>('#timer')!
const timerDisplay = document.querySelector<HTMLTimeElement>('#timer-display')!
const timerToggle = document.querySelector<HTMLButtonElement>('#timer-toggle')!

let currentQuote = noQuote
let currentExercise: Exercise | null = null
let timerSeconds = 0
let timerInterval: number | undefined

function titleTheme(theme: Theme): string {
  return theme.replaceAll('-', ' ').replace(/(^|\s)\w/g, (letter) => letter.toUpperCase())
}

exerciseCategory.replaceChildren(
  new Option("Today's thought", 'thought'),
  new Option('Any category', 'all'),
  ...[...new Set(exercises.map((exercise) => exercise.theme))]
    .map((theme) => new Option(titleTheme(theme), theme)),
)
exerciseCategory.value = 'thought'

function nextQuote(): Quote {
  if (!quotes.length) return noQuote
  const { item, seen } = selectFromBag(quotes, getSeenQuotes())
  setSeenQuotes(seen)
  return item
}

function updateSavedCount(): void {
  const favoriteIds = getFavoriteQuotes()
  const count = quotes.filter((quote) => favoriteIds.includes(quote.id)).length + getFavoriteExercises().length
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
  renderQuoteImage(quote)
  fitQuote()
  updateQuoteFavorite()
  document.querySelector<HTMLHeadingElement>('#reflection-title')!.textContent =
    quoteReflections[quote.id] ?? fallbackReflection
}

// With an image, the quote sits on it (or below it on phones).
// If the picture already has the text, the written quote is hidden.
function renderQuoteImage(quote: Quote): void {
  const baked = Boolean(quote.image && quote.imageHasText)
  thoughtCard.classList.toggle('has-image', Boolean(quote.image))
  thoughtCard.classList.toggle('long-quote', quote.text.length > 85)
  quoteImage.hidden = !quote.image
  quoteBlock.hidden = baked
  thoughtCard.style.setProperty('--quote-width', `${quote.imageTextWidth ?? 36}%`)
  // Drop the old picture so it never shows next to the new quote while loading.
  quoteImage.removeAttribute('src')
  if (!quote.image) return
  // Empty alt when the quote is already on the page as text.
  quoteImage.alt = baked ? `${quote.text}${quote.author ? ` — ${quote.author}` : ''}` : ''
  quoteImage.src = `${import.meta.env.BASE_URL}${quote.image}`
}

// Shrinks text written on a picture until it ends above the artwork,
// whatever the font, screen size or quote length.
const TEXT_LIMIT = 0.36 // share of the picture's height

function fitQuote(): void {
  thoughtCard.style.removeProperty('--quote-size')
  if (!currentQuote.image || currentQuote.imageHasText) return
  if (window.matchMedia('(max-width: 760px)').matches) return
  const limit = quoteImage.clientWidth * (9 / 16) * TEXT_LIMIT
  let size = parseFloat(getComputedStyle(quoteText).fontSize)
  while (quoteBlock.offsetTop + quoteBlock.offsetHeight > limit && size > 14) {
    size -= 1
    thoughtCard.style.setProperty('--quote-size', `${size}px`)
  }
}

new ResizeObserver(fitQuote).observe(quoteImage)

// A missing or broken file falls back to the plain text.
quoteImage.addEventListener('error', () => {
  thoughtCard.classList.remove('has-image')
  quoteImage.hidden = true
  quoteBlock.hidden = false
})

quoteFavorite.addEventListener('click', () => {
  toggleFavorite('quote', currentQuote.id)
  updateQuoteFavorite()
  updateSavedCount()
})

anotherThought.addEventListener('click', () => {
  renderQuote(nextQuote())
  if (exerciseCategory.value === 'thought') chooseExercise()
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
  const selectedCategory = exerciseCategory.value
  const selectedTheme = selectedCategory === 'thought'
    ? currentQuote.theme
    : exercises.find((exercise) => exercise.theme === selectedCategory)?.theme
  const themes = selectedCategory === 'all' || !selectedTheme ? [] : [selectedTheme]
  // Under "Today's thought", start with the exercise written for this quote.
  const paired = selectedCategory === 'thought'
    ? exercises.find((item) => item.id === quoteExercises[currentQuote.id])
    : undefined
  const exercise = paired && paired.id !== currentExercise?.id
    ? paired
    : selectExercise(exercises, themes, currentExercise?.id)
  renderExercise(exercise)
}

document.querySelector<HTMLButtonElement>('#another-exercise')!.addEventListener('click', chooseExercise)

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

quoteFavorite.hidden = !quotes.length
anotherThought.hidden = quotes.length < 2
renderQuote(nextQuote())
chooseExercise()
updateSavedCount()
showSlide(0)
restartCarouselTimer()
