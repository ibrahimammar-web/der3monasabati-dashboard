import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ORDER_STATUS, PAYMENT_STATUS } from '@/lib/constants'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Phone, Mail, Building, MapPin, Calendar, Package } from 'lucide-react'
import { WhatsAppButton } from '@/components/shared/whatsapp-button'
import { Button } from '@/components/ui/button'
import { getTelLink, cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { PaymentLinkDialog } from '@/components/orders/payment-link-dialog'

interface OrderDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !order) {
    notFound()
  }

  // Get order items
  const { data: items } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', id)
    .order('sort_order')

  // Get payment links
  const { data: paymentLinks } = await supabase
    .from('payment_links')
    .select('*')
    .eq('order_id', id)
    .order('created_at', { ascending: false })

  // Get payment transactions
  const { data: transactions } = await supabase
    .from('payment_transactions')
    .select('*')
    .eq('order_id', id)
    .order('paid_at', { ascending: false })

  const statusInfo = ORDER_STATUS[order.status]
const paymentInfo = PAYMENT_STATUS[order.payment_status]

if (!statusInfo || !paymentInfo) {
  notFound()
}



  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{order.customer_name}</h1>
            <Badge className={cn('text-white', statusInfo.color)}>
              {statusInfo.label}
            </Badge>
            <Badge className={cn('text-white', paymentInfo.color)}>
              {paymentInfo.label}
            </Badge>
          </div>
          <p className="text-gray-500 font-mono">{order.order_number}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href={getTelLink(order.phone)}>
              <Phone className="h-4 w-4" />
              اتصال
            </a>
          </Button>
          <WhatsAppButton phone={order.phone} />
          {order.payment_status !== 'paid' && (
            <PaymentLinkDialog
              orderId={order.id}
              orderNumber={order.order_number}
              totalAmount={Number(order.total_amount)}
              customerPhone={order.phone}
            />
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle>معلومات العميل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span>{order.phone}</span>
              </div>
              {order.email && (
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span>{order.email}</span>
                </div>
              )}
              {order.company_name && (
                <div className="flex items-center gap-3">
                  <Building className="h-4 w-4 text-gray-400" />
                  <span>{order.company_name}</span>
                </div>
              )}
              {order.delivery_address && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                  <span>{order.delivery_address}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>المنتجات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {items && items.length > 0 ? (
                  items.map((item) => (
                    <div key={item.id} className="flex items-start justify-between pb-4 border-b last:border-0 last:pb-0">
                      <div className="flex-1">
                        <h4 className="font-medium">{item.product_name}</h4>
                        <p className="text-sm text-gray-600">
                          الكمية: {item.quantity} × {formatCurrency(Number(item.unit_price))}
                        </p>
                        {item.customization_notes && (
                          <p className="text-sm text-gray-500 mt-1">
                            📝 {item.customization_notes}
                          </p>
                        )}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">{formatCurrency(Number(item.line_total))}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-4">لا توجد منتجات</p>
                )}

                <Separator className="my-4" />

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">المجموع الفرعي</span>
                    <span>{formatCurrency(Number(order.subtotal))}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">ضريبة القيمة المضافة (15%)</span>
                    <span>{formatCurrency(Number(order.vat_amount))}</span>
                  </div>
                  {Number(order.discount_amount) > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>الخصم</span>
                      <span>- {formatCurrency(Number(order.discount_amount))}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>الإجمالي</span>
                    <span>{formatCurrency(Number(order.total_amount))}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          {transactions && transactions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>سجل الدفعات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{formatCurrency(Number(transaction.amount))}</p>
                        <p className="text-sm text-gray-600">
                          {transaction.payment_method === 'cash' && 'نقدي'}
                          {transaction.payment_method === 'bank_transfer' && 'تحويل بنكي'}
                          {transaction.payment_method === 'stc_pay' && 'STC Pay'}
                          {transaction.payment_method === 'card' && 'بطاقة'}
                          {transaction.payment_method === 'apple_pay' && 'Apple Pay'}
                          {transaction.payment_method === 'tabby' && 'تابي'}
                          {transaction.payment_method === 'tamara' && 'تمارا'}
                        </p>
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-500">
                          {formatDateTime(transaction.paid_at)}
                        </p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {transaction.status === 'completed' ? 'مكتمل' : transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">الدفع</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">المبلغ الإجمالي</p>
                <p className="font-bold text-lg">{formatCurrency(Number(order.total_amount))}</p>
              </div>
              <Separator />
              <div>
                <p className="text-gray-500">المدفوع</p>
                <p className="font-semibold text-green-600">
                  {formatCurrency(Number(order.amount_paid))}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-gray-500">المتبقي</p>
                <p className="font-semibold text-orange-600">
                  {formatCurrency(Number(order.total_amount) - Number(order.amount_paid))}
                </p>
              </div>

              {paymentLinks && paymentLinks.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <p className="text-gray-500 mb-2">روابط الدفع</p>
                    {paymentLinks.map((link) => (
                      <div key={link.id} className="p-2 bg-gray-50 rounded text-xs mb-2">
                        <p className="font-medium">
                          {link.status === 'paid' ? '✅ مدفوع' : '⏳ قيد الانتظار'}
                        </p>
                        <p className="text-gray-600">
                          {formatCurrency(Number(link.amount))}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">معلومات إضافية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {order.delivery_deadline && (
                <>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-500">موعد التسليم</p>
                      <p className="font-medium">
                        {new Date(order.delivery_deadline).toLocaleDateString('ar-SA')}
                      </p>
                    </div>
                  </div>
                  <Separator />
                </>
              )}
              {order.event_type && (
                <>
                  <div>
                    <p className="text-gray-500">نوع المناسبة</p>
                    <p className="font-medium">
                      {order.event_type === 'graduation' && '🎓 تخريج'}
                      {order.event_type === 'corporate' && '🏢 مناسبات شركات'}
                      {order.event_type === 'national_day' && '🇸🇦 اليوم الوطني'}
                      {order.event_type === 'wedding' && '💍 زواج'}
                      {order.event_type === 'ramadan' && '🌙 رمضان'}
                      {order.event_type === 'other' && 'أخرى'}
                    </p>
                  </div>
                  <Separator />
                </>
              )}
              <div>
                <p className="text-gray-500">تاريخ الإنشاء</p>
                <p className="font-medium">{formatDateTime(order.created_at)}</p>
              </div>
              {order.confirmed_at && (
                <>
                  <Separator />
                  <div>
                    <p className="text-gray-500">تاريخ التأكيد</p>
                    <p className="font-medium">{formatDateTime(order.confirmed_at)}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
