'use client'

import { useState, useMemo } from 'react'
import CuadroCard from '@/components/CuadroCard'
import { Cuadro, Serie } from '@/data/types'

type Filtro = string | 'independientes' | null

export default function GaleriaFiltrable({
  cuadros,
  series,
  filtroInicial,
}: {
  cuadros: Cuadro[]
  series: Serie[]
  /** Viene de ?filtro= en la URL (lo lee la página, del lado del servidor) */
  filtroInicial?: string
}) {
  const [filtro, setFiltro] = useState<Filtro>(filtroInicial ?? null)

  const cuadrosFiltrados = useMemo(() => {
    if (!filtro) return cuadros
    if (filtro === 'independientes') return cuadros.filter((c) => !c.serie)
    return cuadros.filter((c) => c.serie === filtro)
  }, [cuadros, filtro])

  const btn = (activo: boolean) =>
    `rounded-full border px-5 py-2.5 text-base transition-colors ${
      activo
        ? 'border-ink bg-ink text-paper'
        : 'border-line text-inksoft hover:border-earth hover:text-earth'
    }`

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2.5 md:mb-12 md:gap-3" role="group" aria-label="Filtrar obras">
        <button onClick={() => setFiltro(null)} aria-pressed={filtro === null} className={btn(filtro === null)}>
          Todas
        </button>
        {series.map((serie) => (
          <button key={serie.slug} onClick={() => setFiltro(serie.slug)} aria-pressed={filtro === serie.slug} className={btn(filtro === serie.slug)}>
            {serie.nombre}
          </button>
        ))}
        <button onClick={() => setFiltro('independientes')} aria-pressed={filtro === 'independientes'} className={btn(filtro === 'independientes')}>
          Obras independientes
        </button>
      </div>
      {cuadrosFiltrados.length === 0 ? (
        <p className="py-16 text-center text-inksoft">No hay obras en esta categoría todavía.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
          {cuadrosFiltrados.map((cuadro, i) => (
            <CuadroCard
              key={cuadro.slug}
              cuadro={cuadro}
              prioridad={i < 4}
              contexto={filtro ?? undefined}
              origen="galeria"
            />
          ))}
        </div>
      )}
    </div>
  )
}
