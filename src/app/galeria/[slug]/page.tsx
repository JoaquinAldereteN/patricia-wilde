import ImagenAmpliable from '@/components/ImagenAmpliable'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  cuadros,
  getCuadroBySlug,
  getCuadrosIndependientes,
  esFiltroIndependientes,
  FILTROS_INDEPENDIENTES,
} from '@/data/cuadros'
import { getSerieBySlug } from '@/data/series'

export function generateStaticParams() {
  return cuadros.map((cuadro) => ({ slug: cuadro.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const cuadro = getCuadroBySlug(params.slug)
  if (!cuadro) return {}
  return {
    title: `${cuadro.titulo} — Patricia Wilde`,
    description: cuadro.descripcion,
  }
}

export default function CuadroDetallePage({
  params,
  searchParams,
}: {
  params: { slug: string }
  searchParams: { contexto?: string; origen?: string }
}) {
  const cuadro = getCuadroBySlug(params.slug)
  if (!cuadro) notFound()

  const serie = getSerieBySlug(cuadro.serie)

  const contexto = searchParams?.contexto
  const origen = searchParams?.origen

  let listaNavegacion = cuadros
  if (esFiltroIndependientes(contexto)) {
    // 'independientes' (todas), 'paisajes' o 'retratos'
    listaNavegacion = getCuadrosIndependientes(FILTROS_INDEPENDIENTES[contexto].tipo)
  } else if (contexto) {
    listaNavegacion = cuadros.filter((c) => c.serie === contexto)
  }

  const indiceActual = listaNavegacion.findIndex((c) => c.slug === cuadro.slug)
  const obraAnterior = indiceActual > 0 ? listaNavegacion[indiceActual - 1] : null
  const obraSiguiente =
    indiceActual < listaNavegacion.length - 1
      ? listaNavegacion[indiceActual + 1]
      : null

  const parametrosNav = new URLSearchParams()
  if (contexto) parametrosNav.set('contexto', contexto)
  if (origen) parametrosNav.set('origen', origen)
  const sufijoContexto = parametrosNav.toString()
    ? `?${parametrosNav.toString()}`
    : ''

  let volverHref = '/galeria'
  let volverLabel = '← Volver a la galería'
  if (contexto && origen === 'series') {
    volverHref = `/series/${contexto}`
    volverLabel = '← Volver a la serie'
  } else if (contexto && origen === 'galeria') {
    volverHref = `/galeria?filtro=${contexto}`
  }

  return (
    <article className="mx-auto max-w-site px-6 pb-12 pt-6 md:px-16 md:pb-20 md:pt-10">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href={volverHref}
          className="text-base text-inksoft transition-colors hover:text-earth"
        >
          {volverLabel}
        </Link>

        <nav className="flex items-center gap-3 text-sm">
          {obraAnterior ? (
            <Link
              href={`/galeria/${obraAnterior.slug}${sufijoContexto}`}
              aria-label={`Obra anterior: ${obraAnterior.titulo}`}
              className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line text-inksoft transition-colors hover:border-ink hover:text-ink"
            >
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </Link>
          ) : (
            <span className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line/50 text-line">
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </span>
          )}
          {obraSiguiente ? (
            <Link
              href={`/galeria/${obraSiguiente.slug}${sufijoContexto}`}
              aria-label={`Obra siguiente: ${obraSiguiente.titulo}`}
              className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line text-inksoft transition-colors hover:border-ink hover:text-ink"
            >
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
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          ) : (
            <span className="flex h-11 w-11 items-center justify-center rounded-full md:h-9 md:w-9 border border-line/50 text-line">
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
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          )}
        </nav>
      </div>

      <div className="grid overflow-hidden rounded-sm bg-paperdeep md:grid-cols-[1.2fr_1fr]">
        <div className="relative min-h-[360px] w-full bg-paperdeep sm:min-h-[420px] md:min-h-[640px]">
          <ImagenAmpliable
            src={cuadro.imagenes[0]}
            alt={cuadro.titulo}
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>
        <div className="p-6 md:p-16">
          {serie && (
            <span className="mb-3 block text-sm uppercase tracking-wider text-sky">
              {serie.nombre}
            </span>
          )}
          <h1 className="font-display text-3xl text-ink md:text-4xl">
            {cuadro.titulo}
          </h1>
          <p className="mt-2 text-inksoft">
            {cuadro.anio} · {cuadro.tecnica} · {cuadro.medidas}
          </p>
          <p className="mt-7 text-lg text-inksoft">{cuadro.descripcion}</p>

          <dl className="mt-9 border-t border-line pt-6">
            <div className="flex justify-between border-b border-line py-2.5 text-[15px]">
              <dt className="text-inksoft">Técnica</dt>
              <dd>{cuadro.tecnica}</dd>
            </div>
            <div className="flex justify-between border-b border-line py-2.5 text-[15px]">
              <dt className="text-inksoft">Medidas</dt>
              <dd>{cuadro.medidas}</dd>
            </div>
            <div className="flex justify-between border-b border-line py-2.5 text-[15px]">
              <dt className="text-inksoft">Año</dt>
              <dd>{cuadro.anio}</dd>
            </div>
            {serie && (
              <div className="flex justify-between py-2.5 text-[15px]">
                <dt className="text-inksoft">Serie</dt>
                <dd>{serie.nombre}</dd>
              </div>
            )}
          </dl>

          <div className="mt-9">
            <p className="font-display text-2xl text-ink">¿Te interesa esta obra?</p>
            <p className="mt-1 text-base text-inksoft">Contactar para más detalles</p>
            <Link
              href={`/contacto?obra=${cuadro.slug}`}
              className="mt-5 block w-full rounded-sm bg-ink px-9 py-4 text-center text-lg text-paper transition-colors hover:bg-earth sm:inline-block sm:w-auto"
            >
              Consultar
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
