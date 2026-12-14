import { MessageCircle } from 'lucide-react'
import { business } from '../data/site.js'

export function buildWhatsAppUrl(message) {
  const number = business.whatsapp.replace(/\D/g, '')
  const recipient = number ? 'https://wa.me/' + number : 'https://wa.me/'
  return recipient + '?text=' + encodeURIComponent(message)
}

export default function WhatsAppLink({ children = 'Enquire on WhatsApp', message, className = '', icon = true }) {
  const enquiry = message || 'Hello Skandha Holidays, I would like to enquire about your travel services.'
  return (
    <a className={className} href={buildWhatsAppUrl(enquiry)} target="_blank" rel="noreferrer noopener">
      {children}
      {icon && <MessageCircle size={18} aria-hidden="true" />}
    </a>
  )
}
