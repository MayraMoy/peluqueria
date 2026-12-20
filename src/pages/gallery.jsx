import { galleryImages } from '../data/gallery'
import { useCarousel } from '../hooks/useCarousel'

export function Gallery() {
  const { trackRef, activeIndex, scrollToIndex } = useCarousel(
    galleryImages.length
  )

  return (
    <section
      id="galeria"
      className="border-y border-sand/40 bg-cream/35 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-balance text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
            Galería de trabajo
          </h2>
          <p className="mt-3 text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
            Algunos de los looks, colores y peinados realizados en nuestro salón.
          </p>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 sm:gap-5 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0"
        >
          {galleryImages.map((image) => (
            <figure
              key={image.id}
              className="group aspect-[4/5] w-[75%] shrink-0 snap-start overflow-hidden rounded-xl border border-sand/50 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:w-[46%] lg:w-auto"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </figure>
          ))}
        </div>

        <div
          className="mt-4 flex items-center justify-center gap-2 lg:hidden"
          aria-label="Indicadores de galería"
        >
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? 'w-6 bg-terracotta' : 'w-2 bg-sand'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
