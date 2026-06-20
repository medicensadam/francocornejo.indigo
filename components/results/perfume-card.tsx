'use client'

import Image from 'next/image'
import type { PerfumeProfile } from '@/lib/engine/recommendation'

interface Props {
  perfume: PerfumeProfile
  isPrimary?: boolean
  compatibility?: number
}

export function PerfumeCard({ perfume, isPrimary = false, compatibility }: Props) {
  return (
    <div
      className="relative overflow-hidden rounded-3xl transition-all duration-300 hover:scale-[1.02]"
      style={{
        background: isPrimary
          ? 'linear-gradient(135deg, rgba(22,37,82,0.95) 0%, rgba(13,25,58,0.98) 100%)'
          : 'rgba(13,21,41,0.7)',
        border: isPrimary
          ? '1px solid rgba(56,189,248,0.35)'
          : '1px solid rgba(56,189,248,0.1)',
        backdropFilter: 'blur(20px)',
        boxShadow: isPrimary
          ? '0 0 40px rgba(45,93,180,0.2), 0 8px 32px rgba(0,0,0,0.3)'
          : '0 4px 16px rgba(0,0,0,0.2)',
      }}
    >
      {isPrimary && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(56,189,248,0.6), transparent)',
          }}
        />
      )}

      <div className={`p-6 ${isPrimary ? 'sm:p-8' : ''}`}>
        {/* Top row */}
        <div className="flex gap-5 items-start mb-5">
          {/* Image */}
          <div
            className={`relative flex-shrink-0 rounded-2xl overflow-hidden bg-[rgba(13,21,41,0.8)] ${isPrimary ? 'w-24 h-24 sm:w-32 sm:h-32' : 'w-20 h-20'}`}
          >
            <Image
              src={perfume.image}
              alt={perfume.name}
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {isPrimary && compatibility !== undefined && (
              <div className="mb-2">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium text-sky-300 tracking-wide"
                  style={{
                    background: 'rgba(45,93,180,0.3)',
                    border: '1px solid rgba(56,189,248,0.2)',
                  }}
                >
                  {compatibility}% compatible
                </span>
              </div>
            )}
            <h3
              className={`font-heading text-white font-semibold mb-1 ${isPrimary ? 'text-2xl sm:text-3xl' : 'text-xl'}`}
            >
              {perfume.name}
            </h3>
            <p className="text-sky-400/80 text-xs tracking-wide mb-2">
              {perfume.brand} &nbsp;·&nbsp; {perfume.family}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {[perfume.intensityLabel, perfume.bestMoment].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded-full text-white/50"
                  style={{
                    background: 'rgba(56,189,248,0.07)',
                    border: '1px solid rgba(56,189,248,0.1)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          {isPrimary ? perfume.description : perfume.shortDescription}
        </p>

        {/* Intensity dots */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-white/30 text-xs">Intensidad</span>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background:
                    i < perfume.intensity
                      ? 'rgba(56,189,248,0.8)'
                      : 'rgba(56,189,248,0.15)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Style */}
        <p className="text-sky-300/60 text-xs italic">{perfume.style}</p>

        {isPrimary && perfume.inspiration && (
          <p className="mt-3 text-white/25 text-xs italic">
            {perfume.inspiration}
          </p>
        )}
      </div>
    </div>
  )
}
