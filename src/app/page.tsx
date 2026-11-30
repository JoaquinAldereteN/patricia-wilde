import Image from 'next/image'
import Link from 'next/link'
import Drip from '@/components/Drip'
import Carrusel from '@/components/Carrusel'
import CuadroCard from '@/components/CuadroCard'
import { getCuadroBySlug } from '@/data/cuadros'
import { series } from '@/data/series'
import type { Cuadro, Serie } from '@/data/types'
import { getMensajeWhatsapp, getWhatsappLink } from '@/lib/contacto'

/** Obras del carrusel "Obras destacadas" de la portada, en este orden. */
const SLUGS_DESTACADAS = [
  'transmutacion',
  'sin-actividad',
  'redencion',
  'fiat-lux',
  'viaje-de-la-esencia',
]

export default function HomePage() {
  const destacados = SLUGS_DESTACADAS.map(getCuadroBySlug).filter(
    (c): c is Cuadro => Boolean(c)
  )
  const whatsappLink = getWhatsappLink(getMensajeWhatsapp())

  return (
    <>
      {/* Portada */}
      <section className="mx-auto grid max-w-site gap-14 px-6 py-16 md:grid-cols-[1fr_1.1fr] md:items-start md:gap-16 md:px-16 md:py-16">
        <div>
          <p className="text-lg text-earth">Artista plástica · Tucumán, Argentina</p>
          <h1 className="mt-4 font-display text-6xl leading-[1.05] text-ink md:text-8xl">
            Patricia
            <br />
            Wilde
          </h1>
          <p className="mt-8 max-w-md font-display text-2xl italic leading-snug text-inksoft md:text-3xl">
            &ldquo;El paisaje interior también existe.&rdquo;
          </p>
          <div className="mt-11 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/galeria"
              className="rounded-sm bg-ink px-9 py-4 text-center text-lg text-paper transition-colors hover:bg-earth"
            >
              Ver obras
            </Link>
            <Link
              href="/series"
              className="rounded-sm border-2 border-ink px-9 py-4 text-center text-lg text-ink transition-colors hover:border-earth hover:text-earth"
            >
              Ver series
            </Link>
          </div>
        </div>

        {/* Carrusel de obras destacadas (celular y PC) */}
        <div className="min-w-0 md:mx-auto md:w-full md:max-w-md">
          <Carrusel
            etiqueta="Obras destacadas"
            titulo={<h2 className="font-display text-3xl text-ink">Obras destacadas</h2>}
          >
            {destacados.map((cuadro, i) => (
              <CuadroCard key={cuadro.slug} cuadro={cuadro} prioridad={i === 0} />
            ))}
          </Carrusel>
        </div>
      </section>

      <Drip color="earth" />

      {/* Series: carrusel en celular, grilla en PC */}
      <section className="mx-auto max-w-4xl px-6 py-14 md:py-16">
        <h2 className="mb-8 font-display text-3xl text-ink md:mb-10 md:text-center md:text-4xl">
          Series
        </h2>

        <div className="md:hidden">
          <Carrusel etiqueta="Series">
            {series.map((serie) => (
              <TarjetaSerie key={serie.slug} serie={serie} />
            ))}
          </Carrusel>
        </div>

        <div className="hidden grid-cols-3 gap-8 md:grid">
          {series.map((serie) => (
            <TarjetaSerie key={serie.slug} serie={serie} />
          ))}
        </div>
      </section>

      <Drip color="sky" />

      {/* Sobre la artista */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <blockquote className="font-display text-3xl italic leading-snug text-ink md:text-4xl">
          &ldquo;El proceso creativo es para mí un camino espiritual, un dejar
          manifestar el yo interno. Es meditar.&rdquo;
        </blockquote>
        <Link
          href="/sobre-ella"
          className="mt-9 inline-block rounded-sm border-2 border-ink px-9 py-4 text-lg text-ink transition-colors hover:border-earth hover:text-earth"
        >
          Leer su historia
        </Link>
      </section>

      {/* Contacto */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
          <h2 className="font-display text-4xl text-ink md:text-5xl">
            ¿Te interesa alguna obra?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-inksoft">
            Consultas sobre obras y medidas.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            {whatsappLink && (
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm bg-ink px-7 py-3 text-base text-paper transition-colors hover:bg-earth"
              >
                Escribir por WhatsApp
              </a>
            )}
            <Link
              href="/contacto"
              className="rounded-sm border-2 border-ink px-7 py-3 text-base text-ink transition-colors hover:border-earth hover:text-earth"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function TarjetaSerie({ serie }: { serie: Serie }) {
  return (
    <Link href={`/series/${serie.slug}`} className="group block md:text-center">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-paperdeep">
        <Image
          src={serie.imagenPortada}
          alt={`Serie ${serie.nombre}`}
          fill
          sizes="(max-width: 768px) 80vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4 font-display text-2xl text-ink transition-colors group-hover:text-earth">
        {serie.nombre}
      </h3>
    </Link>
  )
}
