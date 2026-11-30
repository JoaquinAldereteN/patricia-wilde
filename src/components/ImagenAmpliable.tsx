'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

const ZOOM_MAX = 5
const ZOOM_DOBLE_TOQUE = 2.5

/**
 * Imagen de la obra que, al tocarla, se abre en pantalla completa con zoom:
 * pellizcar con dos dedos, doble toque para acercar/alejar, arrastrar para
 * moverse y rueda del mouse en PC. El botón "atrás" del celular cierra el
 * visor en vez de salir de la página.
 */
export default function ImagenAmpliable({
  src,
  alt,
  sizes,
}: {
  src: string
  alt: string
  sizes: string
}) {
  const [abierto, setAbierto] = useState(false)

  const abrir = () => {
    // Entrada en el historial para que "atrás" cierre el visor
    window.history.pushState({ visorObra: true }, '')
    setAbierto(true)
  }
  const cerrar = useCallback(() => {
    if (window.history.state?.visorObra) window.history.back()
    else setAbierto(false)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const alVolver = () => setAbierto(false)
    const alTeclear = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    window.addEventListener('popstate', alVolver)
    window.addEventListener('keydown', alTeclear)
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('popstate', alVolver)
      window.removeEventListener('keydown', alTeclear)
      document.body.style.overflow = overflowAnterior
    }
  }, [abierto, cerrar])

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        aria-label={`Ver "${alt}" en pantalla completa`}
        className="absolute inset-0 h-full w-full cursor-zoom-in"
      >
        <Image src={src} alt={alt} fill priority sizes={sizes} className="object-contain" />
      </button>

      {abierto && <Visor src={src} alt={alt} onCerrar={cerrar} />}
    </>
  )
}

type Vista = { escala: number; x: number; y: number }

function Visor({ src, alt, onCerrar }: { src: string; alt: string; onCerrar: () => void }) {
  const [vista, setVista] = useState<Vista>({ escala: 1, x: 0, y: 0 })
  const vistaRef = useRef(vista)
  vistaRef.current = vista

  const punteros = useRef(new Map<number, { x: number; y: number }>())
  const gesto = useRef<{ distancia: number; escala: number } | null>(null)
  const ultimoToque = useRef(0)

  const limitar = (v: Vista): Vista => {
    const escala = Math.min(ZOOM_MAX, Math.max(1, v.escala))
    if (escala === 1) return { escala: 1, x: 0, y: 0 }
    // No dejar que la imagen se vaya demasiado lejos de la pantalla
    const maxX = (window.innerWidth * (escala - 1)) / 2
    const maxY = (window.innerHeight * (escala - 1)) / 2
    return {
      escala,
      x: Math.min(maxX, Math.max(-maxX, v.x)),
      y: Math.min(maxY, Math.max(-maxY, v.y)),
    }
  }

  const alPresionar = (e: React.PointerEvent) => {
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (punteros.current.size === 2) {
      const [a, b] = Array.from(punteros.current.values())
      gesto.current = { distancia: Math.hypot(a.x - b.x, a.y - b.y), escala: vistaRef.current.escala }
    } else if (punteros.current.size === 1) {
      // Doble toque: acerca donde se tocó, o vuelve al tamaño normal
      const ahora = Date.now()
      if (ahora - ultimoToque.current < 300) {
        const v = vistaRef.current
        if (v.escala > 1) setVista({ escala: 1, x: 0, y: 0 })
        else {
          const cx = e.clientX - window.innerWidth / 2
          const cy = e.clientY - window.innerHeight / 2
          setVista(limitar({ escala: ZOOM_DOBLE_TOQUE, x: -cx * (ZOOM_DOBLE_TOQUE - 1), y: -cy * (ZOOM_DOBLE_TOQUE - 1) }))
        }
        ultimoToque.current = 0
      } else {
        ultimoToque.current = ahora
      }
    }
  }

  const alMover = (e: React.PointerEvent) => {
    const anterior = punteros.current.get(e.pointerId)
    if (!anterior) return
    punteros.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (punteros.current.size === 2 && gesto.current) {
      const [a, b] = Array.from(punteros.current.values())
      const distancia = Math.hypot(a.x - b.x, a.y - b.y)
      const escala = (gesto.current.escala * distancia) / gesto.current.distancia
      setVista((v) => limitar({ ...v, escala }))
    } else if (punteros.current.size === 1 && vistaRef.current.escala > 1) {
      setVista((v) => limitar({ ...v, x: v.x + e.clientX - anterior.x, y: v.y + e.clientY - anterior.y }))
    }
  }

  const alSoltar = (e: React.PointerEvent) => {
    punteros.current.delete(e.pointerId)
    if (punteros.current.size < 2) gesto.current = null
  }

  const alRueda = (e: React.WheelEvent) => {
    setVista((v) => limitar({ ...v, escala: v.escala * (e.deltaY < 0 ? 1.15 : 1 / 1.15) }))
  }

  const ampliada = vista.escala > 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt}, pantalla completa`}
      className="fixed inset-0 z-[100] bg-[#0d0c0b]"
    >
      <div
        className={`flex h-full w-full touch-none select-none items-center justify-center overflow-hidden ${
          ampliada ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
        }`}
        onPointerDown={alPresionar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerCancel={alSoltar}
        onWheel={alRueda}
      >
        {/* Imagen original (sin optimizar) para ver el detalle al hacer zoom */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="max-h-full max-w-full object-contain"
          style={{
            transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.escala})`,
            transition: gesto.current || punteros.current.size ? 'none' : 'transform 200ms ease-out',
          }}
        />
      </div>

      <button
        type="button"
        onClick={onCerrar}
        className="absolute right-4 flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-base text-ink shadow-lg"
        style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1rem)' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
        Cerrar
      </button>

      {!ampliada && (
        <p
          className="pointer-events-none absolute inset-x-0 text-center text-sm text-paper/70"
          style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 1.25rem)' }}
        >
          <span className="md:hidden">Pellizcá o tocá dos veces para hacer zoom</span>
          <span className="hidden md:inline">Usá la rueda del mouse o hacé doble clic para hacer zoom</span>
        </p>
      )}
    </div>
  )
}
