import { useMemo, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, type Category, type Lang, type Project } from '../data/types'
import { projects } from '../data/projects'
import { dict } from '../i18n'
import { withTransition } from '../motion'
import { Link, projectPath } from '../router'
import { GitHubIcon } from './BrandIcons'
import { GeneratedCover } from './GeneratedCover'
import { ProjectBadges, StackList } from './ProjectVisuals'
import { SectionHeading } from './SectionHeading'

type Size = 'full' | 'half' | 'third'

/** Último filtro elegido. Vive fuera del componente para seguir igual al volver de un caso de estudio. */
let lastFilter: Category | 'all' = 'all'

/**
 * Reparte las tarjetas para que ninguna fila quede coja: la primera ocupa todo el ancho,
 * luego van filas de dos y las demás en filas de tres.
 */
function layout(count: number): Size[] {
  if (count <= 1) return ['full']
  if (count === 2) return ['half', 'half']
  const rest = count - 1
  const halves = [0, 4, 2][rest % 3]
  return Array.from({ length: count }, (_, i) => (i === 0 ? 'full' : i <= halves ? 'half' : 'third'))
}

const span: Record<Size, string> = {
  full: 'sm:col-span-2 lg:col-span-6',
  half: 'lg:col-span-3',
  third: 'lg:col-span-2',
}
const sizes: Record<Size, string> = {
  full: '(min-width: 1024px) 660px, 100vw',
  half: '(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw',
  third: '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw',
}

function ProjectCard({ project, lang, size }: { project: Project; lang: Lang; size: Size }) {
  const t = dict[lang]
  const cover = project.media[0]
  const href = projectPath(lang, project.slug)
  const headingId = `card-${project.slug}`
  const full = size === 'full'
  return (
    <article
      aria-labelledby={headingId}
      className={`group relative flex w-full flex-col gap-5 ${full ? 'lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-12' : ''}`}
    >
      <div
        data-cover
        style={{ '--vt-cover': `cover-${project.slug}` } as CSSProperties}
        className="card-cover aspect-video overflow-hidden rounded-[0.625rem] border border-border bg-muted"
      >
        {cover ? (
          <img
            src={cover.srcSmall}
            srcSet={`${cover.srcSmall} 800w, ${cover.src} 1600w`}
            sizes={sizes[size]}
            width={cover.width}
            height={cover.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 ease-out group-focus-within:scale-[1.035] group-hover:scale-[1.035]"
          />
        ) : (
          <GeneratedCover project={project} lang={lang} />
        )}
      </div>
      <div className="card-body flex flex-1 flex-col gap-3.5">
        <ProjectBadges project={project} lang={lang} />
        <div>
          <h3 id={headingId} className={`title ${full ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            <Link href={href} className="rounded-sm after:absolute after:inset-0 after:content-['']">
              <span className="draw-underline pb-0.5">{project.title[lang]}</span>
            </Link>
          </h3>
          <p className={`mt-2.5 text-pretty text-muted-fg ${full ? 'text-lg' : ''}`}>{project.summary[lang]}</p>
        </div>
        {project.proof && <p className="label text-pretty font-semibold">{project.proof[lang]}</p>}
        <StackList stack={project.stack} label={t.case.stack} lang={lang} max={full ? 8 : 4} />
        <div className="mt-auto flex flex-wrap items-center gap-x-5 text-[0.9375rem] font-semibold">
          <span className="inline-flex min-h-11 items-center gap-1.5 text-accent" aria-hidden="true">
            {t.viewCase}
            <ArrowRight className="size-4 transition-transform duration-300 ease-out group-focus-within:translate-x-1 group-hover:translate-x-1" />
          </span>
          {project.code === 'public' && project.links.repo && (
            <a
              href={project.links.repo}
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-md text-muted-fg transition-colors hover:text-fg"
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
  const [filter, setFilter] = useState<Category | 'all'>(lastFilter)
  const present = useMemo(() => CATEGORIES.filter((c) => projects.some((p) => p.category === c)), [])
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const plan = layout(shown.length)

  const options: { id: Category | 'all'; label: string; count: number }[] = [
    { id: 'all', label: t.all, count: projects.length },
    ...present.map((c) => ({ id: c, label: t.categories[c], count: projects.filter((p) => p.category === c).length })),
  ]

  function choose(id: Category | 'all') {
    if (id === filter) return
    lastFilter = id
    withTransition('filter', () => flushSync(() => setFilter(id)))
  }

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title" className="py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="projects-title" title={t.projectsTitle} />
        <p data-reveal="" className="mt-5 max-w-2xl text-lg text-pretty text-muted-fg">
          {t.projectsIntro}
        </p>

        <div role="group" aria-label={t.filterLabel} data-reveal="" className="mt-8 flex flex-wrap gap-2">
          {options.map((o) => {
            const active = filter === o.id
            return (
              <button
                key={o.id}
                type="button"
                aria-pressed={active}
                onClick={() => choose(o.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-4 text-[0.9375rem] font-medium transition-colors ${
                  active
                    ? 'border-accent-btn bg-accent-btn text-on-accent'
                    : 'border-border bg-card text-muted-fg hover:border-accent hover:text-accent'
                }`}
              >
                {o.label} <span className="label text-sm">{o.count}</span>
              </button>
            )
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {t.projectsShown(shown.length, projects.length)}
        </p>

        {shown.length === 0 ? (
          <p className="mt-10 text-muted-fg">{t.noProjects}</p>
        ) : (
          <ul role="list" className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
            {shown.map((p, i) => {
              const size = plan[i]
              const rowStart = plan.indexOf(size)
              const perRow = size === 'third' ? 3 : size === 'half' ? 2 : 1
              // En dos columnas la última tarjeta ocupa la fila si queda sola.
              const alone = i > 0 && i === shown.length - 1 && plan[0] === 'full' && i % 2 === 1
              return (
                <li
                  key={p.slug}
                  data-card
                  data-reveal=""
                  data-kind="card"
                  style={{ '--vt-card': `card-${p.slug}`, '--i': (i - rowStart) % perRow } as CSSProperties}
                  className={`flex ${span[size]} ${alone ? 'sm:max-lg:col-span-2' : ''}`}
                >
                  <ProjectCard project={p} lang={lang} size={size} />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
