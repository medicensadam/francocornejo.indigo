'use client'

import { create } from 'zustand'
import type { Gender, QuizAnswers, RecommendationResult } from '@/lib/engine/recommendation'

export interface LeadData {
  nombre: string
  email: string
  whatsapp: string
  ciudad: string
  acepta_promociones: boolean
}

interface QuizStore {
  // Navigation
  step: 'landing' | 'gender' | 'quiz' | 'loading' | 'lead' | 'results'
  setStep: (step: QuizStore['step']) => void

  // Gender selection
  gender: Gender | null
  setGender: (gender: Gender) => void

  // Quiz state
  currentQuestion: number
  answers: QuizAnswers
  setAnswer: (key: string, index: number) => void
  nextQuestion: () => void
  prevQuestion: () => void
  resetQuiz: () => void

  // Lead data
  lead: LeadData | null
  setLead: (lead: LeadData) => void

  // Results
  result: RecommendationResult | null
  setResult: (result: RecommendationResult) => void

  // DB IDs
  leadId: string | null
  quizResultId: string | null
  setLeadId: (id: string) => void
  setQuizResultId: (id: string) => void
}

export const useQuizStore = create<QuizStore>((set) => ({
  step: 'landing',
  setStep: (step) => set({ step }),

  gender: null,
  setGender: (gender) => set({ gender }),

  currentQuestion: 0,
  answers: {},
  setAnswer: (key, index) =>
    set((state) => ({ answers: { ...state.answers, [key]: index } })),
  nextQuestion: () =>
    set((state) => ({ currentQuestion: state.currentQuestion + 1 })),
  prevQuestion: () =>
    set((state) => ({
      currentQuestion: Math.max(0, state.currentQuestion - 1),
    })),
  resetQuiz: () =>
    set({
      step: 'landing',
      currentQuestion: 0,
      answers: {},
      gender: null,
      lead: null,
      result: null,
      leadId: null,
      quizResultId: null,
    }),

  lead: null,
  setLead: (lead) => set({ lead }),

  result: null,
  setResult: (result) => set({ result }),

  leadId: null,
  quizResultId: null,
  setLeadId: (id) => set({ leadId: id }),
  setQuizResultId: (id) => set({ quizResultId: id }),
}))
