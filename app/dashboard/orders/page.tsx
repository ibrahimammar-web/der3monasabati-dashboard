import { createClient } from '@/lib/supabase/server'
import { PipelineColumn } from '@/components/orders/pipeline-column'
import { Button } from '@/components/ui/button'
import { Plus, LayoutList, LayoutGrid } from 'lucide-react'
import Link from 'next/link'
import { OrderCard } from '@/components/orders/order-card'
import { EmptyState } from '@/components/shared/empty-state'
import { Database } from '@/types/database.types'

type OrderStatus = Database['public']['Enums']['order_status']

interface OrdersPageProps {
  searchParams: Promise<{ view?: string }>
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const supabase = await createClient()
  const params = await searchParams
  const view = params.view || 'pipeline'

  const { data: orders, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg">
        حدث خطأ أثناء تحميل الطلبات
      </div>
    )
  }

  // Group orders by status for pipeline view with proper typing
  const ordersByStatus: Record<OrderStatus, typeof orders> = {
    new: orders?.filter((o) => o.status === 'new') || [],
    quoted: orders?.filter((o) => o.status === 'quoted') || [],
    confirmed: orders?.filter((o) => o.status === 'confirmed') || [],
    in_production: orders?.filter((o) => o.status === 'in_production') || [],
    ready: orders?.filter((o) => o.status === 'ready') || [],
    delivered: orders?.filter((o) => o.status === 'delivered') || [],
    cancelled: orders?.filter((o) => o.status === 'cancelled') || [],
  }

  const pipelineStatuses: OrderStatus[] = ['new', 'quoted', 'confirmed', 'in_production', 'ready', 'delivered']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الطلبات</h1>
        <div className="flex gap-2">
          <div className="flex gap-1 border rounded-lg p-1">
            <Link
              href="/dashboard/orders?view=pipeline"
              className={`p-2 rounded ${
                view === 'pipeline' ? 'bg-primary text-white' : 'hover:bg-gray-100'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard/orders?view=list"
              className={`p-2 rounded ${
                view === 'list' ? 'bg-primary text-white' : 'hover:bg-gray-100'
              }`}
            >
              <LayoutList className="h-4 w-4" />
            </Link>
          </div>
          <Button asChild>
            <Link href="/dashboard/orders/new">
              <Plus className="h-4 w-4" />
              طلب جديد
            </Link>
          </Button>
        </div>
      </div>

      {!orders || orders.length === 0 ? (
        <EmptyState
          icon={<Plus className="h-12 w-12" />}
          title="لا توجد طلبات"
          description="لم يتم إنشاء أي طلبات بعد"
          action={
            <Button asChild>
              <Link href="/dashboard/orders/new">
                <Plus className="h-4 w-4" />
                إنشاء أول طلب
              </Link>
            </Button>
          }
        />
      ) : view === 'pipeline' ? (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {pipelineStatuses.map((status) => (
              <PipelineColumn key={status} status={status} orders={ordersByStatus[status]} />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
