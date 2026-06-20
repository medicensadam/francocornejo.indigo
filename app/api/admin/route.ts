import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const [statsRes, profilesRes, perfumesRes, recentRes] = await Promise.all([
      supabase.from('admin_stats').select('*').single(),
      supabase.from('profile_distribution').select('*'),
      supabase.from('perfume_distribution').select('*'),
      supabase
        .from('quiz_results')
        .select('profile_name, primary_recommendation, compatibility_pct, created_at')
        .order('created_at', { ascending: false })
        .limit(10),
    ])

    return NextResponse.json({
      stats: statsRes.data,
      profiles: profilesRes.data,
      perfumes: perfumesRes.data,
      recent: recentRes.data,
    })
  } catch (err) {
    console.error('[ÍNDIGO] admin route error:', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
