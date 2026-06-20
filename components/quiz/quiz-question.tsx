'use client'

import { useEffect, useState } from 'react'

interface Option {
  label: string
  icon: string
  scores: Record<string, number>
}

interface Question {
  id: number
  key: string
  pregunta: string
  subtitulo: string
  opciones: Option[]
}

interface Props {
  question: Question
  selectedIndex: number | undefined
  onSelect: (index: number) => void
}

export function QuizQuestion({ question, selectedIndex, onSelect }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="w-full max-w-lg"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}
    >
      {/* Subtitle */}
      <p className="text-sky-400/70 text-xs tracking-[0.2em] uppercase text-center mb-4">
        {question.subtitulo}
      </p>

      {/* Question */}
      <h2 className="font-heading text-3xl sm:text-4xl font-light text-white text-center mb-8 leading-tight text-balance">
        {question.pregunta}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-3">
        {question.opciones.map((option, index) => {
          const isSelected = selectedIndex === index
          return (
            <button
              key={index}
              onClick={() => onSelect(index)}
              className="group relative text-left p-5 rounded-2xl transition-all duration-300 active:scale-98"
              style={{
                background: isSelected
                  ? 'linear-gradient(135deg, rgba(30,58,122,0.9) 0%, rgba(45,93,180,0.8) 100%)'
                  : 'rgba(13,21,41,0.6)',
                border: isSelected
                  ? '1px solid rgba(56,189,248,0.5)'
                  : '1px solid rgba(56,189,248,0.1)',
                backdropFilter: 'blur(12px)',
                boxShadow: isSelected
                  ? '0 0 20px rgba(45,93,180,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
                  : '0 2px 8px rgba(0,0,0,0.2)',
                transform: isSelected ? 'scale(1.01)' : 'scale(1)',
              }}
            >
              <div className="flex items-center gap-4">
                {/* Selection indicator */}
                <div
                  className="flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center"
                  style={{
                    borderColor: isSelected
                      ? 'rgba(56,189,248,0.8)'
                      : 'rgba(56,189,248,0.2)',
                    background: isSelected
                      ? 'rgba(56,189,248,0.2)'
                      : 'transparent',
                  }}
                >
                  {isSelected && (
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                  )}
                </div>

                {/* Label */}
                <span
                  className="text-base leading-relaxed transition-colors duration-300"
                  style={{
                    color: isSelected
                      ? 'rgba(255,255,255,0.95)'
                      : 'rgba(255,255,255,0.7)',
                  }}
                >
                  {option.label}
                </span>
              </div>

              {/* Hover shimmer */}
              {!isSelected && (
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/[0.02]" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
