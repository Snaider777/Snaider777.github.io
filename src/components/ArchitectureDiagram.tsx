import type { CSSProperties } from 'react'
import type { ArchitectureLayer, Lang } from '../data/types'

/**
 * Diagrama de capas de izquierda a derecha (de arriba abajo en móvil).
 * Es una lista ordenada, así que un lector de pantalla lo recorre en el mismo orden.
 */
export function ArchitectureDiagram({ layers, lang, label }: { layers: ArchitectureLayer[]; lang: Lang; label: string }) {
  // Con cinco capas cada caja queda muy angosta en tableta, así que la fila empieza en pantallas más anchas.
  const many = layers.length > 4
  return (
    <figure data-reveal="" data-kind="flow">
      <ol role="list" aria-label={label} className={`flex flex-col items-stretch ${many ? 'lg:flex-row' : 'md:flex-row'}`}>
        {layers.map((layer, i) => (
          <li
            key={layer.label.en}
            style={{ '--i': i } as CSSProperties}
            className={`flex flex-col items-stretch ${many ? 'lg:flex-1 lg:flex-row lg:items-center' : 'md:flex-1 md:flex-row md:items-center'}`}
          >
            <div className={`flow-node min-w-0 flex-1 rounded-[0.625rem] border border-t-2 border-border border-t-accent bg-card ${many ? 'p-4 lg:h-full lg:p-3' : 'p-4 md:h-full'}`}>
              <p className="title text-base">{layer.label[lang]}</p>
              <ul className="label mt-3 flex flex-wrap gap-1.5 text-sm">
                {(Array.isArray(layer.items) ? layer.items : layer.items[lang]).map((it) => (
                  <li key={it} className="rounded bg-accent-soft px-2 py-0.5 font-medium text-accent">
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
                className={`flow-arrow mx-auto my-1 size-6 shrink-0 rotate-90 text-accent ${many ? 'lg:mx-0.5 lg:my-0 lg:size-5 lg:rotate-0' : 'md:mx-1 md:my-0 md:rotate-0'}`}
              >
                <path
                  d="M4 12h14m-5-5 5 5-5 5"
                  pathLength={1}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
