import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import CuadroCard from '@/components/CuadroCard'
import {
  cuadros,
  getCuadroBySlug,
  getCuadrosIndependientes,
  esFiltroIndependientes,
  FILTROS_INDEPENDIENTES,
  type FiltroIndependientes,
} from '@/data/cuadros'
import { series, getSerieBySlug } from '@/data/series'

export const metadata: Metadata = {
  title: 'Galería — Patricia Wilde',
  description: 'Obras de la artista plástica Patricia Wilde: obras independientes y obras en serie.',
}

export default function GaleriaPage({
  searchParams,
}: {
  searchParams: { filtro?: string }
}) {
  const filtro = searchParams.filtro

  // Links viejos que filtraban por serie: ahora las series viven en /series
  if (filtro === 'series') redirect('/series')
  if (filtro && getSerieBySlug(filtro)) redirect(`/series/${filtro}`)

  if (esFiltroIndependientes(filtro)) return <ObrasIndependientes filtro={filtro} />
  return <ElegirVista />
}

/** Primera pantalla de la galería: elegir entre obras independientes u obras en serie. */
function ElegirVista() {
  const independientes = cuadros.filter((c) => !c.serie)
  const obrasEnSerie = cuadros.filter((c) => c.serie)

  const opciones = [
    {
      href: '/galeria?filtro=independientes',
      titulo: 'Ver obras independientes',
      detalle: `${independientes.length} obras que no pertenecen a ninguna serie`,
      imagen: getCuadroBySlug('entre-los-surcos')?.imagenes[0],
      // Zoom desde arriba para que no se vea la firma de la parte de abajo
      encuadre: 'object-top origin-top scale-[1.15] group-hover:scale-[1.18]',
    },
    {
      href: '/series',
      titulo: 'Ver obras en serie',
      detalle: `${obrasEnSerie.length} obras agrupadas en ${series.length} series`,
      imagen: getCuadroBySlug('circulo-magico')?.imagenes[0],
      encuadre: 'group-hover:scale-[1.03]',
    },
  ]

  return (
    <section className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <div className="mb-14 text-center">
        <h1 className="font-display text-4xl text-ink md:text-5xl">Galería</h1>
      </div>

      <div className="mx-auto grid max-w-4xl gap-10 sm:grid-cols-2 md:gap-12">
        {opciones.map((opcion, i) => (
          <Link
            key={opcion.href}
            href={opcion.href}
            className="group block rounded-sm text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-earth"
          >
            {/* En celular la imagen va más baja (recortada al centro) para que entren las dos opciones */}
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-sm bg-paperdeep sm:aspect-[4/5]">
              {opcion.imagen && (
                <Image
                  src={opcion.imagen}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className={`object-cover transition-transform duration-700 ease-out ${opcion.encuadre}`}
                />
              )}
            </div>
            <h2 className="mt-5 font-display text-2xl text-ink transition-colors group-hover:text-earth md:text-3xl">
              {opcion.titulo}
            </h2>
            <p className="mt-1 text-base text-inksoft">{opcion.detalle}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

/** Grilla de obras independientes, con filtros Todas / Paisajes / Retratos. */
function ObrasIndependientes({ filtro }: { filtro: FiltroIndependientes }) {
  const independientes = getCuadrosIndependientes(FILTROS_INDEPENDIENTES[filtro].tipo)

  const btn = (activo: boolean) =>
    `rounded-full border px-5 py-2.5 text-base transition-colors ${
      activo
        ? 'border-ink bg-ink text-paper'
        : 'border-line text-inksoft hover:border-earth hover:text-earth'
    }`

  return (
    <section className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <Link href="/galeria" className="text-base text-inksoft transition-colors hover:text-earth">
        ← Volver a la galería
      </Link>
      <div className="mb-14 mt-8 text-center">
        <h1 className="font-display text-4xl text-ink md:text-5xl">Obras independientes</h1>
        <p className="mx-auto mt-4 max-w-md text-inksoft">
          Piezas que no pertenecen a ninguna serie
        </p>
      </div>

      <nav className="mb-10 flex flex-wrap justify-center gap-2.5 md:mb-12 md:gap-3" aria-label="Filtrar obras">
        {(Object.keys(FILTROS_INDEPENDIENTES) as FiltroIndependientes[]).map((clave) => (
          <Link
            key={clave}
            href={`/galeria?filtro=${clave}`}
            scroll={false}
            aria-current={filtro === clave ? 'page' : undefined}
            className={btn(filtro === clave)}
          >
            {FILTROS_INDEPENDIENTES[clave].etiqueta}
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
        {independientes.map((cuadro, i) => (
          <CuadroCard
            key={cuadro.slug}
            cuadro={cuadro}
            prioridad={i < 4}
            contexto={filtro}
            origen="galeria"
          />
        ))}
      </div>
    </section>
  )
}
