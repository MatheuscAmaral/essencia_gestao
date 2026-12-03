import { MessageCircle } from 'lucide-react'
import { whatsAppUrl } from '../../lib/constants'
import { cn } from '../../lib/cn'

type WhatsAppFloatProps = {
  className?: string
}

export function WhatsAppFloat({ className }: WhatsAppFloatProps) {
  return (
    <a
      href={whatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-navy text-gold shadow-[0_16px_48px_-12px_rgba(8,26,50,0.65)] transition-transform hover:scale-105 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold max-md:bottom-5 max-md:right-5 max-md:h-12 max-md:w-12',
        className,
      )}
      aria-label="Conversar pelo WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  )
}