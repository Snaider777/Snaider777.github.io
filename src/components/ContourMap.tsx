import type { CSSProperties } from 'react'
import map from '../data/contours.json'

/**
 * Curvas de nivel inspiradas en el volcán de Izalco, en Sonsonate. Son decorativas.
 * La cima está en el centro y la primera curva rodea un círculo de 288 unidades de diámetro.
 */
export function ContourMap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${map.width} ${map.height}`} aria-hidden="true" focusable="false" className={`contour ${className}`}>
      {map.rings.map((ring) => (
        <g key={ring.i} className={ring.major ? 'major' : undefined} style={{ '--i': ring.i } as CSSProperties}>
          {ring.d.map((d) => (
            <path key={d.slice(0, 24)} d={d} pathLength={1} />
          ))}
        </g>
      ))}
    </svg>
  )
}
