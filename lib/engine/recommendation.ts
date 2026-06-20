import perfumesData from '@/lib/data/perfumes.json'
import profilesData from '@/lib/data/profiles.json'
import questionsData from '@/lib/data/questions.json'

export type Gender = 'masculino' | 'femenino'

export interface Scores {
  floral: number
  oriental: number
  gourmand: number
  woody: number
  citrus: number
  fresh: number
}

export interface QuizAnswers {
  [questionKey: string]: number // index of selected option
}

export interface PerfumeProfile {
  id: string
  code: string
  name: string
  brand: string
  inspiration: string
  family: string
  description: string
  shortDescription: string
  intensity: number
  intensityLabel: string
  bestMoment: string
  style: string
  image: string
  gender: Gender
  type: 'inspiracion' | 'premium'
  scores: Scores
}

export interface OlfactoryProfile {
  key: string
  name: string
  description: string
  shortDescription: string
  primaryNotes: string[]
  keywords: string[]
  dominantNotes: string[]
}

export interface RecommendationResult {
  scores: Scores
  normalizedScores: Scores
  profile: OlfactoryProfile
  compatibilityPct: number
  primary: PerfumeProfile
  primaryPremium: PerfumeProfile
  alternatives: PerfumeProfile[]       // 2 inspiraciones
  alternativesPremium: PerfumeProfile[] // 2 premium
  gender: Gender
}

function emptyScores(): Scores {
  return { floral: 0, oriental: 0, gourmand: 0, woody: 0, citrus: 0, fresh: 0 }
}

export function calculateScores(answers: QuizAnswers): Scores {
  const scores = emptyScores()

  for (const question of questionsData) {
    const selectedIndex = answers[question.key]
    if (selectedIndex === undefined) continue
    const option = question.opciones[selectedIndex]
    if (!option) continue
    const s = option.scores as Partial<Scores>
    for (const key of Object.keys(scores) as (keyof Scores)[]) {
      scores[key] += s[key] ?? 0
    }
  }

  return scores
}

export function normalizeScores(scores: Scores): Scores {
  const max = Math.max(...Object.values(scores), 1)
  const normalized = emptyScores()
  for (const key of Object.keys(scores) as (keyof Scores)[]) {
    normalized[key] = Math.round((scores[key] / max) * 100)
  }
  return normalized
}

// Ideal score vectors per profile.
// Each profile has ONE clearly dominant dimension to ensure distinct cosine separation.
const PROFILE_IDEAL_SCORES: Record<string, Scores> = {
  // floral >> everything else
  'alma-floral':       { floral: 100, fresh: 40,  citrus: 30,  oriental: 5,  gourmand: 5,  woody: 10 },
  // citrus + fresh >> everything else
  'espiritu-libre':    { floral: 10,  fresh: 100,  citrus: 100, oriental: 0,  gourmand: 0,  woody: 10 },
  // woody >> oriental; NOT dominant in gourmand or fresh
  'alma-profunda':     { floral: 5,   fresh: 10,   citrus: 5,   oriental: 50, gourmand: 10, woody: 100 },
  // oriental >> gourmand; NOT dominant in woody or fresh
  'alma-oriental':     { floral: 10,  fresh: 0,    citrus: 0,   oriental: 100, gourmand: 60, woody: 30 },
  // gourmand >> oriental; NOT dominant in woody or floral
  'dulce-tentacion':   { floral: 15,  fresh: 0,    citrus: 0,   oriental: 40, gourmand: 100, woody: 10 },
  // woody + fresh balanced; moderate floral; low oriental/gourmand
  'elegancia-natural': { floral: 40,  fresh: 70,   citrus: 25,  oriental: 10, gourmand: 0,  woody: 80 },
}

export function matchProfile(scores: Scores): OlfactoryProfile {
  const profiles = profilesData as OlfactoryProfile[]
  let best = profiles[0]
  let bestSim = -1

  for (const profile of profiles) {
    const ideal = PROFILE_IDEAL_SCORES[profile.key]
    if (!ideal) continue
    const sim = cosine(scores, ideal)
    if (sim > bestSim) {
      bestSim = sim
      best = profile
    }
  }

  return best
}

function cosine(a: Scores, b: Scores): number {
  const keys = Object.keys(a) as (keyof Scores)[]
  const dot = keys.reduce((acc, k) => acc + a[k] * b[k], 0)
  const magA = Math.sqrt(keys.reduce((acc, k) => acc + a[k] ** 2, 0))
  const magB = Math.sqrt(keys.reduce((acc, k) => acc + b[k] ** 2, 0))
  if (magA === 0 || magB === 0) return 0
  return dot / (magA * magB)
}

export function rankPerfumes(
  scores: Scores,
  gender: Gender,
  type?: 'inspiracion' | 'premium'
): { perfume: PerfumeProfile; similarity: number }[] {
  const perfumes = (perfumesData as PerfumeProfile[]).filter(
    (p) => p.gender === gender && (type === undefined || p.type === type)
  )
  return perfumes
    .map((perfume) => ({
      perfume,
      similarity: cosine(scores, perfume.scores),
    }))
    .sort((a, b) => b.similarity - a.similarity)
}

export function getRecommendations(
  answers: QuizAnswers,
  gender: Gender
): RecommendationResult {
  const scores = calculateScores(answers)
  const normalizedScores = normalizeScores(scores)
  const profile = matchProfile(scores)

  const rankedInspo = rankPerfumes(scores, gender, 'inspiracion')
  const rankedPremium = rankPerfumes(scores, gender, 'premium')

  // Primary inspiracion
  const primary = rankedInspo[0].perfume
  const rawSimilarity = rankedInspo[0].similarity
  const compatibilityPct = Math.min(99, Math.round(75 + rawSimilarity * 24))

  // Exactly 2 alternative inspiraciones (different from primary)
  const alternatives = rankedInspo
    .filter((r) => r.perfume.id !== primary.id)
    .slice(0, 2)
    .map((r) => r.perfume)

  // Primary premium
  const primaryPremium = rankedPremium[0]?.perfume ?? rankedInspo[1].perfume

  // Exactly 1 alternative premium (different from primaryPremium)
  const alternativesPremium = rankedPremium
    .filter((r) => r.perfume.id !== primaryPremium.id)
    .slice(0, 1)
    .map((r) => r.perfume)

  return {
    scores,
    normalizedScores,
    profile,
    compatibilityPct,
    primary,
    primaryPremium,
    alternatives,
    alternativesPremium,
    gender,
  }
}
