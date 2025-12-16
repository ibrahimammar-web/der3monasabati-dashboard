import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/leads/status-badge'
import { Button } from '@/components/ui/button'
import { WhatsAppButton } from '@/components/shared/whatsapp-button'
import { Phone, Mail, Building, Calendar, MessageSquare, Package } from 'lucide-react'
import { formatDateTime, getTelLink } from '@/lib/utils'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'

interface LeadDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function LeadDetailPage({ params }: LeadDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: lead, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !lead) {
    notFound()
  }

  // Get notes for this lead
  const { data: notes } = await supabase
    .from('notes')
    .select('*')
    .eq('entity_type', 'lead')
    .eq('entity_id', id)
    .order('created_at', { ascending: false })

  // Get activity log
  const { data: activities } = await supabase
    .from('activity_log')
    .select('*')
    .eq('entity_type', 'lead')
    .eq('entity_id', id)
    .order('created_at', { ascending: false })

  // Check if there's an order for this lead
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('lead_id', id)
    .single()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{lead.customer_name}</h1>
            <StatusBadge status={lead.status} />
          </div>
          <p className="text-gray-500">استفسار #{lead.lead_number}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href={getTelLink(lead.phone)}>
              <Phone className="h-4 w-4" />
              اتصال
            </a>
          </Button>
          <WhatsAppButton
            phone={lead.phone}
            message={`مرحباً ${lead.customer_name}، شكراً لتواصلك معنا بخصوص ${lead.product_interest || 'منتجاتنا'}`}
          />
        </div>
      </div>

      {order && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-green-900">تم تحويل الاستفسار إلى طلب</p>
                <p className="text-sm text-green-700">رقم الطلب: {order.order_number}</p>
              </div>
              <Button asChild>
                <Link href={`/dashboard/orders/${order.id}`}>
                  عرض الطلب
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          <Tabs defaultValue="info" dir="rtl">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="info">المعلومات</TabsTrigger>
              <TabsTrigger value="notes">الملاحظات ({notes?.length || 0})</TabsTrigger>
              <TabsTrigger value="activity">النشاط</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>معلومات العميل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{lead.phone}</span>
                  </div>
                  {lead.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{lead.email}</span>
                    </div>
                  )}
                  {lead.company_name && (
                    <div className="flex items-center gap-3">
                      <Building className="h-4 w-4 text-gray-400" />
                      <span>{lead.company_name}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>تفاصيل الاستفسار</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {lead.product_interest && (
                    <div className="flex items-start gap-3">
                      <Package className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">المنتج المطلوب</p>
                        <p className="font-medium">{lead.product_interest}</p>
                        {lead.quantity_estimate && (
                          <p className="text-sm text-gray-600">الكمية المتوقعة: {lead.quantity_estimate} قطعة</p>
                        )}
                      </div>
                    </div>
                  )}
                  {lead.message && (
                    <div className="flex items-start gap-3">
                      <MessageSquare className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">الرسالة</p>
                        <p className="text-gray-700 whitespace-pre-wrap">{lead.message}</p>
                      </div>
                    </div>
                  )}
                  {lead.event_type && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">نوع المناسبة</p>
                        <p className="font-medium">
                          {lead.event_type === 'graduation' && '🎓 تخريج'}
                          {lead.event_type === 'corporate' && '🏢 مناسبات شركات'}
                          {lead.event_type === 'national_day' && '🇸🇦 اليوم الوطني'}
                          {lead.event_type === 'wedding' && '💍 زواج'}
                          {lead.event_type === 'ramadan' && '🌙 رمضان'}
                          {lead.event_type === 'other' && 'أخرى'}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notes">
              <Card>
                <CardContent className="pt-6">
                  {notes && notes.length > 0 ? (
                    <div className="space-y-4">
                      {notes.map((note) => (
                        <div key={note.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <span className="font-medium text-sm">{note.author_name}</span>
                            <span className="text-xs text-gray-500">
                              {formatDateTime(note.created_at)}
                            </span>
                          </div>
                          <p className="text-gray-700 whitespace-pre-wrap">{note.note_text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-8">لا توجد ملاحظات بعد</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card>
                <CardContent className="pt-6">
                  {activities && activities.length > 0 ? (
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3">
                          <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">{activity.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {formatDateTime(activity.created_at)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-8">لا يوجد نشاط مسجل</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">معلومات إضافية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-gray-500">المصدر</p>
                <p className="font-medium">
                  {lead.source === 'whatsapp' && '💬 واتساب'}
                  {lead.source === 'landing_page' && '🌐 الموقع الإلكتروني'}
                  {lead.source === 'walk_in' && '🚶 زيارة مباشرة'}
                  {lead.source === 'referral' && '👥 إحالة'}
                  {lead.source === 'repeat' && '🔄 عميل سابق'}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-gray-500">تاريخ الإنشاء</p>
                <p className="font-medium">{formatDateTime(lead.created_at)}</p>
              </div>
              {lead.first_contact_at && (
                <>
                  <Separator />
                  <div>
                    <p className="text-gray-500">أول تواصل</p>
                    <p className="font-medium">{formatDateTime(lead.first_contact_at)}</p>
                  </div>
                </>
              )}
              <Separator />
              <div>
                <p className="text-gray-500">آخر تحديث</p>
                <p className="font-medium">{formatDateTime(lead.updated_at)}</p>
              </div>
            </CardContent>
          </Card>

          {!order && lead.status !== 'lost' && (
            <Card>
              <CardContent className="pt-6">
                <Button className="w-full" asChild>
                  <Link href={`/dashboard/orders/new?lead_id=${lead.id}`}>
                    تحويل إلى طلب
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
