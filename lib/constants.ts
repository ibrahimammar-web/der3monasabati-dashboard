export const LEAD_STATUS = {
  new: { label: 'جديد', color: 'bg-blue-500' },
  contacted: { label: 'تم التواصل', color: 'bg-yellow-500' },
  quoted: { label: 'عرض سعر', color: 'bg-purple-500' },
  won: { label: 'فاز', color: 'bg-green-500' },
  lost: { label: 'خسر', color: 'bg-red-500' },
} as const

export const ORDER_STATUS = {
  new: { label: 'جديد', color: 'bg-blue-500' },
  quoted: { label: 'عرض سعر', color: 'bg-purple-500' },
  confirmed: { label: 'مؤكد', color: 'bg-green-500' },
  in_production: { label: 'قيد الإنتاج', color: 'bg-orange-500' },
  ready: { label: 'جاهز', color: 'bg-teal-500' },
  delivered: { label: 'تم التسليم', color: 'bg-gray-500' },
  cancelled: { label: 'ملغي', color: 'bg-red-500' },
} as const

export const PAYMENT_STATUS = {
  unpaid: { label: 'غير مدفوع', color: 'bg-red-500' },
  partial: { label: 'دفعة جزئية', color: 'bg-yellow-500' },
  paid: { label: 'مدفوع', color: 'bg-green-500' },
  refunded: { label: 'مسترد', color: 'bg-gray-500' },
} as const

export const EVENT_TYPES = [
  { value: 'graduation', label: 'تخريج' },
  { value: 'corporate', label: 'مناسبات شركات' },
  { value: 'national_day', label: 'اليوم الوطني' },
  { value: 'wedding', label: 'زواج' },
  { value: 'ramadan', label: 'رمضان' },
  { value: 'other', label: 'أخرى' },
] as const

export const LEAD_SOURCES = [
  { value: 'landing_page', label: 'الموقع الإلكتروني' },
  { value: 'whatsapp', label: 'واتساب' },
  { value: 'walk_in', label: 'زيارة مباشرة' },
  { value: 'referral', label: 'إحالة' },
  { value: 'repeat', label: 'عميل سابق' },
] as const

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'نقدي' },
  { value: 'bank_transfer', label: 'تحويل بنكي' },
  { value: 'stc_pay', label: 'STC Pay' },
  { value: 'card', label: 'بطاقة' },
  { value: 'apple_pay', label: 'Apple Pay' },
  { value: 'tabby', label: 'تابي' },
  { value: 'tamara', label: 'تمارا' },
] as const

export const VAT_RATE = 0.15 // 15% Saudi VAT
