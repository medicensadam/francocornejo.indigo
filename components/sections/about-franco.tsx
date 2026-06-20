'use client'

import Image from 'next/image'
import { useQuizStore } from '@/lib/store/quiz-store'

export function AboutFranco() {
  const setStep = useQuizStore((s) => s.setStep)

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(22,37,82,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile card */}
          <div className="flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute -inset-4 rounded-3xl opacity-30 blur-xl"
                style={{
                  background:
                    'linear-gradient(135deg, #2d5db4, #38bdf8, #d4af6e)',
                }}
              />

              <div className="relative glass rounded-3xl p-6 max-w-sm">
                {/* Image */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-5">
                  <Image
                    src="/franco-profile.png"
                    alt="Franco Cornejo — Experto Arbell"
                    fill
                    className="object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1529]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-heading text-xl font-semibold">
                      Franco Cornejo
                    </p>
                    <p className="text-sky-300 text-sm tracking-wide">
                      Experto Arbell
                    </p>
                  </div>
                </div>

                {/* Social links */}
                <div className="flex flex-col gap-3">
                  <a
                    href="https://wa.me/543525616580?text=Hola%20Franco%2C%20quiero%20asesoramiento%20personalizado%20sobre%20fragancias"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 py-3 px-5 rounded-xl text-white text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, #25D366, #128C7E)',
                      boxShadow: '0 4px 15px rgba(37,211,102,0.25)',
                    }}
                    onClick={async () => {
                      // Track click in DB if quizResultId available
                    }}
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>

                  <a
                    href="https://www.instagram.com/franco.indigo.arbell?igsh=MTAyN2hrZDY0aHFsdg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 py-3 px-5 rounded-xl text-white text-sm font-medium glass transition-all duration-300 hover:scale-105 hover:bg-white/10 active:scale-95 border border-sky-400/20"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-pink-400" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    Instagram
                  </a>

                  <a
                    href="https://whatsapp.com/channel/0029VbCEq9L90x2sqrD2pX24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 py-3 px-5 rounded-xl text-sky-300 text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 border border-sky-400/40 hover:border-sky-400/70 hover:bg-sky-400/5"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-green-400" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Comunidad AROMAS Y ALGO MÁS | FRANCO CORNEJO
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 lg:order-2">
            <div className="mb-3 text-sky-400 text-xs tracking-[0.25em] uppercase font-medium">
              Tu consultor personal
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-light text-white mb-6 text-balance">
              Conocé a{' '}
              <span className="gradient-text font-semibold">Franco</span>
            </h2>

            <div className="space-y-4 text-white/70 leading-relaxed text-base">
              <p>
                Hola, soy <strong className="text-white">Franco Cornejo</strong>,
                Experto Arbell y formo parte del equipo de{' '}
                <strong className="text-sky-300">Distribuidora Índigo</strong> de
                Jesús María, Córdoba.
              </p>
              <p>
                Mi misión es ayudarte a descubrir la fragancia que mejor
                represente tu personalidad y acompañarte en una experiencia
                personalizada para encontrar el perfume ideal para cada momento.
              </p>
              <p className="text-white/90 font-light italic text-lg">
                "Más que vender perfumes, quiero ayudarte a encontrar una esencia
                con la que realmente te identifiques."
              </p>
            </div>

            <button
              onClick={() => setStep('gender')}
              className="mt-8 group inline-flex items-center gap-3 px-7 py-4 rounded-full text-white font-medium text-base tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 glow-blue"
              style={{
                background:
                  'linear-gradient(135deg, #1e3a7a 0%, #2d5db4 100%)',
              }}
            >
              Comenzar mi experiencia
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
