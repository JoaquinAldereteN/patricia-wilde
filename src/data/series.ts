import { Serie } from './types'

export const series: Serie[] = [
  {
    slug: 'la-libertad',
    nombre: 'La Libertad',
    descripcion:
      'En esta serie realicé pinceladas sueltas y gestuales creando la sensación de movimiento y fluidez, aplicando colores fríos y suaves como el celeste y el beige que transmiten calma y serenidad. El tema principal es la conexión entre el ser humano y lo divino. Utilicé como símbolo los clavos y las piolas usando la técnica del realismo con la intención de representar al hombre aferrado a la materia, es decir a la tercera dimensión.',
    imagenPortada:
      'https://res.cloudinary.com/y35yxmpz/image/upload/1-Redencion.jpg',
  },
  {
    slug: 'transmutacion',
    nombre: 'Transmutación',
    descripcion:
      'Mi interés está principalmente en la elaboración del fondo representando lo cósmico, el universo. Uso la mariposa como símbolo de transformación y evolución espiritual. Haciendo una analogía desde lo psicológico, siendo la posibilidad del hombre de trascender sus limitaciones terrenales y elevarse a la luz mediante su transformación psíquica, del mismo modo que la mariposa atraviesa sus diferentes estados hasta volar en libertad.',
    imagenPortada:
      'https://res.cloudinary.com/y35yxmpz/image/upload/4-Acordes_Finales.jpg',
  },
  {
    slug: 'cosmogonia',
    nombre: 'Cosmogonía',
    descripcion:
      'En esta serie mi intención es manifestar el misterio del origen del universo y el nacimiento de la vida de una manera simbólica y espiritual. El proceso creativo surge de la intuición y de un estado de contemplación. La pintura fluye libremente siendo cada obra única e irrepetible, formando parte de un mismo universo conceptual.',
    imagenPortada:
      'https://res.cloudinary.com/y35yxmpz/image/upload/11-Viaje_De_La_Esencia.jpg',
  },
]

export function getSerieBySlug(slug: string): Serie | undefined {
  return series.find((s) => s.slug === slug)
}
