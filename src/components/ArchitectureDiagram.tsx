import type { ArchitectureLayer, Lang } from '../data/types'

/**
 * Diagrama de capas de izquierda a derecha (de arriba abajo en móvil).
 * Es una lista ordenada, así que un lector de pantalla lo recorre en el mismo orden.
 */
export function ArchitectureDiagram({ layers, lang, label }: { layers: ArchitectureLayer[]; lang: Lang; label: string }) {
  return (
    <figure className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <ol aria-label={label} className="flex flex-col items-stretch gap-0 md:flex-row md:items-stretch">
        {layers.map((layer, i) => (
          <li key={layer.label.en} className="flex flex-col items-stretch md:flex-1 md:flex-row md:items-center">
            <div className="flex-1 rounded-xl border border-border bg-bg p-4">
              <p className="font-mono text-xs text-muted-fg">
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')} </span>
                <span className="font-sans text-sm font-semibold text-fg">{layer.label[lang]}</span>
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {(Array.isArray(layer.items) ? layer.items : layer.items[lang]).map((it) => (
                  <li key={it} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 && (
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                className="mx-auto my-1 size-6 shrink-0 rotate-90 text-muted-fg md:mx-1 md:my-0 md:rotate-0"
              >
                <path d="M4 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
