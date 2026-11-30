'use client'

import { useState, FormEvent } from 'react'

type Estado = 'inicial' | 'enviando' | 'enviado' | 'error'

export default function FormularioContacto({
  obraPreseleccionada,
}: {
  obraPreseleccionada?: string
}) {
  const [estado, setEstado] = useState<Estado>('inicial')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setEstado('enviando')

    const formData = new FormData(e.currentTarget)
    const nombre = formData.get('nombre')
    const email = formData.get('email')
    const telefono = formData.get('telefono')
    const obra = formData.get('obra')
    const mensaje = formData.get('mensaje')

    // Honeypot anti-spam: si este campo oculto viene con contenido,
    // es un bot. Cortamos sin avisar (para no darle pistas).
    if (formData.get('_gotcha')) {
      setEstado('enviado')
      return
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `Nueva consulta desde la web — ${nombre}`,
          from_name: 'Sitio Patricia Wilde',
          email,
          replyto: email,
          nombre,
          telefono: telefono || 'No especificado',
          obra_de_interes: obra || 'No especificada',
          mensaje,
        }),
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Error al enviar')
      }
      setEstado('enviado')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'enviado') {
    return (
      <div className="rounded-sm bg-paperdeep p-10 text-center">
        <p className="font-display text-2xl text-ink">
          Gracias por escribir
        </p>
        <p className="mt-3 text-inksoft">
          Recibimos tu mensaje y te vamos a responder a la brevedad.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="checkbox"
        name="_gotcha"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />
      <div>
        <label htmlFor="nombre" className="mb-2 block text-base text-inksoft">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-earth"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-base text-inksoft">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-earth"
        />
      </div>

      <div>
        <label htmlFor="telefono" className="mb-2 block text-base text-inksoft">
          Teléfono <span className="text-inksoft/70">(opcional)</span>
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-earth"
        />
      </div>

      <div>
        <label htmlFor="obra" className="mb-2 block text-base text-inksoft">
          Obra de interés <span className="text-inksoft/70">(opcional)</span>
        </label>
        <input
          id="obra"
          name="obra"
          type="text"
          defaultValue={obraPreseleccionada}
          className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-earth"
        />
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-2 block text-base text-inksoft">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          required
          className="w-full rounded-sm border border-line bg-paper px-4 py-3 text-ink outline-none focus:border-earth"
        />
      </div>

      {estado === 'error' && (
        <p className="text-sm text-red-700">
          No pudimos enviar el mensaje. Probá nuevamente o escribí
          directamente por mail.
        </p>
      )}

      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="w-full rounded-sm bg-ink px-7 py-4 text-lg text-paper transition-colors hover:bg-earth disabled:opacity-60"
      >
        {estado === 'enviando' ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  )
}
