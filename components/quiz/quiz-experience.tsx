'use client'

import { useCallback } from 'react'
import { useQuizStore } from '@/lib/store/quiz-store'
import { getRecommendations } from '@/lib/engine/recommendation'
import questionsData from '@/lib/data/questions.json'
import { QuizQuestion } from './quiz-question'

const TOTAL = questionsData.length

export function QuizExperience() {
  const {
    currentQuestion,
    answers,
    gender,
    setAnswer,
    nextQuestion,
    prevQuestion,
    setResult,
    setStep,
    resetQuiz,
  } = useQuizStore()

  const question = questionsData[currentQuestion]
  const selectedIndex = answers[question.key]
  const progress = ((currentQuestion + 1) / TOTAL) * 100

  const handleSelect = useCallback(
    (index: number) => {
      setAnswer(question.key, index)
    },
    [question.key, setAnswer]
  )

  const handleNext = useCallback(() => {
    if (selectedIndex === undefined) return
    if (currentQuestion < TOTAL - 1) {
      nextQuestion()
    } else {
      // Last question: compute results using the selected gender
      const result = getRecommendations(answers, gender ?? 'femenino')
      setResult(result)
      setStep('loading')
    }
  }, [answers, currentQuestion, gender, nextQuestion, selectedIndex, setResult, setStep])

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(22,37,82,0.5) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-6 pb-4">
        <button
          onClick={resetQuiz}
          className="text-sky-400/60 hover:text-sky-400 transition-colors text-sm tracking-wide"
        >
          ← Inicio
        </button>
        <div className="text-sky-300/60 text-xs tracking-[0.2em] uppercase">
          {currentQuestion + 1} / {TOTAL}
        </div>
        {currentQuestion > 0 ? (
          <button
            onClick={prevQuestion}
            className="text-sky-400/60 hover:text-sky-400 transition-colors text-sm"
          >
            Anterior
          </button>
        ) : (
          <button
            onClick={() => setStep('gender')}
            className="text-sky-400/60 hover:text-sky-400 transition-colors text-sm"
          >
            Anterior
          </button>
        )}
      </div>

      {/* Progress bar */}
      <div className="relative z-10 px-6">
        <div className="h-0.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #1e3a7a, #38bdf8)',
            }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <QuizQuestion
          key={currentQuestion}
          question={question}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
        />
      </div>

      {/* Next button */}
      <div className="relative z-10 px-6 pb-8">
        <button
          onClick={handleNext}
          disabled={selectedIndex === undefined}
          className="w-full py-4 rounded-2xl text-white font-medium text-base tracking-wide transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed active:scale-98"
          style={{
            background:
              selectedIndex !== undefined
                ? 'linear-gradient(135deg, #1e3a7a 0%, #2d5db4 50%, #38bdf8 100%)'
                : 'rgba(22,37,82,0.3)',
            boxShadow:
              selectedIndex !== undefined
                ? '0 0 25px rgba(45,93,180,0.35)'
                : 'none',
          }}
        >
          {currentQuestion < TOTAL - 1 ? 'Siguiente' : 'Ver mi esencia'}
        </button>
      </div>
    </div>
  )
}
