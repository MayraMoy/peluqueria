import { brands } from '../data/brands'

export function Brands() {
  const marqueeItems = [...brands, ...brands]

  return (
    <section
      id="marcas"
      className="border-y border-sand/40 bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance text-2xl font-medium tracking-tight text-espresso sm:text-3xl">
            Marcas con las que trabajamos
          </h2>
          <p className="mt-2.5 text-pretty text-sm leading-relaxed text-stone-600 sm:text-base">
            Seleccionamos líneas profesionales reconocidas por cuidar la salud y
            el brillo de tu cabello.
          </p>
        </div>

        <div className="relative mt-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
          />

          <div className="animate-marquee flex w-max items-center py-3 hover:[animation-play-state:paused]">
            {marqueeItems.map((brand, index) => (
              <div
                key={`${brand.id}-${index}`}
                aria-hidden={index >= brands.length ? 'true' : undefined}
                className="flex h-16 w-40 shrink-0 items-center justify-center px-5 transition-transform duration-300 ease-out hover:scale-115 sm:h-20 sm:w-48 sm:px-7"
              >
                <img
                  src={brand.logo}
                  alt={index < brands.length ? brand.name : ''}
                  loading="lazy"
                  className={`max-h-12 w-auto max-w-full object-contain opacity-85 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:max-h-14 ${brand.scaleClass ?? ''}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Brands
