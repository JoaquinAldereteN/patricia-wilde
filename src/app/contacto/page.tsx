import type { Metadata } from 'next'
import FormularioContacto from '@/components/FormularioContacto'
import BotonesConsulta from '@/components/BotonesConsulta'
import { getCuadroBySlug } from '@/data/cuadros'
import { getSerieBySlug } from '@/data/series'
import { describirObra } from '@/lib/contacto'

export const metadata: Metadata = {
  title: 'Contacto — Patricia Wilde',
  description: 'Consultas sobre obras de la artista plástica Patricia Wilde.',
}

export default function ContactoPage({
  searchParams,
}: {
  searchParams: { obra?: string }
}) {
  // ?obra= trae el slug de la obra (desde el botón "Consultar" de cada cuadro).
  // Si no coincide con ninguna obra, se usa el texto tal cual.
  const cuadro = searchParams.obra ? getCuadroBySlug(searchParams.obra) : undefined
  const obra = cuadro
    ? describirObra(cuadro.titulo, cuadro.anio, getSerieBySlug(cuadro.serie)?.nombre)
    : searchParams.obra

  return (
    <section className="mx-auto max-w-2xl px-6 py-16 md:px-16 md:py-24">
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          Contacto
        </h1>
        <p className="mt-4 text-inksoft">
          Para consultas sobre obras, comisiones o cualquier otra pregunta
        </p>
      </div>

      <div className="mb-12 flex justify-center">
        <BotonesConsulta obra={obra} />
      </div>

      <div className="mb-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-line" />
        <span className="text-sm text-inksoft">o escribí acá</span>
        <div className="h-px flex-1 bg-line" />
      </div>
      
      <FormularioContacto obraPreseleccionada={obra} />
    </section>
    
  )
}

