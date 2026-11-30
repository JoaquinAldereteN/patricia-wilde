'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/sobre-ella', label: 'Sobre mí' },
  { href: '/galeria', label: 'Galería' },
  { href: '/series', label: 'Series' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuAbierto, setMenuAbierto] = useState(false)

  // Al cambiar de página se cierra el menú mobile
  useEffect(() => setMenuAbierto(false), [pathname])

  const estaActivo = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur md:static md:bg-paper md:backdrop-blur-none">
      <nav className="mx-auto flex max-w-site items-center justify-between px-6 py-4 md:px-16 md:py-7">
        <Link href="/" className="font-display text-2xl text-ink">
          Patricia Wilde
        </Link>

        {/* Desktop: enlaces siempre visibles */}
        <ul className="hidden gap-9 md:flex">
          {links.map((link) => {
            const activo = estaActivo(link.href)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={activo ? 'page' : undefined}
                  className={`border-b-2 pb-1 text-lg transition-colors ${
                    activo
                      ? 'border-earth text-ink'
                      : 'border-transparent text-inksoft hover:text-earth'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile: botón "Menú" con texto, más claro que un ícono solo */}
        <button
          type="button"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          aria-expanded={menuAbierto}
          aria-controls="menu-mobile"
          className="flex items-center gap-2 rounded-sm border border-line px-4 py-2.5 text-base text-ink md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuAbierto ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
          {menuAbierto ? 'Cerrar' : 'Menú'}
        </button>
      </nav>

      {menuAbierto && (
        <ul id="menu-mobile" className="border-t border-line px-6 pb-4 md:hidden">
          {links.map((link) => {
            const activo = estaActivo(link.href)
            return (
              <li key={link.href} className="border-b border-line last:border-b-0">
                <Link
                  href={link.href}
                  aria-current={activo ? 'page' : undefined}
                  className={`block py-4 text-xl ${activo ? 'text-earth' : 'text-ink'}`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}
