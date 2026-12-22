import { useState } from 'react'
import type { CSSProperties } from 'react'
import { MoveHorizontal } from 'lucide-react'
import type { Lang, ProjectCompare } from '../data/types'
import { dict } from '../i18n'

/**
 * Compara la versión anterior y la nueva arrastrando la línea. Por dentro es un control de rango,
 * así que también funciona con las flechas del teclado y con lector de pantalla.
 */
export function BeforeAfter({ compare, lang }: { compare: ProjectCompare; lang: Lang }) {
  const t = dict[lang].case
  const [pos, setPos] = useState(50)
  const { before, after } = compare
  const image = 'absolute inset-0 size-full object-cover object-top'
  return (
    <div data-reveal="" data-kind="compare" className="compare relative aspect-video overflow-hidden rounded-[0.625rem] border border-border bg-muted" style={{ '--pos': `${pos}%` } as CSSProperties}>
      <img src={after.src} srcSet={`${after.srcSmall} 800w, ${after.src} 1600w`} sizes="(min-width: 1024px) 976px, 100vw" alt={after.alt?.[lang] ?? ''} loading="lazy" decoding="async" className={image} />
      <img src={before.src} srcSet={`${before.srcSmall} 800w, ${before.src} 1600w`} sizes="(min-width: 1024px) 976px, 100vw" alt={before.alt?.[lang] ?? ''} loading="lazy" decoding="async" className={`compare-before ${image}`} />
      <span aria-hidden="true" className="compare-tag left-3">
        {t.before}
      </span>
      <span aria-hidden="true" className="compare-tag right-3">
        {t.after}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={t.compareLabel}
        aria-valuetext={t.compareValue(100 - pos)}
        className="compare-range"
      />
      <span aria-hidden="true" className="compare-line">
        <span>
          <MoveHorizontal className="size-5" />
        </span>
      </span>
    </div>
  )
}
