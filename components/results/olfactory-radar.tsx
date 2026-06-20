'use client'

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'
import type { Scores } from '@/lib/engine/recommendation'

interface Props {
  scores: Scores
}

const LABELS: { key: keyof Scores; label: string }[] = [
  { key: 'floral', label: 'Floral' },
  { key: 'oriental', label: 'Oriental' },
  { key: 'woody', label: 'Amaderado' },
  { key: 'gourmand', label: 'Gourmand' },
  { key: 'fresh', label: 'Fresco' },
  { key: 'citrus', label: 'Cítrico' },
]

export function OlfactoryRadar({ scores }: Props) {
  const data = LABELS.map(({ key, label }) => ({
    subject: label,
    value: scores[key],
    fullMark: 100,
  }))

  return (
    <div className="w-full max-w-xs mx-auto">
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid
            stroke="rgba(56,189,248,0.12)"
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={{
              fill: 'rgba(186,230,253,0.7)',
              fontSize: 11,
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          />
          <Radar
            name="Tu esencia"
            dataKey="value"
            stroke="rgba(56,189,248,0.8)"
            fill="rgba(45,93,180,0.25)"
            fillOpacity={1}
            strokeWidth={2}
            dot={{ fill: 'rgba(56,189,248,0.9)', r: 3, strokeWidth: 0 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
