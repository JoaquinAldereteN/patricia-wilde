import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import CuadroCard from '@/components/CuadroCard'
import { series, getSerieBySlug } from '@/data/series'
import { getCuadrosPorSerie } from '@/data/cuadros'
import type { Serie } from '@/data/types'

export function generateStaticParams() {
  return series.map((serie) => ({ slug: serie.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const serie = getSerieBySlug(params.slug)
  if (!serie) return {}
  return {
    title: `${serie.nombre} — Patricia Wilde`,
    description: serie.descripcion,
  }
}

export default function SerieDetallePage({
  params,
}: {
  params: { slug: string }
}) {
  const serie = getSerieBySlug(params.slug)
  if (!serie) notFound()

  const obras = getCuadrosPorSerie(serie.slug)

  const indiceActual = series.findIndex((s) => s.slug === serie.slug)
  const serieAnterior = indiceActual > 0 ? series[indiceActual - 1] : null
  const serieSiguiente =
    indiceActual < series.length - 1 ? series[indiceActual + 1] : null

  return (
    <section className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/series"
          className="text-base text-inksoft transition-colors hover:text-earth"
        >
          ← Volver a las series
        </Link>

        <nav className="flex items-center gap-3 text-sm" aria-label="Navegar entre series">
          <FlechaSerie serie={serieAnterior} direccion="anterior" />
          <FlechaSerie serie={serieSiguiente} direccion="siguiente" />
        </nav>
      </div>

      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="mb-4 block text-sm uppercase tracking-wider text-sky">
          Serie
        </span>
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          {serie.nombre}
        </h1>
        <p className="mt-5 text-lg text-inksoft">{serie.descripcion}</p>
      </div>

      {obras.length === 0 ? (
        <p className="text-center text-inksoft">
          Todavía no hay obras cargadas en esta serie.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-7">
          {obras.map((cuadro, i) => (
            <CuadroCard
              key={cuadro.slug}
              cuadro={cuadro}
              prioridad={i === 0}
              contexto={serie.slug}
              origen="series"
            />
          ))}
        </div>
      )}
    </section>
  )
}

/** Flecha redonda igual a la de navegación entre obras (galeria/[slug]). Deshabilitada en los extremos. */
function FlechaSerie({
  serie,
  direccion,
}: {
  serie: Serie | null
  direccion: 'anterior' | 'siguiente'
}) {
  const icono = (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direccion === 'anterior' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
    </svg>
  )

  if (!serie) {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line/50 text-line">
        {icono}
      </span>
    )
  }

  return (
    <Link
      href={`/series/${serie.slug}`}
      aria-label={`Serie ${direccion}: ${serie.nombre}`}
      title={serie.nombre}
      className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line text-inksoft transition-colors hover:border-ink hover:text-ink"
    >
      {icono}
    </Link>
  )
}
