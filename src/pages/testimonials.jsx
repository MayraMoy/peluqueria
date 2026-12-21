import { Star } from 'lucide-react'
import { testimonials } from '../data/testimonials'
import { useCarousel } from '../hooks/useCarousel'

export function Testimonials() {
  const { trackRef, activeIndex, scrollToIndex } = useCarousel(
    testimonials.length
  )

  return (
    <section
      id="opiniones"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="max-w-xl">
        <h2 className="text-balance text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
          Opiniones de nuestras clientas
        </h2>
        <p className="mt-3 text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
          La experiencia de quienes eligen Victoria para cuidar su cabello y
          disfrutar su momento.
        </p>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 sm:gap-6 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
      >
        {testimonials.map((item) => (
          <article
            key={item.id}
            className="flex w-[84%] shrink-0 snap-start flex-col rounded-xl border border-sand/50 bg-white p-6 shadow-sm sm:w-[48%] sm:p-7 lg:w-auto"
          >
            <div
              className="flex items-center gap-1 text-terracotta"
              aria-label="5 de 5 estrellas"
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="mt-4 text-pretty text-sm leading-relaxed text-stone-700 sm:text-base">
              “{item.quote}”
            </blockquote>

            <div className="mt-auto flex items-center gap-3.5 border-t border-sand/40 pt-5">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-full border border-sand/60 object-cover object-top"
              />
              <div>
                <p className="text-sm font-semibold text-espresso sm:text-base">
                  {item.name}
                </p>
                <p className="text-xs text-taupe sm:text-sm">{item.service}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        className="mt-4 flex items-center justify-center gap-2 lg:hidden"
        aria-label="Indicadores de opiniones"
      >
        {testimonials.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Ver opinión de ${item.name}`}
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

export default Testimonials
