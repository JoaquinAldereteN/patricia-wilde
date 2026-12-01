export interface Cuadro {
  /** Identificador único, usado en la URL: /galeria/[slug] */
  slug: string
  titulo: string
  /** slug de la serie a la que pertenece, ver data/series.ts */
  serie: string
  /**
   * Solo para obras independientes: ordena la lista de la galería
   * (primero paisajes, después retratos, después el resto). Vacío = "resto".
   */
  tipo?: 'paisaje' | 'retrato'
  anio: number
  tecnica: string
  medidas: string
  /** Texto descriptivo / historia detrás de la obra */
  descripcion: string
  /** Rutas relativas dentro de /public, la primera es la imagen principal */
  imagenes: string[]
  /**
   * Precio en ARS. null = "consultar precio".
   * Cuando activen ventas online, completar este campo habilita el botón de compra.
   */
  precio: number | null
  /** Mostrar en la portada / secciones destacadas */
  destacado?: boolean
}

export interface Serie {
  slug: string
  nombre: string
  descripcion: string
  /** Imagen de portada para la card de la serie */
  imagenPortada: string
}
