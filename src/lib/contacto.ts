/**
 * Datos de contacto del sitio. Centralizados acá para que haya un solo
 * lugar donde editarlos cuando estén definidos.
 */
export const contacto = {
  /**
   * Número de WhatsApp en formato internacional, SIN signos ni espacios.
   * Ejemplo Argentina: 54 9 381 1234567 → "5493811234567"
   * (54 = país, 9 = celular, 381 = código de área sin el 0, resto = número sin el 15)
   * Dejar vacío ("") mientras no esté definido: los botones de WhatsApp
   * se ocultan automáticamente hasta que se complete este valor.
   */
  whatsappNumero: '5493815025989',

  /**
   * Mail de contacto. Se usa como alternativa a WhatsApp en toda la web.
   */
  email: 'patriciawilderojo@hotmail.com',
}

/**
 * Genera el link de WhatsApp con un mensaje precargado.
 * Devuelve null si todavía no se configuró el número (ver arriba),
 * para que los componentes puedan ocultar el botón en ese caso.
 */
export function getWhatsappLink(mensaje: string): string | null {
  if (!contacto.whatsappNumero) return null
  const texto = encodeURIComponent(mensaje)
  return `https://wa.me/${contacto.whatsappNumero}?text=${texto}`
}

/**
 * Mensaje precargado de WhatsApp. Termina en "Quería consultarte por "
 * a propósito, para que la persona complete con su pregunta.
 * `obra` es la descripción ya armada, ej: "Redención" (La Libertad, 2000)
 */
export function getMensajeWhatsapp(obra?: string): string {
  return obra
    ? `Hola Patricia, vi en tu página web la obra ${obra}. Quería consultarte por `
    : 'Hola Patricia, te escribo desde tu página web. Quería consultarte por '
}

/**
 * Identifica una obra sin ambigüedad (hay títulos repetidos):
 * "Redención" (La Libertad, 2000) — o "Morfogénesis" (2005) si no tiene serie.
 */
export function describirObra(titulo: string, anio: number, serie?: string): string {
  return `"${titulo}" (${serie ? `${serie}, ` : ''}${anio})`
}

export function getMailtoLink(asunto: string, cuerpo: string): string {
  return `mailto:${contacto.email}?subject=${encodeURIComponent(
    asunto
  )}&body=${encodeURIComponent(cuerpo)}`
}
