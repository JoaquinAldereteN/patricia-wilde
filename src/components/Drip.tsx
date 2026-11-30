type DripColor = 'earth' | 'sky'

const gradients: Record<DripColor, string> = {
  earth: 'linear-gradient(to bottom, #9B5B3C, transparent)',
  sky: 'linear-gradient(to bottom, #3D5A6C, transparent)',
}

/**
 * Elemento de marca: una línea fina que se desvanece, evocando el
 * goteo presente en las obras simbólicas de la serie Umbral.
 * Usar entre secciones, con moderación.
 */
export default function Drip({ color = 'earth' }: { color?: DripColor }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto h-12 w-px"
      style={{ background: gradients[color] }}
    />
  )
}
