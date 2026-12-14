import { useEffect, useId, useRef, useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { business } from '../data/site.js'

export function buildWhatsAppUrl(message, region = 'india') {
  const number = business.whatsappNumbers[region]?.replace(/\D/g, '')
  const recipient = number ? 'https://wa.me/' + number : 'https://wa.me/'
  return recipient + '?text=' + encodeURIComponent(message)
}

export default function WhatsAppLink({ children = 'Enquire on WhatsApp', message, className = '', icon = true }) {
  const enquiry = message || 'Hello Skandha Holidays, I would like to enquire about your travel services.'
  const [isChooserOpen, setIsChooserOpen] = useState(false)
  const dialogRef = useRef(null)
  const dialogTitleId = useId()

  useEffect(() => {
    if (isChooserOpen && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [isChooserOpen])

  return (
    <>
      <a
        className={className}
        href={buildWhatsAppUrl(enquiry)}
        target="_blank"
        rel="noreferrer noopener"
        onClick={event => {
          event.preventDefault()
          setIsChooserOpen(true)
        }}
      >
        {children}
        {icon && <MessageCircle size={18} aria-hidden="true" />}
      </a>
      <dialog
        ref={dialogRef}
        className="whatsapp-region-dialog"
        aria-labelledby={dialogTitleId}
        onClose={() => setIsChooserOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="whatsapp-region-dialog-content">
          <button className="whatsapp-region-close" type="button" aria-label="Close WhatsApp region options" onClick={() => dialogRef.current?.close()}>
            <X size={19} aria-hidden="true" />
          </button>
          <span className="eyebrow"><i />WHATSAPP ENQUIRY</span>
          <h2 id={dialogTitleId}>Choose a number</h2>
          <p>Your enquiry message will be ready to send to the selected Skandha Holidays number.</p>
          <div className="whatsapp-region-options">
            <a href={buildWhatsAppUrl(enquiry, 'india')} target="_blank" rel="noreferrer noopener" onClick={() => dialogRef.current?.close()}>
              <span><strong>India</strong><small>+91 9895239910</small></span>
              <MessageCircle size={19} aria-hidden="true" />
            </a>
            <a href={buildWhatsAppUrl(enquiry, 'uae')} target="_blank" rel="noreferrer noopener" onClick={() => dialogRef.current?.close()}>
              <span><strong>United Arab Emirates</strong><small>+971 9567842490</small></span>
              <MessageCircle size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
