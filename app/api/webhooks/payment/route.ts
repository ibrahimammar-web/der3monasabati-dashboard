import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const payload = await request.json()

    // Verify webhook signature (important for production!)
    const signature = request.headers.get('x-moyasar-signature') // or x-tap-signature, etc.
    
    // TODO: Verify signature using webhook secret
    // const isValid = verifyWebhookSignature(payload, signature, process.env.PAYMENT_WEBHOOK_SECRET)
    // if (!isValid) {
    //   return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
    // }

    // Parse payment data (adjust based on your provider)
    const {
      id: externalPaymentId,
      status,
      amount,
      metadata,
    } = payload

    if (status === 'paid' || status === 'succeeded') {
      // Find payment link
      const { data: paymentLink } = await supabase
        .from('payment_links')
        .select('*')
        .eq('external_payment_id', externalPaymentId)
        .single()

      if (!paymentLink) {
        console.error('Payment link not found:', externalPaymentId)
        return NextResponse.json({ error: 'Payment link not found' }, { status: 404 })
      }

      // Update payment link status
      await supabase
        .from('payment_links')
        .update({
          status: 'paid',
          paid_at: new Date().toISOString(),
          transaction_id: payload.id || externalPaymentId,
        })
        .eq('id', paymentLink.id)

      // Create payment transaction record
      await supabase
        .from('payment_transactions')
        .insert({
          order_id: paymentLink.order_id,
          payment_link_id: paymentLink.id,
          transaction_id: externalPaymentId,
          amount: amount / 100, // Convert from halalas to SAR
          payment_method: payload.source?.type || 'card',
          status: 'completed',
          provider: paymentLink.provider,
          provider_response: payload,
          paid_at: new Date().toISOString(),
        })

      // Update order payment status
      const { data: order } = await supabase
        .from('orders')
        .select('amount_paid, total_amount')
        .eq('id', paymentLink.order_id)
        .single()

      if (order) {
        const newAmountPaid = Number(order.amount_paid) + (amount / 100)
        
        await supabase
          .from('orders')
          .update({
            amount_paid: newAmountPaid,
            // payment_status will be auto-updated by trigger
          })
          .eq('id', paymentLink.order_id)

        // Log activity
        await supabase
          .from('activity_log')
          .insert({
            entity_type: 'order',
            entity_id: paymentLink.order_id,
            activity_type: 'payment_received',
            description: `تم استلام دفعة بقيمة ${(amount / 100).toFixed(2)} ر.س`,
            metadata: { transaction_id: externalPaymentId },
          })
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Payment webhook error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
