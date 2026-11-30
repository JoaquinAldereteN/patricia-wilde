import type { Metadata } from 'next'
import GaleriaFiltrable from '@/components/GaleriaFiltrable'
import { cuadros } from '@/data/cuadros'
import { series } from '@/data/series'

export const metadata: Metadata = {
  title: 'Galería — Patricia Wilde',
  description: 'Obras de la artista plástica Patricia Wilde, organizadas por serie.',
}

export default function GaleriaPage({
  searchParams,
}: {
  searchParams: { filtro?: string }
}) {
  return (
    <section className="mx-auto max-w-site px-6 py-16 md:px-16 md:py-24">
      <div className="mb-14 text-center">
        <h1 className="font-display text-4xl text-ink md:text-5xl">
          Galería
        </h1>
        <p className="mx-auto mt-4 max-w-md text-inksoft">
          Una selección de piezas, entre el paisaje y lo onírico
        </p>
      </div>

      <GaleriaFiltrable cuadros={cuadros} series={series} filtroInicial={searchParams.filtro} />
    </section>
  )
}
