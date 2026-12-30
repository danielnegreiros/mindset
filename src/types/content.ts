export type Theme =
  | 'mindfulness'
  | 'stoicism'
  | 'buddhist-philosophy'
  | 'taoism'
  | 'gratitude'
  | 'self-compassion'
  | 'focus'
  | 'nature'
  | 'movement'
  | 'reflection'

export interface Quote {
  id: string
  text: string
  author?: string
  source?: string
  theme: Theme
  interpretation?: string
  attributionVerified: boolean
  enabled: boolean
  image?: string
  /** The picture already contains the quote and author. */
  imageHasText?: boolean
  /** Width of the text on the picture, in percent. Lower it if the text hits the artwork. */
  imageTextWidth?: number
}

export interface Exercise {
  id: string
  title: string
  description: string
  durationMinutes: number
  theme: Theme
  instructions: string[]
  reflectionPrompt?: string
  hasTimer: boolean
}

export interface ReflectionPrompt {
  id: string
  text: string
  theme: Theme
}
