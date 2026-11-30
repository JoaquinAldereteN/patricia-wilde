import Image from 'next/image'
import type { Metadata } from 'next'
import Drip from '@/components/Drip'
import { premios, salones, EntradaTrayectoria } from '@/data/trayectoria'

export const metadata: Metadata = {
  title: 'Sobre mi — Patricia Wilde',
  description: 'La historia y trayectoria de la artista plástica Patricia Wilde, Tucumán, Argentina.',
}

export default function SobreEllaPage() {
  return (
    <article className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <header className="mx-auto max-w-2xl text-center">
        <span className="mb-4 block text-sm uppercase tracking-wider text-earth">
          Sobre mí
        </span>
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          Patricia Wilde
        </h1>
        <p className="mt-3 text-inksoft">Tucumán, Argentina</p>
      </header>

      <Drip color="earth" />

      <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[2fr_3fr] md:gap-14">
        <figure className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm md:sticky md:top-24">
          <Image
            src="https://res.cloudinary.com/y35yxmpz/image/upload/artista.jpg"
            alt="Patricia Wilde pintando en su taller"
            fill
            priority
            sizes="(max-width: 768px) 384px, 400px"
            className="object-cover object-[center_35%]"
          />
        </figure>

        <div className="space-y-6 text-lg text-inksoft">
          <p>
            En mis pinturas están reflejadas mis inquietudes espirituales y mis
            experiencias internas que provienen de un mundo muy particular nacido
            desde la infancia, deseando despertar al ser interno que hay en cada
            uno de nosotros. Esto se logra en la medida en que se crea una
            interrelación de la receptividad recreativa del espectador y la
            capacidad que tenga uno de transmitir el mensaje.
          </p>
          <p>
            En cuanto a la plástica, mi interés está en la búsqueda de conseguir
            efectos visuales por medio de la luz. Creo a partir del inconsciente,
            pinto con toda libertad, improviso, no me impongo ninguna clase de
            reglas, solo le hago caso al conocimiento intuitivo. Es por eso que
            siempre digo que el paisaje interior también existe.
          </p>
          <p>
            Sé que gustar a todos no es posible, pero mi mandato interior no puede
            ser reemplazado por una voz externa que no me pertenece, porque en
            este mundo masificado muchas veces pretenden que nuestro trabajo se
            adapte al común denominador. Si hacemos eso, se altera el mismo y se
            pierde autenticidad.
          </p>
          <p>
            El proceso creativo es para mí un camino espiritual, un dejar
            manifestar el yo interno. Es meditar.
          </p>
        </div>
      </div>

      <Drip color="sky" />
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-2xl text-ink">Trayectoria</h2>

        <ListaTrayectoria titulo="Premios y distinciones" entradas={premios} />
        <ListaTrayectoria titulo="Participación en salones" entradas={salones} />
      </div>
    </article>
  )
}

function ListaTrayectoria({
  titulo,
  entradas,
}: {
  titulo: string
  entradas: EntradaTrayectoria[]
}) {
  return (
    <section className="mt-14 first-of-type:mt-8">
      <h3 className="mb-2 text-sm uppercase tracking-wider text-earth">
        {titulo}
      </h3>
      <dl>
        {entradas.map((entrada, i) => (
          <div
            key={`${entrada.anio ?? 'sin-anio'}-${i}`}
            className="grid gap-1 border-b border-line py-4 last:border-b-0 sm:grid-cols-[5rem_1fr] sm:gap-6"
          >
            <dt className="font-display text-lg text-ink">
              {entrada.anio ?? ''}
            </dt>
            <dd className="space-y-2 text-base text-inksoft md:text-lg">
              {entrada.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
