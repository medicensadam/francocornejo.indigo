'use client'

import { useEffect, useRef, useState } from 'react'
import { useQuizStore } from '@/lib/store/quiz-store'
import { OlfactoryRadar } from './olfactory-radar'
import { PerfumeCard } from './perfume-card'

export function ResultsPage() {
  const { result, lead, quizResultId, resetQuiz } = useQuizStore()
  const [mounted, setMounted] = useState(false)
  const shareRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!result) return null

  const { profile, normalizedScores, primary, alternatives, primaryPremium, alternativesPremium, compatibilityPct } = result

  const buildWhatsAppMessage = () => {
    const name = lead?.nombre ? ` Hola Franco, soy ${lead.nombre}.` : ' Hola Franco!'
    return encodeURIComponent(
      `${name} Acabo de descubrir mi ADN Olfativo en ÍNDIGO 🌿\n\n` +
        `✨ Mi perfil: ${profile.name}\n` +
        `🌸 Inspiración ideal: ${primary.name} (${primary.family})\n` +
        `💎 Premium recomendado: ${primaryPremium.name}\n` +
        `💯 Compatibilidad: ${compatibilityPct}%\n\n` +
        `Me gustaría recibir asesoramiento personalizado. ¿Podés ayudarme?`
    )
  }

  const handleWhatsApp = async () => {
    if (quizResultId) {
      await fetch('/api/quiz-results', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quizResultId, whatsapp_clicked: true }),
      })
    }
    window.open(`https://wa.me/543525616580?text=${buildWhatsAppMessage()}`, '_blank')
  }

  const handleInstagram = async () => {
    if (quizResultId) {
      await fetch('/api/quiz-results', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quizResultId, instagram_clicked: true }),
      })
    }
    window.open('https://www.instagram.com/franco.indigo.arbell?igsh=MTAyN2hrZDY0aHFsdg==', '_blank')
  }

  const handleCommunity = async () => {
    if (quizResultId) {
      await fetch('/api/quiz-results', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quizResultId, community_clicked: true }),
      })
    }
    window.open('https://whatsapp.com/channel/0029VbCEq9L90x2sqrD2pX24', '_blank')
  }

  const [shareMenuOpen, setShareMenuOpen] = useState(false)

  const shareText = `Descubrí mi ADN Olfativo en ÍNDIGO 🌿\n\nMi perfil: ${profile.name}\nInspiración ideal: ${primary.name}\nPremium ideal: ${primaryPremium.name}\nCompatibilidad: ${compatibilityPct}%\n\nDescubrí el tuyo:`
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://indigo.arbell.com.ar'

  const handleShare = async () => {
    if (quizResultId) {
      await fetch('/api/quiz-results', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: quizResultId, shared: true }),
      })
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Mi ADN Olfativo — ÍNDIGO', text: shareText, url: shareUrl })
        return
      } catch {
        // user cancelled native share — fall through to menu
      }
    }
    setShareMenuOpen((v) => !v)
  }

  const copyLink = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
    setShareMenuOpen(false)
    alert('¡Copiado al portapapeles!')
  }

  const shareViaWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`, '_blank')
    setShareMenuOpen(false)
  }

  const shareViaEmail = () => {
    window.open(`mailto:?subject=${encodeURIComponent('Mi ADN Olfativo — ÍNDIGO')}&body=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`, '_blank')
    setShareMenuOpen(false)
  }

  const shareViaFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`, '_blank')
    setShareMenuOpen(false)
  }

  return (
    <div
      className="min-h-screen pb-16 relative overflow-hidden"
      style={{
        opacity: mounted ? 1 : 0,
        transition: 'opacity 0.8s ease',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(22,37,82,0.5) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-sky-400/70 text-xs tracking-[0.25em] uppercase mb-4">
            Tu resultado personalizado
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl text-white font-light mb-2">
            Tu{' '}
            <span className="gradient-text font-semibold">ADN Olfativo</span>
          </h1>
          {lead?.nombre && (
            <p className="text-white/60 text-base mt-2">
              Hola, {lead.nombre}. Esta esencia fue elegida especialmente para vos.
            </p>
          )}
        </div>

        {/* Profile card */}
        <div
          className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mb-6"
          style={{
            background:
              'linear-gradient(135deg, rgba(22,37,82,0.8) 0%, rgba(13,25,58,0.9) 100%)',
            border: '1px solid rgba(56,189,248,0.2)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Profile */}
            <div className="text-center sm:text-left flex-1">
              <p className="text-sky-400/70 text-xs tracking-[0.2em] uppercase mb-2">
                Tu perfil olfativo
              </p>
              <h2 className="font-heading text-3xl text-white font-semibold mb-1">
                {profile.name}
              </h2>
              <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start mb-4">
                {profile.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs px-2.5 py-1 rounded-full text-sky-300 capitalize"
                    style={{
                      background: 'rgba(45,93,180,0.2)',
                      border: '1px solid rgba(56,189,248,0.2)',
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                {profile.description}
              </p>
            </div>

            {/* Compatibility ring */}
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center relative"
                style={{
                  background:
                    `conic-gradient(rgba(56,189,248,0.7) ${compatibilityPct * 3.6}deg, rgba(22,37,82,0.5) 0deg)`,
                  boxShadow: '0 0 20px rgba(56,189,248,0.2)',
                }}
              >
                <div
                  className="absolute inset-2 rounded-full flex flex-col items-center justify-center"
                  style={{ background: '#0d1529' }}
                >
                  <span className="font-heading text-2xl text-white font-semibold leading-none">
                    {compatibilityPct}%
                  </span>
                  <span className="text-sky-400/60 text-xs">match</span>
                </div>
              </div>
              <p className="text-white/30 text-xs text-center">Compatibilidad</p>
            </div>
          </div>
        </div>

        {/* Radar chart */}
        <div
          className="rounded-3xl p-6 sm:p-8 mb-6"
          style={{
            background: 'rgba(13,21,41,0.7)',
            border: '1px solid rgba(56,189,248,0.1)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <h3 className="font-heading text-xl text-white font-light text-center mb-1">
            Tu mapa olfativo
          </h3>
          <p className="text-white/30 text-xs text-center mb-6">
            Cada eje representa qué tan presente está esa familia en tu esencia
          </p>
          <OlfactoryRadar scores={normalizedScores} />
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {profile.primaryNotes.map((note) => (
              <span
                key={note}
                className="text-xs px-3 py-1 rounded-full text-sky-200"
                style={{
                  background: 'rgba(45,93,180,0.25)',
                  border: '1px solid rgba(56,189,248,0.2)',
                }}
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Primary recommendation */}
        <div className="mb-4">
          <p className="text-sky-400/70 text-xs tracking-[0.2em] uppercase text-center mb-4">
            Tu fragancia ideal
          </p>
          <PerfumeCard
            perfume={primary}
            isPrimary
            compatibility={compatibilityPct}
          />
        </div>

        {/* WhatsApp CTA — MOST IMPORTANT */}
        <button
          onClick={handleWhatsApp}
          className="w-full py-5 rounded-2xl text-white font-semibold text-base tracking-wide mb-6 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
          style={{
            background: 'linear-gradient(135deg, #128C7E 0%, #25D366 100%)',
            boxShadow: '0 0 30px rgba(37,211,102,0.3), 0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Quiero asesoramiento personalizado
        </button>

        {/* Alternatives — inspiraciones */}
        <div className="mb-6">
          <p className="text-sky-400/70 text-xs tracking-[0.2em] uppercase text-center mb-1">
            Otras inspiraciones para vos
          </p>
          <p className="text-white/30 text-xs text-center mb-4">
            Fragancias con tu misma esencia
          </p>
          <div className="flex flex-col gap-4">
            {alternatives.map((alt) => (
              <PerfumeCard key={alt.id} perfume={alt} />
            ))}
          </div>
        </div>

        {/* Premium section */}
        <div
          className="relative rounded-3xl overflow-hidden mb-6"
          style={{
            background: 'linear-gradient(135deg, rgba(30,20,60,0.95) 0%, rgba(15,10,35,0.98) 100%)',
            border: '1px solid rgba(180,120,255,0.2)',
          }}
        >
          {/* Premium top bar */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(180,120,255,0.6), transparent)' }}
          />
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div
                className="px-3 py-1 rounded-full text-xs font-semibold tracking-widest"
                style={{
                  background: 'linear-gradient(90deg, rgba(180,120,255,0.3), rgba(120,80,200,0.3))',
                  border: '1px solid rgba(180,120,255,0.3)',
                  color: 'rgba(220,180,255,1)',
                }}
              >
                LÍNEA PREMIUM
              </div>
            </div>
            <p className="text-white/50 text-xs text-center mb-6">
              Concentración superior · Mayor duración · Sin igual en calidad
            </p>

            {/* Primary premium */}
            <div className="mb-4">
              <p
                className="text-xs tracking-[0.2em] uppercase text-center mb-3"
                style={{ color: 'rgba(200,160,255,0.7)' }}
              >
                Tu premium ideal
              </p>
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{ border: '1px solid rgba(180,120,255,0.25)' }}
              >
                <PerfumeCard perfume={primaryPremium} isPrimary />
              </div>
            </div>

            {/* Alternative premiums */}
            {alternativesPremium.length > 0 && (
              <div>
                <p
                  className="text-xs tracking-[0.2em] uppercase text-center mb-3"
                  style={{ color: 'rgba(200,160,255,0.5)' }}
                >
                  Más opciones premium
                </p>
                <div className="flex flex-col gap-3">
                  {alternativesPremium.map((p) => (
                    <PerfumeCard key={p.id} perfume={p} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Share card */}
        <div
          ref={shareRef}
          className="relative rounded-3xl p-6 mb-6 text-center overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(22,37,82,0.9) 0%, rgba(10,14,26,0.95) 100%)',
            border: '1px solid rgba(56,189,248,0.2)',
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
          <p className="text-white/30 text-xs uppercase tracking-[0.2em] mb-2">
            Compartí tu esencia
          </p>
          <h3 className="font-heading text-2xl text-white font-light mb-1">
            Mi ADN Olfativo
          </h3>
          <p className="text-sky-300 text-sm mb-4">{profile.name}</p>
          <div className="flex justify-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-3xl font-heading text-white font-semibold">
                {compatibilityPct}%
              </div>
              <div className="text-white/30 text-xs">Compatibilidad</div>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <div className="font-heading text-lg text-sky-300 font-semibold">
                {primary.name}
              </div>
              <div className="text-white/30 text-xs">Inspiración ideal</div>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <div
                className="font-heading text-lg font-semibold"
                style={{ color: 'rgba(200,160,255,1)' }}
              >
                {primaryPremium.name}
              </div>
              <div className="text-white/30 text-xs">Premium ideal</div>
            </div>
          </div>
          <p className="text-white/25 text-xs mb-4 italic">
            &quot;Encontrar un perfume no es elegir un aroma. Es descubrir una parte de vos.&quot;
          </p>
          <p className="text-sky-400/40 text-xs tracking-wider">ÍNDIGO · Descubrí tu esencia</p>
        </div>

        {/* Share button + expandable menu */}
        <div className="relative mb-4">
          <button
            onClick={handleShare}
            className="w-full py-4 rounded-2xl text-white font-semibold text-base tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, rgba(45,93,180,0.7) 0%, rgba(56,189,248,0.4) 100%)',
              border: '1px solid rgba(56,189,248,0.4)',
              boxShadow: '0 4px 20px rgba(45,93,180,0.25)',
            }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Compartir mi experiencia
          </button>

          {/* Share options dropdown */}
          {shareMenuOpen && (
            <div
              className="absolute bottom-full left-0 right-0 mb-2 rounded-2xl overflow-hidden z-20"
              style={{
                background: 'rgba(13,21,41,0.97)',
                border: '1px solid rgba(56,189,248,0.2)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 -8px 32px rgba(0,0,0,0.4)',
              }}
            >
              {[
                {
                  label: 'Compartir por WhatsApp',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-green-400"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  ),
                  action: shareViaWhatsApp,
                },
                {
                  label: 'Compartir en Facebook',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-blue-400"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  ),
                  action: shareViaFacebook,
                },
                {
                  label: 'Compartir por Email',
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  ),
                  action: shareViaEmail,
                },
                {
                  label: 'Copiar enlace',
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                  ),
                  action: copyLink,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="w-full flex items-center gap-3 px-5 py-4 text-white text-sm font-medium hover:bg-white/5 transition-colors border-b last:border-b-0"
                  style={{ borderColor: 'rgba(56,189,248,0.1)' }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Instagram + Comunidad */}
        <div className="flex flex-col gap-3 mb-8">
          <a
            href="https://www.instagram.com/franco.indigo.arbell?igsh=MTAyN2hrZDY0aHFsdg=="
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleInstagram()}
            className="w-full py-4 rounded-2xl text-white font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            style={{
              background: 'linear-gradient(135deg, rgba(131,58,180,0.5), rgba(253,29,29,0.4), rgba(252,176,69,0.4))',
              border: '1px solid rgba(253,29,29,0.3)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-pink-300" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Instagram Oficial
          </a>

          <a
            href="https://whatsapp.com/channel/0029VbCEq9L90x2sqrD2pX24"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleCommunity()}
            className="w-full py-4 rounded-2xl text-white font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            style={{
              background: 'linear-gradient(135deg, rgba(18,140,126,0.5), rgba(37,211,102,0.35))',
              border: '1px solid rgba(37,211,102,0.3)',
            }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-green-400" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Comunidad AROMAS Y ALGO MÁS | FRANCO CORNEJO - EXPERTO ARBELL
          </a>
        </div>

        {/* Restart */}
        <button
          onClick={resetQuiz}
          className="w-full py-3 text-white/25 text-sm hover:text-white/50 transition-colors"
        >
          Empezar de nuevo
        </button>
      </div>
    </div>
  )
}
