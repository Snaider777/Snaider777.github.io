import { Lock, Users } from 'lucide-react'
import type { Lang, Project } from '../data/types'
import { dict } from '../i18n'

export function ProjectBadges({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const chip = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium'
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

export function StackList({ stack, label }: { stack: string[]; label: string }) {
  if (stack.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {stack.map((s) => (
        <li key={s} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-fg">
          {s}
        </li>
      ))}
    </ul>
  )
}
