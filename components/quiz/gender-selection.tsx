'use client'

import { useQuizStore } from '@/lib/store/quiz-store'
import type { Gender } from '@/lib/engine/recommendation'

const options: { gender: Gender; label: string; sublabel: string; icon: string }[] = [
  {
    gender: 'femenino',
    label: 'Para ella',
    sublabel: 'Fragancias femeninas',
    icon: '◈',
  },
  {
    gender: 'masculino',
    label: 'Para él',
    sublabel: 'Fragancias masculinas',
    icon: '◇',
  },
]

export function GenderSelection() {
  const setGender = useQuizStore((s) => s.setGender)
  const setStep = useQuizStore((s) => s.setStep)
  const resetQuiz = useQuizStore((s) => s.resetQuiz)

  const handleSelect = (gender: Gender) => {
    setGender(gender)
    setStep('quiz')
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background glow */}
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
        <div className="w-14" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 max-w-xl mx-auto w-full">
        {/* Badge */}
        <div className="mb-6 px-4 py-1.5 rounded-full text-xs tracking-[0.2em] uppercase text-sky-400 glass">
          Paso previo
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl font-light text-white text-center mb-3 text-balance">
          ¿Para quién es{' '}
          <span className="gradient-text font-semibold">la fragancia?</span>
        </h2>
        <p className="text-white/50 text-base text-center mb-10 text-balance">
          Esto nos permite recomendarte solo los perfumes que corresponden
        </p>

        <div className="grid grid-cols-2 gap-4 w-full">
          {options.map((opt) => (
            <button
              key={opt.gender}
              onClick={() => handleSelect(opt.gender)}
              className="group relative flex flex-col items-center justify-center gap-4 p-8 rounded-2xl glass border border-white/10 transition-all duration-300 hover:scale-105 hover:border-sky-400/40 active:scale-95 cursor-pointer"
              style={{ minHeight: 180 }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(56,189,248,0.08) 0%, transparent 70%)' }}
              />

              <span className="text-4xl text-sky-300 group-hover:text-sky-200 transition-colors duration-300 font-light select-none">
                {opt.icon}
              </span>
              <div className="text-center">
                <p className="text-white font-heading text-xl font-semibold mb-1">
                  {opt.label}
                </p>
                <p className="text-sky-300/60 text-xs tracking-wide">
                  {opt.sublabel}
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-white/30 text-xs text-center">
          Las recomendaciones son personalizadas según tu selección
        </p>
      </div>
    </div>
  )
}
