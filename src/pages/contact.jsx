import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contactInfo } from '../data/contact'

export function Contact() {
  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
    contactInfo.whatsappMessage
  )}`

  return (
    <section
      id="contacto"
      className="border-t border-sand/40 bg-cream/35 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div id="reservar" className="lg:col-span-5">
            <h2 className="text-balance text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
              {contactInfo.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
              {contactInfo.description}
            </p>

            <div className="mt-8 space-y-5 border-t border-sand/60 pt-7">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-terracotta shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-espresso">Dirección</p>
                  <p className="mt-0.5 text-sm text-stone-600 sm:text-base">
                    {contactInfo.address} · {contactInfo.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-terracotta shadow-sm">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-espresso">
                    Horarios de atención
                  </p>
                  <ul className="mt-0.5 space-y-0.5 text-sm text-stone-600 sm:text-base">
                    {contactInfo.hours.map((item) => (
                      <li key={item.days}>
                        {item.days}: {item.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-terracotta shadow-sm">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-espresso">
                    WhatsApp y teléfono
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm text-stone-600 transition-colors hover:text-terracotta sm:text-base"
                  >
                    {contactInfo.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-terracotta shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-medium text-espresso">Instagram</p>
                  <a
                    href={contactInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm text-stone-600 transition-colors hover:text-terracotta sm:text-base"
                  >
                    {contactInfo.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-terracotta px-7 py-3.5 text-sm font-medium tracking-wide text-white shadow-sm transition-colors duration-300 hover:bg-espresso sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Reservar turno por WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-sand/60 bg-white shadow-sm">
              <div className="aspect-[4/3] w-full sm:aspect-[16/10] lg:h-[430px] lg:aspect-auto">
                <iframe
                  title="Ubicación de Peluquería Victoria"
                  src={contactInfo.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex items-center justify-between border-t border-sand/40 px-5 py-3.5">
                <span className="text-sm text-stone-600">
                  {contactInfo.address}
                </span>
                <a
                  href={contactInfo.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta transition-colors hover:text-espresso"
                >
                  Cómo llegar
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
