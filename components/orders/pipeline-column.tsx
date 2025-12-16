import { OrderCard } from './order-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ORDER_STATUS } from '@/lib/constants'
import { Database } from '@/types/database.types'
import { cn } from '@/lib/utils'

type Order = Database['public']['Tables']['orders']['Row']
type OrderStatus = Database['public']['Enums']['order_status']

interface PipelineColumnProps {
  status: OrderStatus
  orders: Order[]
}

export function PipelineColumn({ status, orders }: PipelineColumnProps) {
  const statusInfo = ORDER_STATUS[status]

  if (!statusInfo) {
    return null
  }

  return (
    <div className="shrink-0 w-80">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <div className={cn('h-3 w-3 rounded-full', statusInfo.color)} />
              {statusInfo.label}
            </CardTitle>
            <Badge variant="secondary" className="text-xs">
              {orders.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto">
          {orders.length > 0 ? (
            orders.map((order) => <OrderCard key={order.id} order={order} />)
          ) : (
            <p className="text-center text-sm text-gray-500 py-8">
              لا توجد طلبات
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
