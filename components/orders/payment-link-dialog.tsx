'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CreditCard, Loader2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface PaymentLinkDialogProps {
  orderId: string
  orderNumber: string
  totalAmount: number
  customerPhone: string
}

export function PaymentLinkDialog({
  orderId,
  orderNumber,
  totalAmount,
  customerPhone,
}: PaymentLinkDialogProps) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(totalAmount.toString())
  const [loading, setLoading] = useState(false)
  const [paymentLink, setPaymentLink] = useState<string | null>(null)

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/payment-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          amount: parseFloat(amount),
        }),
      })

      const data = await response.json()

      if (data.success) {
        setPaymentLink(data.paymentUrl)
      } else {
        alert('حدث خطأ: ' + data.error)
      }
    } catch (error) {
      alert('حدث خطأ أثناء إنشاء رابط الدفع')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (paymentLink) {
      navigator.clipboard.writeText(paymentLink)
      alert('تم نسخ الرابط!')
    }
  }

  const handleWhatsApp = () => {
    if (paymentLink) {
      const message = `مرحباً،\n\nيمكنك الدفع عبر الرابط التالي:\n${paymentLink}\n\nالمبلغ: ${formatCurrency(parseFloat(amount))}\nرقم الطلب: ${orderNumber}\n\nشكراً لتعاملكم معنا 🌟`
      const whatsappUrl = `https://wa.me/${customerPhone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <CreditCard className="h-4 w-4" />
          إنشاء رابط دفع
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>إنشاء رابط دفع</DialogTitle>
          <DialogDescription>
            سيتم إرسال رابط الدفع للعميل عبر واتساب
          </DialogDescription>
        </DialogHeader>

        {!paymentLink ? (
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="order-number">رقم الطلب</Label>
              <Input id="order-number" value={orderNumber} disabled />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">المبلغ (ر.س)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                disabled={loading}
              />
              <p className="text-xs text-gray-500">
                المبلغ الإجمالي: {formatCurrency(totalAmount)}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm font-medium text-green-900 mb-2">
                ✅ تم إنشاء رابط الدفع بنجاح
              </p>
              <div className="bg-white p-3 rounded border text-sm break-all">
                {paymentLink}
              </div>
            </div>
          </div>
        )}

        <DialogFooter>
          {!paymentLink ? (
            <>
              <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
                إلغاء
              </Button>
              <Button onClick={handleGenerate} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    جاري الإنشاء...
                  </>
                ) : (
                  'إنشاء الرابط'
                )}
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={handleCopy}>
                نسخ الرابط
              </Button>
              <Button onClick={handleWhatsApp}>
                إرسال عبر واتساب
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
