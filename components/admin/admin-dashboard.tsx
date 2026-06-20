'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

interface AdminData {
  stats: {
    total_quizzes: number
    email_captures: number
    whatsapp_leads: number
    whatsapp_clicks: number
    community_joins: number
    shares: number
  } | null
  profiles: { profile_key: string; profile_name: string; total: number }[]
  perfumes: { primary_recommendation: string; total: number }[]
  recent: {
    profile_name: string
    primary_recommendation: string
    compatibility_pct: number
    created_at: string
  }[]
}

const COLORS = ['#2d5db4', '#38bdf8', '#7dd3fc', '#d4af6e', '#bae6fd', '#1e3a7a']

function StatCard({
  label,
  value,
  sub,
}: {
  label: string
  value: number | string
  sub?: string
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: 'rgba(13,21,41,0.8)',
        border: '1px solid rgba(56,189,248,0.12)',
      }}
    >
      <p className="text-white/40 text-xs tracking-[0.15em] uppercase mb-2">{label}</p>
      <p className="font-heading text-3xl text-white font-semibold">{value}</p>
      {sub && <p className="text-sky-400/50 text-xs mt-1">{sub}</p>}
    </div>
  )
}

export function AdminDashboard({ data }: { data: AdminData }) {
  const { stats, profiles, perfumes, recent } = data

  const whatsappRate =
    stats && stats.total_quizzes > 0
      ? Math.round((Number(stats.whatsapp_clicks) / Number(stats.total_quizzes)) * 100)
      : 0

  const emailRate =
    stats && stats.total_quizzes > 0
      ? Math.round((Number(stats.email_captures) / Number(stats.total_quizzes)) * 100)
      : 0

  return (
    <div
      className="min-h-screen p-6"
      style={{ background: '#0a0e1a' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-4xl text-white font-light">
              Panel de{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #bae6fd, #38bdf8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Control
              </span>
            </h1>
            <p className="text-white/30 text-sm mt-1">ÍNDIGO · Distribuidora Arbell</p>
          </div>
          <div
            className="px-4 py-2 rounded-full text-xs text-sky-400 tracking-wide"
            style={{
              background: 'rgba(45,93,180,0.15)',
              border: '1px solid rgba(56,189,248,0.2)',
            }}
          >
            En vivo
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            label="Quizzes totales"
            value={Number(stats?.total_quizzes ?? 0)}
          />
          <StatCard
            label="Emails capturados"
            value={Number(stats?.email_captures ?? 0)}
            sub={`${emailRate}% conversión`}
          />
          <StatCard
            label="Leads WhatsApp"
            value={Number(stats?.whatsapp_leads ?? 0)}
          />
          <StatCard
            label="Clicks WhatsApp"
            value={Number(stats?.whatsapp_clicks ?? 0)}
            sub={`${whatsappRate}% del total`}
          />
          <StatCard
            label="Uniones comunidad"
            value={Number(stats?.community_joins ?? 0)}
          />
          <StatCard
            label="Compartidos"
            value={Number(stats?.shares ?? 0)}
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Profiles chart */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(13,21,41,0.8)',
              border: '1px solid rgba(56,189,248,0.12)',
            }}
          >
            <h3 className="font-heading text-lg text-white font-light mb-5">
              Perfiles más comunes
            </h3>
            {profiles.length === 0 ? (
              <p className="text-white/30 text-sm text-center py-8">
                Sin datos todavía
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={profiles} barSize={20}>
                  <XAxis
                    dataKey="profile_name"
                    tick={{ fill: 'rgba(186,230,253,0.5)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'rgba(186,230,253,0.3)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#0d1529',
                      border: '1px solid rgba(56,189,248,0.2)',
                      borderRadius: '12px',
                      color: '#f0f4ff',
                      fontSize: '12px',
                    }}
                    cursor={{ fill: 'rgba(56,189,248,0.05)' }}
                  />
                  <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                    {profiles.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Perfumes chart */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(13,21,41,0.8)',
              border: '1px solid rgba(56,189,248,0.12)',
            }}
          >
            <h3 className="font-heading text-lg text-white font-light mb-5">
              Fragancias más recomendadas
            </h3>
            {perfumes.length === 0 ? (
              <p className="text-white/30 text-sm text-center py-8">
                Sin datos todavía
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={perfumes} barSize={20}>
                  <XAxis
                    dataKey="primary_recommendation"
                    tick={{ fill: 'rgba(186,230,253,0.5)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'rgba(186,230,253,0.3)', fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: '#0d1529',
                      border: '1px solid rgba(56,189,248,0.2)',
                      borderRadius: '12px',
                      color: '#f0f4ff',
                      fontSize: '12px',
                    }}
                    cursor={{ fill: 'rgba(56,189,248,0.05)' }}
                  />
                  <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                    {perfumes.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent results table */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: 'rgba(13,21,41,0.8)',
            border: '1px solid rgba(56,189,248,0.12)',
          }}
        >
          <h3 className="font-heading text-lg text-white font-light mb-5">
            Actividad reciente
          </h3>
          {recent.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-8">
              Sin actividad todavía. Los resultados aparecerán aquí en tiempo real.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    {['Perfil', 'Fragancia', 'Compatibilidad', 'Fecha'].map(
                      (h) => (
                        <th
                          key={h}
                          className="pb-3 text-left text-xs text-white/25 tracking-[0.15em] uppercase font-normal"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recent.map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 pr-4 text-white/70 text-sm">
                        {row.profile_name}
                      </td>
                      <td className="py-3 pr-4 text-sky-300/70 text-sm">
                        {row.primary_recommendation}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full text-sky-300"
                          style={{
                            background: 'rgba(45,93,180,0.2)',
                            border: '1px solid rgba(56,189,248,0.15)',
                          }}
                        >
                          {row.compatibility_pct}%
                        </span>
                      </td>
                      <td className="py-3 text-white/25 text-xs">
                        {new Date(row.created_at).toLocaleDateString('es-AR', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-center text-white/15 text-xs mt-8">
          ÍNDIGO Admin · Acceso restringido
        </p>
      </div>
    </div>
  )
}
