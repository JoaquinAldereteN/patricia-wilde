'use client'

import { Children, ReactNode, useEffect, useRef, useState } from 'react'

/**
 * Carrusel horizontal pensado para celular: se desliza con el dedo
 * (scroll-snap nativo) y además tiene flechas, para quien no sepa deslizar.
 * Cada hijo es una tarjeta. En celular se ve un pedazo de la siguiente
 * como pista; en PC se muestra una sola tarjeta por vez.
 */
export default function Carrusel({
  children,
  etiqueta,
  titulo,
}: {
  children: ReactNode
  /** Nombre accesible del carrusel, ej. "Obras destacadas" */
  etiqueta: string
  /** Título visible. Si se pasa, en PC las flechas van en la misma fila que el título */
  titulo?: ReactNode
}) {
  const pista = useRef<HTMLDivElement>(null)
  const [actual, setActual] = useState(0)
  const items = Children.toArray(children)
  const total = items.length

  // Detecta qué tarjeta está más cerca del borde izquierdo al deslizar
  useEffect(() => {
    const el = pista.current
    if (!el) return
    const alScrollear = () => {
      const ancho = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      setActual(Math.round(el.scrollLeft / (ancho + gap)))
    }
    el.addEventListener('scroll', alScrollear, { passive: true })
    return () => el.removeEventListener('scroll', alScrollear)
  }, [])

  const irA = (indice: number) => {
    const el = pista.current
    const destino = el?.children[Math.max(0, Math.min(total - 1, indice))] as HTMLElement | undefined
    if (el && destino) el.scrollTo({ left: destino.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  const flecha = (direccion: 'anterior' | 'siguiente') => {
    const deshabilitada = direccion === 'anterior' ? actual <= 0 : actual >= total - 1
    return (
      <button
        type="button"
        onClick={() => irA(direccion === 'anterior' ? actual - 1 : actual + 1)}
        disabled={deshabilitada}
        aria-label={direccion === 'anterior' ? 'Anterior' : 'Siguiente'}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-inksoft transition-colors hover:border-ink hover:text-ink disabled:border-line/50 disabled:text-line"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={direccion === 'anterior' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
        </svg>
      </button>
    )
  }

  const contador = (
    <p className="text-base text-inksoft" aria-live="polite">
      {Math.min(actual + 1, total)} de {total}
    </p>
  )

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta}>
      {titulo && (
        <div className="mb-6 flex items-center justify-between gap-4">
          {titulo}
          {/* PC: contador y flechas junto al título, para que siempre estén a la vista */}
          <div className="hidden items-center gap-3 md:flex">
            {flecha('anterior')}
            {flecha('siguiente')}
            <p className="ml-1 text-sm text-inksoft" aria-live="polite">
              {Math.min(actual + 1, total)} de {total}
            </p>
          </div>
        </div>
      )}

      <div
        ref={pista}
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 md:mx-0 md:scroll-px-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="w-[78%] shrink-0 snap-start md:w-full"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${total}`}
          >
            {item}
          </div>
        ))}
      </div>

      <div className={`mt-5 flex items-center justify-between ${titulo ? 'md:hidden' : ''}`}>
        {contador}
        <div className="flex gap-3">
          {flecha('anterior')}
          {flecha('siguiente')}
        </div>
      </div>
    </div>
  )
}
