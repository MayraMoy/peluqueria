import heroImg from '../assets/hero.webp'
import { heroButtons } from '../data/heroButtons'
import { useHeroAnimation } from '../hooks/useHeroAnimation'

const buttonStyles = {
  primary:
    'bg-terracotta text-white hover:bg-espresso shadow-md shadow-espresso/25',
  secondary:
    'bg-white/95 text-espresso hover:bg-cream shadow-sm',
}

export function Hero() {
  const { imageClass, getFadeUpClass } = useHeroAnimation()

  return (
    <section
      id="inicio"
      className="relative h-[calc(100svh-73px)] min-h-[520px] w-full overflow-hidden"
    >
      <img
        src={heroImg}
        alt="Interior de la peluquería Victoria"
        className={`h-full w-full object-cover object-[60%_center] md:object-center ${imageClass}`}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-espresso/45 bg-gradient-to-r from-espresso/85 via-espresso/45 to-transparent sm:bg-transparent"
      />

      <div className="absolute inset-0">
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h1
              className={`text-balance text-3xl font-medium leading-tight tracking-tight text-white sm:text-5xl ${getFadeUpClass('delay-100')}`}
            >
              Tu espacio de cuidado y estilo natural
            </h1>
            <p
              className={`mt-3 text-pretty text-base leading-relaxed text-cream/95 sm:text-lg ${getFadeUpClass('delay-200')}`}
            >
              Atención personalizada, técnicas actuales y productos de primera
              línea pensados para vos.
            </p>

            <div
              className={`mt-7 flex flex-wrap items-center gap-3 sm:gap-4 ${getFadeUpClass('delay-300')}`}
            >
              {heroButtons.map((button) => (
                <a
                  key={button.id}
                  href={button.href}
                  className={`inline-flex items-center justify-center rounded-sm px-5 py-3 text-sm font-medium tracking-wide transition-colors duration-300 sm:px-7 sm:py-3.5 sm:text-base ${buttonStyles[button.variant]}`}
                >
                  {button.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
