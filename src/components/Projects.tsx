import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES, type Category, type Lang, type Project } from '../data/types'
import { projects } from '../data/projects'
import { dict } from '../i18n'
import { Link, projectPath } from '../router'
import { GitHubIcon } from './BrandIcons'
import { GeneratedCover } from './GeneratedCover'
import { ProjectBadges, StackList } from './ProjectVisuals'

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const cover = project.media[0]
  const href = projectPath(lang, project.slug)
  const headingId = `card-${project.slug}`
  return (
    <article
      aria-labelledby={headingId}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-200 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/40"
    >
      <div className="aspect-video overflow-hidden border-b border-border bg-muted">
        {cover ? (
          <img
            src={cover.srcSmall}
            srcSet={`${cover.srcSmall} 800w, ${cover.src} 1600w`}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            width={cover.width}
            height={cover.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <GeneratedCover project={project} lang={lang} />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <ProjectBadges project={project} lang={lang} />
        <div>
          <h3 id={headingId} className="text-lg font-semibold leading-snug tracking-tight">
            <Link href={href} className="rounded-sm after:absolute after:inset-0 after:content-['']">
              {project.title[lang]}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted-fg">{project.summary[lang]}</p>
        </div>
        <StackList stack={project.stack} label={t.case.stack} />
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm font-medium">
          <span className="inline-flex items-center gap-1 text-accent" aria-hidden="true">
            {t.viewCase}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          {project.code === 'public' && project.links.repo && (
            <a
              href={project.links.repo}
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-md text-muted-fg hover:text-fg"
            >
              <GitHubIcon className="size-4" />
              {t.viewCode}
              <span className="sr-only">, {project.title[lang]}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const present = useMemo(() => CATEGORIES.filter((c) => projects.some((p) => p.category === c)), [])
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  const options: { id: Category | 'all'; label: string; count: number }[] = [
    { id: 'all', label: t.all, count: projects.length },
    ...present.map((c) => ({ id: c, label: t.categories[c], count: projects.filter((p) => p.category === c).length })),
  ]

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-accent">01</p>
          <h2 id="projects-title" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.projectsTitle}
          </h2>
          <p className="mt-4 text-muted-fg">{t.projectsIntro}</p>
        </div>

        <div role="group" aria-label={t.filterLabel} className="mt-8 flex flex-wrap gap-2">
          {options.map((o) => {
            const active = filter === o.id
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(o.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? 'border-fg bg-fg text-bg'
                    : 'border-border bg-card text-muted-fg hover:border-fg/40 hover:text-fg'
                }`}
              >
                {o.label}{' '}
                <span className={`font-mono text-xs ${active ? 'text-bg/80' : 'text-muted-fg'}`}>{o.count}</span>
              </button>
            )
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {shown.length} / {projects.length}
        </p>

        {shown.length === 0 ? (
          <p className="mt-10 text-muted-fg">{t.noProjects}</p>
        ) : (
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug} className="flex">
                <ProjectCard project={p} lang={lang} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
