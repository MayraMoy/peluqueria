import { navLinks } from '../data/navlinks'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 pb-24 pt-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-12 lg:px-8 lg:pr-24">
        <div>
          <a href="#inicio" className="font-script text-3xl font-bold text-white">
            Victoria
          </a>
          <p className="mt-1 text-xs text-cream/75 sm:text-sm">
            Peluquería &amp; Cuidado Capilar
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/85">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-cream/65">
          © {year} Victoria. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
