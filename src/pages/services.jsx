import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import { useCarousel } from '../hooks/useCarousel'

export function Services() {
  const { trackRef, activeIndex, scrollToIndex } = useCarousel(services.length)

  return (
    <section
      id="servicios"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="max-w-xl">
        <h2 className="text-balance text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
          ¿Qué puedo hacerme en Victoria?
        </h2>
        <p className="mt-3 text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
          Elegí el servicio ideal para vos. Cada propuesta está pensada para
          cuidar tu cabello y resaltar tu estilo.
        </p>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 sm:gap-6 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
      >
        {services.map((service) => (
          <a
            key={service.id}
            href="#reservar"
            className="group relative flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-sand/50 bg-white shadow-sm transition-shadow duration-500 hover:shadow-lg sm:w-[46%] lg:h-[480px] lg:w-auto"
          >
            <div className="aspect-[5/4] w-full overflow-hidden bg-cream/40 lg:absolute lg:inset-0 lg:aspect-auto lg:h-full">
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out lg:object-top lg:group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col bg-white p-5 sm:p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:h-[195px] lg:border-t lg:border-sand/40 lg:p-5 lg:transition-all lg:duration-500 lg:ease-out lg:group-hover:translate-y-full lg:group-hover:opacity-0">
              <h3 className="text-lg font-semibold tracking-tight text-espresso xl:text-xl">
                {service.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-2 block h-px w-8 bg-terracotta/60"
              />
              <p className="mt-2.5 text-pretty text-sm leading-snug text-stone-600 lg:line-clamp-3">
                {service.description}
              </p>

              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-terracotta transition-colors group-hover:text-espresso lg:pt-3">
                Consultar servicio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>

      <div
        className="mt-4 flex items-center justify-center gap-2 lg:hidden"
        aria-label="Indicadores de servicios"
      >
        {services.map((service, index) => (
          <button
            key={service.id}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Ver ${service.title}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === index ? 'w-6 bg-terracotta' : 'w-2 bg-sand'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default Services
