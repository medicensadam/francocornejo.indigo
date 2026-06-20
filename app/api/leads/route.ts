import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nombre, email, whatsapp, ciudad, acepta_promociones } = body

    const supabase = await createClient()

    const { data, error } = await supabase
      .from('leads')
      .insert({ nombre, email, whatsapp, ciudad, acepta_promociones })
      .select('id')
      .single()

    if (error) {
      console.error('[ÍNDIGO] leads insert error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ id: data.id })
  } catch (err) {
    console.error('[ÍNDIGO] leads route error:', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
