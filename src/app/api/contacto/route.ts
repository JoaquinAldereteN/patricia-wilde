import { NextRequest, NextResponse } from 'next/server'

/**
 * Este endpoint recibe el formulario de contacto del sitio y lo reenvía
 * por mail usando Web3Forms (https://web3forms.com), un servicio gratuito
 * que no requiere backend propio ni base de datos.
 *
 * Para activarlo:
 * 1. Crear una cuenta gratis en https://web3forms.com
 * 2. Obtener el "Access Key" que te dan
 * 3. Crear un archivo .env.local en la raíz del proyecto con:
 *      WEB3FORMS_ACCESS_KEY=tu-key-aca
 * 4. Listo — los mensajes van a llegar al mail con el que te registraste
 *
 * Si más adelante quieren cambiar a otro proveedor (Formspree, SendGrid,
 * o un número de WhatsApp vía API), este es el único archivo que hay
 * que tocar — el formulario del frontend no cambia.
 */
export async function POST(request: NextRequest) {
  const body = await request.json()
  const { nombre, email, telefono, obra, mensaje } = body

  if (!nombre || !email || !mensaje) {
    return NextResponse.json(
      { error: 'Faltan campos obligatorios' },
      { status: 400 }
    )
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY

  if (!accessKey) {
    // Mientras no esté configurada la key, lo dejamos logueado en consola
    // para poder probar el flujo en desarrollo sin cuenta externa.
    console.log('[contacto] WEB3FORMS_ACCESS_KEY no configurada. Mensaje recibido:', {
      nombre,
      email,
      telefono,
      obra,
      mensaje,
    })
    return NextResponse.json({ ok: true, modo: 'desarrollo' })
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Nueva consulta desde la web — ${nombre}`,
        from_name: 'Sitio Patricia Wilde',
        nombre,
        email,
        telefono: telefono || 'No especificado',
        obra_de_interes: obra || 'No especificada',
        mensaje,
      }),
    })

    if (!res.ok) {
      throw new Error('Web3Forms respondió con error')
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[contacto] Error al enviar a Web3Forms:', error)
    return NextResponse.json(
      { error: 'No se pudo enviar el mensaje' },
      { status: 500 }
    )
  }
}
