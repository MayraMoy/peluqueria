import salonImg from '../assets/nosotros.webp'
import { aboutContent } from '../data/about'

export function About() {
  return (
    <section
      id="nosotros"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="relative order-2 pb-6 lg:order-1 lg:col-span-5 lg:pb-0">
          <div className="aspect-[5/4] overflow-hidden rounded-xl border border-sand/60 shadow-md sm:aspect-[16/10] lg:aspect-[4/5]">
            <img
              src={salonImg}
              alt="Ambiente del salón Victoria"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <blockquote className="absolute bottom-0 right-3 max-w-[260px] rounded-xl bg-espresso p-4 text-cream shadow-lg sm:right-4 sm:max-w-xs sm:p-6 lg:-bottom-6 lg:-right-6 lg:p-7">
            <p className="text-pretty text-xs leading-relaxed text-cream/95 sm:text-sm lg:text-base">
              {aboutContent.quote}
            </p>
            <footer className="mt-2 font-script text-xl text-blush sm:mt-3 sm:text-2xl">
              — {aboutContent.signature}
            </footer>
          </blockquote>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-4">
          <h2 className="text-balance text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
            {aboutContent.title}
          </h2>

          <div className="mt-5 space-y-4 text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
            {aboutContent.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-sand/60 pt-7 sm:gap-6">
            {aboutContent.stats.map((stat) => (
              <div key={stat.id}>
                <dd className="text-xl font-semibold tracking-tight text-terracotta sm:text-2xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-stone-500 sm:text-sm">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
