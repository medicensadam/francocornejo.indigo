'use client'

import { useEffect, useState } from 'react'
import { useQuizStore } from '@/lib/store/quiz-store'

const MESSAGES = [
  'Analizando tu personalidad...',
  'Explorando tu mundo interior...',
  'Descubriendo tu esencia...',
  'Eligiendo tu fragancia perfecta...',
  'Preparando tu perfil olfativo...',
]

export function LoadingScreen() {
  const setStep = useQuizStore((s) => s.setStep)
  const [progress, setProgress] = useState(0)
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    // Cycle through messages
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length)
    }, 900)

    // Progress bar
    const start = Date.now()
    const duration = 4500
    const tick = () => {
      const elapsed = Date.now() - start
      const pct = Math.min((elapsed / duration) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        requestAnimationFrame(tick)
      } else {
        setTimeout(() => setStep('lead'), 300)
      }
    }
    const raf = requestAnimationFrame(tick)

    return () => {
      clearInterval(msgInterval)
      cancelAnimationFrame(raf)
    }
  }, [setStep])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Ambient rings */}
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute rounded-full border border-sky-400/10"
          style={{
            width: `${i * 200}px`,
            height: `${i * 200}px`,
            animation: `pulse-glow ${2 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      {/* Center glow */}
      <div
        className="absolute w-64 h-64 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(45,93,180,0.3) 0%, transparent 70%)',
          animation: 'pulse-glow 3s ease-in-out infinite',
        }}
      />

      {/* Logo mark */}
      <div className="relative z-10 mb-12">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #1e3a7a, #2d5db4)',
            boxShadow: '0 0 40px rgba(45,93,180,0.5)',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}
        >
          <span className="font-heading text-2xl text-white font-semibold">Í</span>
        </div>
      </div>

      {/* Main text */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl text-white font-light mb-3">
          Estamos analizando
        </h2>
        <h2 className="font-heading text-3xl sm:text-4xl gradient-text font-semibold mb-6">
          tu esencia...
        </h2>

        <p
          className="text-sky-300/70 text-sm tracking-wide transition-all duration-700"
          key={messageIndex}
          style={{ animation: 'fadeIn 0.7s ease' }}
        >
          {MESSAGES[messageIndex]}
        </p>
      </div>

      {/* Progress bar */}
      <div className="relative z-10 w-full max-w-xs">
        <div className="h-1 rounded-full bg-white/10 overflow-hidden mb-3">
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #1e3a7a, #2d5db4, #38bdf8)',
            }}
          />
        </div>
        <p className="text-center text-sky-400/40 text-xs">
          {Math.round(progress)}%
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
