import { createClient } from '@/lib/supabase/server'
import { AdminDashboard } from '@/components/admin/admin-dashboard'
import { redirect } from 'next/navigation'

export const metadata = {
  title: 'Admin — ÍNDIGO',
  robots: { index: false, follow: false },
}

async function getAdminData() {
  const supabase = await createClient()

  const [statsRes, profilesRes, perfumesRes, recentRes] = await Promise.all([
    supabase.from('admin_stats').select('*').single(),
    supabase.from('profile_distribution').select('*'),
    supabase.from('perfume_distribution').select('*'),
    supabase
      .from('quiz_results')
      .select(
        'profile_name, primary_recommendation, compatibility_pct, created_at'
      )
      .order('created_at', { ascending: false })
      .limit(10),
  ])

  return {
    stats: statsRes.data,
    profiles: profilesRes.data ?? [],
    perfumes: perfumesRes.data ?? [],
    recent: recentRes.data ?? [],
  }
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>
}) {
  const params = await searchParams
  // Simple key protection — replace with real auth in production
  const ADMIN_KEY = process.env.ADMIN_KEY ?? 'indigo2024'
  if (params.key !== ADMIN_KEY) {
    redirect('/')
  }

  const data = await getAdminData()

  return <AdminDashboard data={data} />
}
