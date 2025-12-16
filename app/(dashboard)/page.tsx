import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { DollarSign, Users, ShoppingCart, Clock } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const supabase = await createClient()

  // Get today's stats
  const today = new Date().toISOString().split('T')[0]

  const { count: leadsToday } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today)

  const { count: ordersToday } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', today)

  const { data: revenueData } = await supabase
    .from('orders')
    .select('amount_paid')
    .gte('paid_at', today)

  const revenueToday = revenueData?.reduce((sum, order) => sum + Number(order.amount_paid), 0) || 0

  const { count: newLeads } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new')

  const { count: pendingPayments } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .in('payment_status', ['unpaid', 'partial'])

  const { data: pendingPaymentsData } = await supabase
    .from('orders')
    .select('total_amount, amount_paid')
    .in('payment_status', ['unpaid', 'partial'])

  const pendingAmount = pendingPaymentsData?.reduce(
    (sum, order) => sum + (Number(order.total_amount) - Number(order.amount_paid)),
    0
  ) || 0

  // Recent leads
  const { data: recentLeads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  // Recent orders
  const { data: recentOrders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  const stats = [
    {
      title: 'إيرادات اليوم',
      value: formatCurrency(revenueToday),
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'طلبات اليوم',
      value: ordersToday || 0,
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'استفسارات جديدة',
      value: newLeads || 0,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      link: '/dashboard/leads',
    },
    {
      title: 'مدفوعات معلقة',
      value: formatCurrency(pendingAmount),
      subtitle: `${pendingPayments || 0} طلب`,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الرئيسية</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const content = (
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.subtitle && (
                  <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                )}
              </CardContent>
            </Card>
          )

          return stat.link ? (
            <Link key={stat.title} href={stat.link}>
              {content}
            </Link>
          ) : (
            <div key={stat.title}>{content}</div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Leads */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>استفسارات حديثة</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/leads">عرض الكل</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentLeads && recentLeads.length > 0 ? (
              <div className="space-y-3">
                {recentLeads.map((lead) => (
                  <Link
                    key={lead.id}
                    href={`/dashboard/leads/${lead.id}`}
                    className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{lead.customer_name}</p>
                        <p className="text-sm text-gray-500">{lead.phone}</p>
                        {lead.product_interest && (
                          <p className="text-sm text-gray-600 mt-1">
                            {lead.product_interest}
                          </p>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(lead.created_at).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">
                لا توجد استفسارات حديثة
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>طلبات حديثة</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/orders">عرض الكل</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentOrders && recentOrders.length > 0 ? (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <Link
                    key={order.id}
                    href={`/dashboard/orders/${order.id}`}
                    className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{order.customer_name}</p>
                        <p className="text-sm text-gray-600">
                          {formatCurrency(Number(order.total_amount))}
                        </p>
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-400">
                          {order.order_number}
                        </p>
                        <span className="text-xs text-gray-500">
                          {new Date(order.created_at).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-4">
                لا توجد طلبات حديثة
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
