import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { orderId, amount } = await request.json()

    // Validate input
    if (!orderId || !amount || amount <= 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid input' },
        { status: 400 }
      )
    }

    // Get order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single()

    if (orderError || !order) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      )
    }

    // In production, integrate with Moyasar/Tap/HyperPay here
    // For MVP, we'll create a mock payment link

    const mockPaymentId = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const mockPaymentUrl = `${process.env.NEXT_PUBLIC_APP_URL}/payment/${mockPaymentId}`

    // Save payment link to database
    const { data: paymentLink, error: linkError } = await supabase
      .from('payment_links')
      .insert({
        order_id: orderId,
        provider: 'moyasar', // or 'tap', 'hyperpay'
        external_payment_id: mockPaymentId,
        payment_url: mockPaymentUrl,
        amount: amount,
        currency: 'SAR',
        description: `Payment for order ${order.order_number}`,
        status: 'pending',
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
      })
      .select()
      .single()

    if (linkError) {
      return NextResponse.json(
        { success: false, error: 'Failed to create payment link' },
        { status: 500 }
      )
    }

    /*
    // PRODUCTION INTEGRATION EXAMPLE (Moyasar):
    
    const moyasarResponse = await fetch('https://api.moyasar.com/v1/payments', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(process.env.MOYASAR_API_KEY + ':').toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amount * 100, // Convert to halalas
        currency: 'SAR',
        description: `Payment for order ${order.order_number}`,
        callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/payment`,
        source: {
          type: 'creditcard',
        },
        metadata: {
          order_id: orderId,
          order_number: order.order_number,
        },
      }),
    })

    const moyasarData = await moyasarResponse.json()
    
    // Save to database with real payment ID and URL
    */

    return NextResponse.json({
      success: true,
      paymentUrl: paymentLink.payment_url,
      paymentId: paymentLink.id,
    })
  } catch (error) {
    console.error('Payment link creation error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
