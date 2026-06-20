'use client'

import { useQuizStore } from '@/lib/store/quiz-store'
import { Particles } from '@/components/ui/particles'
import { HeroSection } from '@/components/sections/hero-section'
import { AboutFranco } from '@/components/sections/about-franco'
import { GenderSelection } from '@/components/quiz/gender-selection'
import { QuizExperience } from '@/components/quiz/quiz-experience'
import { LoadingScreen } from '@/components/quiz/loading-screen'
import { LeadCapture } from '@/components/quiz/lead-capture'
import { ResultsPage } from '@/components/results/results-page'

export function App() {
  const step = useQuizStore((s) => s.step)

  if (step === 'gender') {
    return (
      <div className="relative min-h-screen bg-[#0a0e1a]">
        <Particles count={30} />
        <GenderSelection />
      </div>
    )
  }

  if (step === 'quiz') {
    return (
      <div className="relative min-h-screen bg-[#0a0e1a]">
        <Particles count={25} />
        <QuizExperience />
      </div>
    )
  }

  if (step === 'loading') {
    return (
      <div className="relative min-h-screen bg-[#0a0e1a]">
        <Particles count={35} />
        <LoadingScreen />
      </div>
    )
  }

  if (step === 'lead') {
    return (
      <div className="relative min-h-screen bg-[#0a0e1a]">
        <Particles count={20} />
        <LeadCapture />
      </div>
    )
  }

  if (step === 'results') {
    return (
      <div className="relative min-h-screen bg-[#0a0e1a]">
        <Particles count={15} />
        <ResultsPage />
      </div>
    )
  }

  // Landing
  return (
    <div className="relative min-h-screen bg-[#0a0e1a]">
      <Particles count={40} />
      <main>
        <HeroSection />
        <AboutFranco />

        {/* Footer CTA */}
        <section className="py-20 px-6 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(22,37,82,0.3) 0%, transparent 70%)',
            }}
          />
          <div className="relative max-w-lg mx-auto">
            <div className="text-sky-400/60 text-xs tracking-[0.25em] uppercase mb-4">
              Tu esencia te espera
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl text-white font-light mb-4 text-balance">
              ¿Lista para{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #bae6fd, #38bdf8, #d4af6e)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                descubrirte?
              </span>
            </h2>
            <p className="text-white/40 text-base leading-relaxed mb-8">
              En menos de 3 minutos vas a conocer tu ADN Olfativo y la fragancia perfecta para vos.
            </p>
            <button
              onClick={() => useQuizStore.getState().setStep('gender')}
              className="group px-10 py-5 rounded-full text-white font-medium text-base tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background:
                  'linear-gradient(135deg, #1e3a7a 0%, #2d5db4 50%, #38bdf8 100%)',
                boxShadow: '0 0 40px rgba(45,93,180,0.4), 0 8px 24px rgba(0,0,0,0.3)',
              }}
            >
              Comenzar experiencia
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="py-8 px-6 text-center"
          style={{ borderTop: '1px solid rgba(56,189,248,0.08)' }}
        >
          <p className="font-heading text-base text-white mb-1">
            Franco Cornejo &mdash; Experto Arbell &middot; Distribuidora ÍNDIGO
          </p>
          <p className="text-white/60 text-xs">
            Jesús María, Córdoba, Argentina
          </p>
          <p className="text-white/40 text-xs mt-3 italic">
            &quot;Encontrar un perfume no es elegir un aroma. Es descubrir una parte de vos.&quot;
          </p>
        </footer>
      </main>
    </div>
  )
}
