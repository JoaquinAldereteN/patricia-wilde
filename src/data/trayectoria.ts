/**
 * Trayectoria de Patricia Wilde, que se muestra en la página "Sobre mí".
 * Para agregar un premio o un salón, sumá un texto al año que corresponda
 * (o un objeto nuevo con ese año). anio: null = sin año.
 * El orden en que aparecen acá es el orden en la página.
 */
export interface EntradaTrayectoria {
  anio: number | null
  items: string[]
}

export const premios: EntradaTrayectoria[] = [
  {
    anio: 2018,
    items: [
      '2° Premio (Medalla de Plata) "Trofeo Medusa Aurea" de la Accademia Internazionale d\'Arte Moderna, Roma, Italia',
    ],
  },
  {
    anio: 2015,
    items: ['Concurso XXXIII Premio Firenze, Italia (Premio con Mención)'],
  },
  {
    anio: null,
    items: ['Premio Ora, España'],
  },
]

export const salones: EntradaTrayectoria[] = [
  {
    anio: 2021,
    items: ['44° Abril Cultural Salteño, "Naturaleza y Cultura"'],
  },
  {
    anio: 2015,
    items: [
      'Feria Arte La Plata (Buenos Aires). MACLA, Museo de Arte Contemporáneo Latinoamericano',
    ],
  },
  {
    anio: 2006,
    items: [
      'XXXV Salón de Tucumán, Ámbito Nacional de Pintura',
      'Invitación de la Fundación Avon para la realización de un mural en Oberá (Misiones)',
    ],
  },
  {
    anio: 2005,
    items: [
      'Muestra itinerante "Conocer para Valorar": 30 destacados artistas tucumanos exponen, organizada por el Museo Provincial de Bellas Artes "Timoteo Navarro"',
      'XI Salón Regional de Pintura, Fundación Avon, "Premio Lola Mora"',
    ],
  },
  {
    anio: 2004,
    items: ['Primer Salón Anual de Dibujo "Sixto Aurelio Salas"'],
  },
  {
    anio: 2002,
    items: [
      'Pintores Tucumanos Contemporáneos, Museo Provincial de Bellas Artes "Timoteo Navarro"',
    ],
  },
  {
    anio: 2001,
    items: [
      'Primer Salón Anual de Pintura "Banco Empresario de Tucumán"',
      'Concurso Arte de Tapa, Telecom Argentina',
    ],
  },
  {
    anio: 2000,
    items: [
      'Primer Salón Nacional de Pintura de la Secretaría de Turismo de Tucumán',
    ],
  },
  {
    anio: 1999,
    items: [
      'Salón Provincial de Pintura y Escultura "Tercer Milenio"',
      'Invitación especial del Museo Regional José A. Terry (Tilcara, Jujuy) a los artistas que expusieron en dicha institución en el siglo XX',
    ],
  },
  {
    anio: 1998,
    items: [
      'Concurso Internacional de Arte organizado por Art-Vie de París (integra con su obra el grupo de 15 artistas argentinos)',
      'Museo de Arte Moderno, Odesa, Ucrania',
      'Quinto Salón de Pintura Avon',
    ],
  },
  {
    anio: 1996,
    items: [
      'Salón Octogésimo Aniversario del Museo Provincial "Timoteo Navarro"',
      'Cuarto Salón de Pintura Avon',
    ],
  },
  {
    anio: 1995,
    items: ['LXXXIV Salón Nacional de Artes Plásticas'],
  },
  {
    anio: 1994,
    items: ['Segundo Salón Avon del Oeste'],
  },
  {
    anio: 1993,
    items: ['Primer Salón Avon del Oeste'],
  },
]
