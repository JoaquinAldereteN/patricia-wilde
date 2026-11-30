import Image from 'next/image'
import Link from 'next/link'
import { Cuadro } from '@/data/types'

export default function CuadroCard({
  cuadro,
  prioridad = false,
  contexto,
  origen,
}: {
  cuadro: Cuadro
  prioridad?: boolean
  contexto?: string
  origen?: 'galeria' | 'series'
}) {
  const parametros = new URLSearchParams()
  if (contexto) parametros.set('contexto', contexto)
  if (origen) parametros.set('origen', origen)
  const query = parametros.toString()
  const href = query ? `/galeria/${cuadro.slug}?${query}` : `/galeria/${cuadro.slug}`

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-earth"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-paperdeep">
        <Image
          src={cuadro.imagenes[0]}
          alt={cuadro.titulo}
          fill
          priority={prioridad}
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-3 font-display text-lg leading-snug text-ink md:text-xl">
        {cuadro.titulo}
      </p>
      <p className="mt-1 text-sm text-inksoft md:text-base">{cuadro.anio}</p>
    </Link>
  )
}
