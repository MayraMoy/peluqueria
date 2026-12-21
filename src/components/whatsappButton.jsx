import { useEffect, useState } from 'react'

const WHATSAPP_NUMBER = '1010101010'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola Victoria, quería hacer una consulta sobre un turno.'
)

export function WhatsAppButton() {
  const [showMobilePrompt, setShowMobilePrompt] = useState(false)
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowMobilePrompt(true)
    }, 3000)

    const hideTimer = window.setTimeout(() => {
      setShowMobilePrompt(false)
    }, 8000)

    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  return (
    <div className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 sm:bottom-8 sm:right-8 lg:bottom-10 lg:right-10">
      <span
        className={`pointer-events-none whitespace-nowrap rounded-sm border border-sand/60 bg-white px-3.5 py-2 text-sm font-medium text-espresso shadow-md transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 ${
          showMobilePrompt ? 'opacity-100' : 'opacity-0'
        }`}
      >
        ¿Tenés alguna consulta?
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-espresso/20 transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
        </svg>
      </a>
    </div>
  )
}

export default WhatsAppButton
