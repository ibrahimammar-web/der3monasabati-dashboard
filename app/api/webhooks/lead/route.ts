import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Verify webhook token
    const token = request.headers.get('x-webhook-token')
    if (token !== process.env.NEXT_PUBLIC_WEBHOOK_TOKEN) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = await createClient()
    const data = await request.json()

    const {
      customer_name,
      phone,
      email,
      company_name,
      product_interest,
      quantity_estimate,
      message,
      event_type,
      landing_page_url,
      utm_source,
      utm_medium,
      utm_campaign,
      referrer_url,
    } = data

    // Create lead
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        customer_name,
        phone,
        email,
        company_name,
        source: utm_medium === 'whatsapp' ? 'whatsapp' : 'landing_page',
        product_interest,
        quantity_estimate,
        message,
        event_type,
        status: 'new',
        landing_page_url,
        utm_source,
        utm_medium,
        utm_campaign,
        referrer_url,
      })
      .select()
      .single()

    if (error) {
      console.error('Lead creation error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to create lead' },
        { status: 500 }
      )
    }

    // Log activity
    await supabase
      .from('activity_log')
      .insert({
        entity_type: 'lead',
        entity_id: lead.id,
        activity_type: 'lead_created',
        description: `تم إنشاء استفسار جديد من ${utm_medium === 'whatsapp' ? 'واتساب' : 'الموقع الإلكتروني'}`,
      })

    return NextResponse.json({
      success: true,
      inquiry_id: lead.id,
      inquiry_number: lead.lead_number,
    })
  } catch (error) {
    console.error('Lead webhook error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
