import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navlinks'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleLinkClick = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand/60 bg-white/95 backdrop-blur-sm">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          href="#inicio"
          className="text-espresso transition-opacity hover:opacity-85"
        >
          <span className="font-script text-4xl font-bold tracking-wide">
            Victoria
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="relative py-1 text-[15px] font-normal tracking-wide text-stone-700 transition-colors duration-300 hover:text-espresso after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-espresso after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#reservar"
            className="inline-flex items-center rounded-sm border border-espresso px-5 py-2 text-sm font-medium tracking-wide text-espresso transition-colors duration-300 hover:bg-espresso hover:text-white"
          >
            Reservar turno
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-stone-700 transition-colors hover:bg-cream/60 hover:text-espresso md:hidden"
        >
          {isOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-sand/60 bg-white px-4 pb-5 pt-3 md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block rounded-lg px-3 py-2.5 text-lg font-medium text-stone-700 transition-colors hover:bg-cream/50 hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reservar"
            onClick={handleLinkClick}
            className="mt-4 flex w-full items-center justify-center rounded-sm border border-espresso px-5 py-2.5 text-sm font-medium tracking-wide text-espresso transition-colors duration-300 hover:bg-espresso hover:text-white"
          >
            Reservar turno
          </a>
        </div>
      )}
    </header>
  )
}

export default Navbar
