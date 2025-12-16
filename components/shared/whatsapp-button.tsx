import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getWhatsAppLink } from "@/lib/utils"

interface WhatsAppButtonProps {
  phone: string
  message?: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
  children?: React.ReactNode
}

export function WhatsAppButton({
  phone,
  message,
  variant = "default",
  size = "default",
  className,
  children,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    window.open(getWhatsAppLink(phone, message), "_blank")
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClick}
      className={className}
    >
      <MessageCircle className="h-4 w-4" />
      {children || "واتساب"}
    </Button>
  )
}
