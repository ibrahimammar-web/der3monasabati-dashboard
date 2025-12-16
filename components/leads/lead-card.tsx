import Link from 'next/link'
import { StatusBadge } from './status-badge'
import { Card, CardContent } from '@/components/ui/card'
import { getTimeAgo } from '@/lib/utils'
import { Phone, MessageCircle, Clock } from 'lucide-react'
import { Database } from '@/types/database.types'
import { WhatsAppButton } from '@/components/shared/whatsapp-button'

type Lead = Database['public']['Tables']['leads']['Row']

interface LeadCardProps {
  lead: Lead
}

export function LeadCard({ lead }: LeadCardProps) {
  return (
    <Link href={`/dashboard/leads/${lead.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg">{lead.customer_name}</h3>
                <StatusBadge status={lead.status} />
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="h-3 w-3" />
                <span>{lead.phone}</span>
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="h-3 w-3" />
                <span>{getTimeAgo(lead.created_at)}</span>
              </div>
            </div>
          </div>

          {lead.product_interest && (
            <div className="mb-2">
              <p className="text-sm text-gray-700">
                <span className="font-medium">المنتج:</span> {lead.product_interest}
                {lead.quantity_estimate && ` (${lead.quantity_estimate} قطعة)`}
              </p>
            </div>
          )}

          {lead.message && (
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
              {lead.message}
            </p>
          )}

          <div className="flex items-center gap-2 pt-2 border-t">
            <span className="text-xs text-gray-500">
              {lead.source === 'whatsapp' && '💬 واتساب'}
              {lead.source === 'landing_page' && '🌐 الموقع'}
              {lead.source === 'walk_in' && '🚶 زيارة مباشرة'}
              {lead.source === 'referral' && '👥 إحالة'}
              {lead.source === 'repeat' && '🔄 عميل سابق'}
            </span>
            {lead.event_type && (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-xs text-gray-500">
                  {lead.event_type === 'graduation' && '🎓 تخريج'}
                  {lead.event_type === 'corporate' && '🏢 شركات'}
                  {lead.event_type === 'national_day' && '🇸🇦 يوم وطني'}
                  {lead.event_type === 'wedding' && '💍 زواج'}
                  {lead.event_type === 'ramadan' && '🌙 رمضان'}
                  {lead.event_type === 'other' && 'أخرى'}
                </span>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
