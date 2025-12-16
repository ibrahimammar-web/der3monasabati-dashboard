import { Badge } from '@/components/ui/badge'
import { LEAD_STATUS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Database } from '@/types/database.types'

type LeadStatus = Database['public']['Enums']['lead_status']

interface StatusBadgeProps {
  status: LeadStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusInfo = LEAD_STATUS[status]

  if (!statusInfo) {
    return null
  }

  return (
    <Badge
      className={cn(
        'text-white',
        statusInfo.color,
        className
      )}
    >
      {statusInfo.label}
    </Badge>
  )
}
