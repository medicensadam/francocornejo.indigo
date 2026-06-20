import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      lead_id,
      answers,
      profile_key,
      profile_name,
      profile_description,
      scores,
      primary_recommendation,
      alternative_recommendations,
      compatibility_pct,
    } = body

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('quiz_results')
      .insert({
        lead_id,
        answers,
        profile_key,
        profile_name,
        profile_description,
        scores,
        primary_recommendation,
        alternative_recommendations,
        compatibility_pct,
      })
      .select('id')
      .single()

    if (error) {
      console.error('[ÍNDIGO] quiz_results insert error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ id: data.id })
  } catch (err) {
    console.error('[ÍNDIGO] quiz-results route error:', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, ...updates } = body

    if (!id) return NextResponse.json({ error: 'ID requerido' }, { status: 400 })

    const supabase = await createClient()

    const { error } = await supabase
      .from('quiz_results')
      .update(updates)
      .eq('id', id)

    if (error) {
      console.error('[ÍNDIGO] quiz_results update error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[ÍNDIGO] quiz-results PATCH error:', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
