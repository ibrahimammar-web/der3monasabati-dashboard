import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ORDER_STATUS, PAYMENT_STATUS } from '@/lib/constants'
import { formatCurrency, getTimeAgo } from '@/lib/utils'
import { Database } from '@/types/database.types'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

type Order = Database['public']['Tables']['orders']['Row']

interface OrderCardProps {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
  const statusInfo = ORDER_STATUS[order.status]
  const paymentInfo = PAYMENT_STATUS[order.payment_status]

  if (!statusInfo || !paymentInfo) {
    return null
  }

  return (
    <Link href={`/dashboard/orders/${order.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-sm text-gray-500">
                  {order.order_number}
                </span>
                <Badge className={cn('text-white text-xs', statusInfo.color)}>
                  {statusInfo.label}
                </Badge>
              </div>
              <h3 className="font-semibold">{order.customer_name}</h3>
              <p className="text-sm text-gray-600">{order.phone}</p>
            </div>
            <div className="text-left">
              <p className="font-bold text-lg">
                {formatCurrency(Number(order.total_amount))}
              </p>
              <Badge
                variant="outline"
                className={cn('text-xs mt-1', paymentInfo.color, 'text-white')}
              >
                {paymentInfo.label}
              </Badge>
            </div>
          </div>

          {order.delivery_deadline && (
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Clock className="h-3 w-3" />
              <span>
                التسليم: {new Date(order.delivery_deadline).toLocaleDateString('ar-SA')}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t text-xs text-gray-500">
            <span>{getTimeAgo(order.created_at)}</span>
            {order.event_type && (
              <span>
                {order.event_type === 'graduation' && '🎓 تخريج'}
                {order.event_type === 'corporate' && '🏢 شركات'}
                {order.event_type === 'national_day' && '🇸🇦 يوم وطني'}
                {order.event_type === 'wedding' && '💍 زواج'}
                {order.event_type === 'ramadan' && '🌙 رمضان'}
                {order.event_type === 'other' && 'أخرى'}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
