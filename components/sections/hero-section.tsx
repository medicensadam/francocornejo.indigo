'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useQuizStore } from '@/lib/store/quiz-store'

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const setStep = useQuizStore((s) => s.setStep)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-fragrance.png"
          alt="Fragancias de lujo ÍNDIGO"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/60 via-[#0a0e1a]/40 to-[#0a0e1a]" />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(45,93,180,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}
      >
        {/* Brand badge */}
        <div
          className="mb-8 px-5 py-2 rounded-full text-xs tracking-[0.25em] uppercase text-sky-300 glass"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1.2s ease 0.2s',
          }}
        >
          Franco Cornejo &nbsp;&#183;&nbsp; Experto Arbell &nbsp;&#183;&nbsp; Jesús María, Córdoba
        </div>

        {/* Main title */}
        <h1
          className="font-heading text-5xl sm:text-7xl lg:text-8xl font-light leading-tight mb-6 text-balance"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}
        >
          <span className="gradient-text-white">Descubrí</span>
          <br />
          <span className="text-white font-semibold">tu esencia</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-sky-100/90 text-lg sm:text-xl leading-relaxed max-w-xl mb-3 font-light text-balance"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1s ease 0.5s',
          }}
        >
          Encontrar un perfume no es elegir un aroma.
        </p>
        <p
          className="text-white/80 text-base sm:text-lg leading-relaxed max-w-md font-light italic text-balance"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1s ease 0.6s',
          }}
        >
          Es descubrir una parte de vos.
        </p>

        {/* Scroll indicator — above CTAs */}
        <div
          className="mt-8 mb-8 flex flex-col items-center gap-2"
          style={{
            opacity: mounted ? 1 : 0,
            transition: 'opacity 1s ease 0.7s',
          }}
        >
          <div className="w-px h-6 bg-gradient-to-b from-transparent to-sky-400/70" />
          <span className="text-white/70 text-xs tracking-[0.25em] uppercase">
            Scrolleá para conocernos
          </span>
          <div className="w-px h-6 bg-gradient-to-b from-sky-400/70 to-transparent" />
        </div>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 w-full max-w-sm sm:max-w-none sm:w-auto"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 1s ease 0.8s, transform 1s ease 0.8s',
          }}
        >
          <button
            onClick={() => setStep('gender')}
            className="group relative px-8 py-4 rounded-full text-white font-medium text-base tracking-wide overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background:
                'linear-gradient(135deg, #1e3a7a 0%, #2d5db4 50%, #38bdf8 100%)',
              boxShadow: '0 0 30px rgba(45,93,180,0.4), 0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <span className="relative z-10">Comenzar experiencia</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/10" />
          </button>

          <a
            href="https://wa.me/543525616580?text=Hola%20Franco%2C%20quiero%20conocer%20m%C3%A1s%20sobre%20las%20fragancias%20%C3%8DNDIGO"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-full text-sky-300 font-medium text-base tracking-wide glass transition-all duration-300 hover:scale-105 hover:bg-white/10 active:scale-95 border border-sky-400/30"
          >
            Hablar con un Experto
          </a>
        </div>
      </div>
    </section>
  )
}
