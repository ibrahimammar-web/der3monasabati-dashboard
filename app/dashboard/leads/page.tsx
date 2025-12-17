import { createClient } from '@/lib/supabase/server'
import { LeadCard } from '@/components/leads/lead-card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { EmptyState } from '@/components/shared/empty-state'
import { Users } from 'lucide-react'
import { Database } from '@/types/database.types'

type LeadStatus = Database['public']['Enums']['lead_status']

interface LeadsPageProps {
  searchParams: Promise<{ status?: string }>
}

export default async function LeadsPage({ searchParams }: LeadsPageProps) {
  const supabase = await createClient()
  const params = await searchParams
  const statusFilter = params.status

  let query = supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false })

  // Type-safe status filter
  const validStatuses: LeadStatus[] = ['new', 'contacted', 'quoted', 'won', 'lost']
  if (statusFilter && statusFilter !== 'all' && validStatuses.includes(statusFilter as LeadStatus)) {
    query = query.eq('status', statusFilter as LeadStatus)
  }

  const { data: leads, error } = await query

  // Get counts for each status
  const { count: newCount } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new')

  const { count: contactedCount } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'contacted')

  const { count: quotedCount } = await supabase
    .from('leads')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'quoted')

  const statusTabs = [
    { label: 'الكل', value: 'all', count: leads?.length || 0 },
    { label: 'جديد', value: 'new', count: newCount || 0 },
    { label: 'تم التواصل', value: 'contacted', count: contactedCount || 0 },
    { label: 'عرض سعر', value: 'quoted', count: quotedCount || 0 },
  ]

  const activeTab = statusFilter || 'all'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">الاستفسارات</h1>
        <Button asChild>
          <Link href="/dashboard/leads/new">
            <Plus className="h-4 w-4" />
            إضافة استفسار
          </Link>
        </Button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {statusTabs.map((tab) => (
          <Link
            key={tab.value}
            href={`/dashboard/leads${tab.value !== 'all' ? `?status=${tab.value}` : ''}`}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              activeTab === tab.value
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className="mr-2 px-2 py-0.5 rounded-full text-xs bg-white/20">
                {tab.count}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* Leads Grid */}
      {error ? (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg">
          حدث خطأ أثناء تحميل الاستفسارات
        </div>
      ) : leads && leads.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Users className="h-12 w-12" />}
          title="لا توجد استفسارات"
          description={
            statusFilter && statusFilter !== 'all'
              ? `لا توجد استفسارات بحالة "${statusTabs.find(t => t.value === statusFilter)?.label}"`
              : 'لم يتم إضافة أي استفسارات بعد'
          }
          action={
            <Button asChild>
              <Link href="/dashboard/leads/new">
                <Plus className="h-4 w-4" />
                إضافة أول استفسار
              </Link>
            </Button>
          }
        />
      )}
    </div>
  )
}
