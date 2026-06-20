'use client'

import { useState } from 'react'
import { useQuizStore } from '@/lib/store/quiz-store'
import type { LeadData } from '@/lib/store/quiz-store'

export function LeadCapture() {
  const { setLead, setLeadId, setStep, result, answers, setQuizResultId } = useQuizStore()
  const [form, setForm] = useState<LeadData>({
    nombre: '',
    email: '',
    whatsapp: '',
    ciudad: '',
    acepta_promociones: false,
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const saveLead = async (leadData: LeadData): Promise<string | null> => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      })
      const data = await res.json()
      return data.id ?? null
    } catch {
      return null
    }
  }

  const saveQuizResult = async (leadId: string | null): Promise<string | null> => {
    if (!result) return null
    try {
      const res = await fetch('/api/quiz-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_id: leadId,
          answers,
          profile_key: result.profile.key,
          profile_name: result.profile.name,
          profile_description: result.profile.description,
          scores: result.normalizedScores,
          primary_recommendation: result.primary.name,
          alternative_recommendations: result.alternatives.map((a) => a.name),
          compatibility_pct: result.compatibilityPct,
        }),
      })
      const data = await res.json()
      return data.id ?? null
    } catch {
      return null
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setLead(form)
    // Navigate immediately, save in background
    setStep('results')
    saveLead(form).then((leadId) => {
      if (leadId) {
        setLeadId(leadId)
        return saveQuizResult(leadId)
      }
      return saveQuizResult(null)
    }).then((quizId) => {
      if (quizId) setQuizResultId(quizId)
    }).catch(() => {})
  }

  const handleSkip = async () => {
    // Navigate immediately — fire-and-forget the save
    setStep('results')
    saveQuizResult(null).then((quizId) => {
      if (quizId) setQuizResultId(quizId)
    }).catch(() => {})
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(22,37,82,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-sky-400/70 text-xs tracking-[0.25em] uppercase mb-4">
            Casi listo
          </div>
          <h2 className="font-heading text-4xl text-white font-light mb-3">
            Tu perfil está listo
          </h2>
          <p className="text-white/50 text-sm leading-relaxed">
            Completá tus datos para recibir tu análisis personalizado y que Franco pueda acompañarte.
          </p>
          <p className="text-sky-400/60 text-xs mt-2">
            Todos los campos son opcionales
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'nombre', label: 'Tu nombre', placeholder: '¿Cómo te llamás?', type: 'text' },
            { name: 'email', label: 'Correo electrónico', placeholder: 'tu@email.com', type: 'email' },
            { name: 'whatsapp', label: 'WhatsApp', placeholder: '+54 9 11 0000-0000', type: 'tel' },
            { name: 'ciudad', label: 'Ciudad', placeholder: 'Jesús María, Córdoba...', type: 'text' },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sky-300/70 text-xs tracking-wide uppercase mb-2">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name as keyof LeadData] as string}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200 focus:border-sky-400/50"
                style={{
                  background: 'rgba(13,21,41,0.7)',
                  border: '1px solid rgba(56,189,248,0.15)',
                  backdropFilter: 'blur(12px)',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(56,189,248,0.4)'
                  e.currentTarget.style.boxShadow = '0 0 15px rgba(45,93,180,0.15)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(56,189,248,0.15)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>
          ))}

          {/* Consent checkbox */}
          <label className="flex items-start gap-3 cursor-pointer group mt-2">
            <div className="relative mt-0.5">
              <input
                type="checkbox"
                name="acepta_promociones"
                checked={form.acepta_promociones}
                onChange={handleChange}
                className="sr-only"
              />
              <div
                className="w-5 h-5 rounded-md border transition-all duration-200 flex items-center justify-center"
                style={{
                  borderColor: form.acepta_promociones
                    ? 'rgba(56,189,248,0.7)'
                    : 'rgba(56,189,248,0.2)',
                  background: form.acepta_promociones
                    ? 'rgba(45,93,180,0.5)'
                    : 'transparent',
                }}
              >
                {form.acepta_promociones && (
                  <svg className="w-3 h-3 text-sky-400" fill="currentColor" viewBox="0 0 12 12">
                    <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-white/50 text-xs leading-relaxed">
              Acepto recibir novedades, lanzamientos exclusivos y promociones de ÍNDIGO por WhatsApp o email.
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl text-white font-medium text-base mt-4 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
            style={{
              background: 'linear-gradient(135deg, #1e3a7a 0%, #2d5db4 50%, #38bdf8 100%)',
              boxShadow: '0 0 25px rgba(45,93,180,0.35)',
            }}
          >
            {loading ? 'Procesando...' : 'Ver mi ADN Olfativo'}
          </button>
        </form>

        {/* Skip */}
        <button
          onClick={handleSkip}
          disabled={loading}
          className="w-full mt-4 py-4 rounded-2xl text-white font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-40"
          style={{
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
          }}
        >
          Prefiero continuar sin registrarme
        </button>
      </div>
    </div>
  )
}
