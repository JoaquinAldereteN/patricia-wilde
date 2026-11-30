import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-site px-6 py-32 text-center md:px-16">
      <h1 className="font-display text-4xl text-ink">Página no encontrada</h1>
      <p className="mt-4 text-inksoft">
        La obra o la página que buscás no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-sm bg-ink px-7 py-3.5 text-[15px] text-paper transition-colors hover:bg-earth"
      >
        Volver al inicio
      </Link>
    </section>
  )
}
