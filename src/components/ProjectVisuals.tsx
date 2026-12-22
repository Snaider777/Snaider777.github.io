import { Lock, Users } from 'lucide-react'
import type { Lang, Project } from '../data/types'
import { dict } from '../i18n'

export function ProjectBadges({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const chip = 'label inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-sm font-medium'
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t.case.details}>
      <li className={`${chip} bg-accent-soft text-accent`}>{t.categories[project.category]}</li>
      {project.code === 'private' && (
        <li className={`${chip} bg-muted text-fg ring-1 ring-border`}>
          <Lock className="size-3.5" aria-hidden="true" />
          {t.privateCode}
        </li>
      )}
      {project.team && (
        <li className={`${chip} bg-muted text-muted-fg ring-1 ring-border`}>
          <Users className="size-3.5" aria-hidden="true" />
          {t.team}
        </li>
      )}
      {project.status !== 'ready' && (
        <li className={`${chip} bg-warn-soft text-warn`}>{project.placeholder ? t.inPreparation : t.draft}</li>
      )}
    </ul>
  )
}

/** Tecnologías del proyecto. Con `max` muestra las primeras y cuántas faltan. */
export function StackList({ stack, label, lang, max }: { stack: string[]; label: string; lang: Lang; max?: number }) {
  if (stack.length === 0) return null
  // Un "+1" ocupa lo mismo que la tecnología que esconde.
  const shown = max && stack.length > max + 1 ? stack.slice(0, max) : stack
  const rest = stack.length - shown.length
  return (
    <ul className="label flex flex-wrap gap-1.5 text-sm text-muted-fg" aria-label={label}>
      {shown.map((s) => (
        <li key={s} className="rounded border border-border px-2 py-0.5">
          {s}
        </li>
      ))}
      {rest > 0 && (
        <li className="px-1 py-0.5">
          <span aria-hidden="true">+{rest}</span>
          <span className="sr-only">{dict[lang].moreStack(rest)}</span>
        </li>
      )}
    </ul>
  )
}
