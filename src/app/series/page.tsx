import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { series } from '@/data/series'

export const metadata: Metadata = {
  title: 'Series — Patricia Wilde',
  description: 'Las series de obra de la artista plástica Patricia Wilde.',
}

export default function SeriesPage() {
  return (
    <section className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <div className="mb-14 text-center">
        <h1 className="font-display text-4xl text-ink md:text-5xl">Series</h1>
        <p className="mx-auto mt-4 max-w-md text-inksoft">
          Cada serie agrupa una búsqueda distinta dentro de la obra
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {series.map((serie) => (
          <Link
            key={serie.slug}
            href={`/series/${serie.slug}`}
            className="group block rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-earth"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-paperdeep">
              <Image
                src={serie.imagenPortada}
                alt={serie.nombre}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <h2 className="mt-4 font-display text-2xl text-ink">
              {serie.nombre}
            </h2>
            {/* Resumen: solo las primeras líneas. La descripción completa está en /series/[slug] */}
            <p className="mt-1 line-clamp-3 text-base text-inksoft">
              {serie.descripcion}
            </p>
            <span className="mt-2 inline-block text-base text-earth underline underline-offset-4 group-hover:no-underline">
              Ver la serie
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
