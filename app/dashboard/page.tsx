import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { count: totalLeads } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })

  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الرئيسية</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('ar-SA')}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              إجمالي الاستفسارات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              إجمالي الطلبات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-gray-600">
              الإجراءات السريعة
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link 
              href="/dashboard/leads" 
              className="block text-sm text-blue-600 hover:underline"
            >
              → عرض الاستفسارات
            </Link>
            <Link 
              href="/dashboard/orders" 
              className="block text-sm text-blue-600 hover:underline"
            >
              → عرض الطلبات
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>مرحباً بك في لوحة التحكم</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            نظام إدارة الطلبات والاستفسارات للهدايا والتذكارات
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
