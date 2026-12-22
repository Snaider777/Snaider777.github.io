import type { Lang, Project } from '../data/types'
import { dict } from '../i18n'

const hues: Record<Project['category'], number> = { work: 221, freelance: 160, personal: 262, academic: 28 }

/**
 * Portada para proyectos que aún no tienen capturas. Es decorativa (aria-hidden):
 * el título y la categoría ya se leen en la tarjeta o en la página.
 */
export function GeneratedCover({ project, lang, large = false }: { project: Project; lang: Lang; large?: boolean }) {
  const hue = hues[project.category]
  return (
    <div
      aria-hidden="true"
      className="relative flex size-full flex-col justify-between overflow-hidden bg-muted p-[6%]"
      style={{
        backgroundImage: `radial-gradient(120% 90% at 100% 0%, hsl(${hue} 80% 60% / 0.28), transparent 60%), linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      }}
    >
      <span className="flex w-fit gap-2 label rounded border border-border bg-card/80 px-2 py-0.5 text-xs text-muted-fg">
        <span>{dict[lang].categories[project.category]}</span>
        <span>{project.year}</span>
      </span>
      <div>
        <p className={`title text-fg text-balance ${large ? 'text-2xl sm:text-4xl' : 'text-xl'}`}>
          {project.title[lang]}
        </p>
        {project.stack.length > 0 && (
          <p className={`label mt-3 text-muted-fg ${large ? 'text-base' : 'text-xs'}`}>
            {project.stack.slice(0, large ? 6 : 4).join(' / ')}
          </p>
        )}
      </div>
    </div>
  )
}
