import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Download, ExternalLink, Lock, PlayCircle } from 'lucide-react'
import type { Project } from '../data/types'
import type { Lang } from '../data/types'
import { SITE } from '../config'
import { projects } from '../data/projects'
import { dict } from '../i18n'
import { Link, homePath, projectPath } from '../router'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { BeforeAfter } from '../components/BeforeAfter'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { GeneratedCover } from '../components/GeneratedCover'
import { ProjectBadges, StackList } from '../components/ProjectVisuals'

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} data-reveal="">
      <h2 id={id} className="title text-2xl sm:text-3xl">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** Cierre del caso. Quien llegó hasta aquí tiene a mano el proyecto que sigue y cómo escribirme. */
function NextSteps({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length]
  return (
    <nav aria-label={t.case.nextSteps} className="mx-auto mt-20 max-w-5xl px-4 sm:px-6">
      <div className="rule relative flex flex-col gap-8 pt-10 md:flex-row md:items-end md:justify-between md:gap-12">
        {next && next.slug !== project.slug && (
          <Link href={projectPath(lang, next.slug)} className="group block rounded-md">
            <span className="block text-[0.9375rem] font-medium text-muted-fg">{t.case.next}</span>{' '}
            <span className="title mt-1.5 block text-2xl text-balance sm:text-3xl">
              <span className="draw-underline pb-0.5">{next.title[lang]}</span>
              <ArrowRight
                className="ml-2.5 inline-block size-6 text-accent transition-transform duration-300 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        )}
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={SITE.linkedin} className="btn btn-primary" rel="me">
            <LinkedInIcon className="size-4" />
            LinkedIn
          </a>
          <a href={SITE.cv[lang]} className="btn btn-secondary" download>
            <Download className="size-4" aria-hidden="true" />
            {t.downloadCv}
          </a>
        </div>
      </div>
    </nav>
  )
}

export function CaseStudy({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const c = project.case
  const cover = project.media[0]
  const shots = project.media.slice(1)
  const features = c?.features?.[lang] ?? []
  const highlights = project.highlights[lang]
  const caseHtml = project.caseHtml?.[lang]
  // El diagrama en imagen no se lee en el teléfono, así que en su lugar va el componente que se apila.
  const parts = caseHtml && c?.architecture ? caseHtml.split(/<p><img [^>]*architecture[^>]*><\/p>/) : caseHtml ? [caseHtml] : []
  // Las capturas de teléfono, muy altas, caben de dos en dos y no llenan la pantalla.
  const phones = shots.length > 0 && shots.every((s) => s.height > s.width * 2)
  const comparison = project.compare && (
    <Block id="compare" title={t.case.compare}>
      <p className="mb-6 max-w-3xl text-lg leading-relaxed text-muted-fg">{t.case.compareIntro}</p>
      <BeforeAfter compare={project.compare} lang={lang} />
    </Block>
  )
  const screenshots = shots.length > 0 && (
    <Block id="screenshots" title={t.case.screenshots}>
      <ul className={`grid ${phones ? 'grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4' : 'gap-x-6 gap-y-8 sm:grid-cols-2'}`}>
        {shots.map((s, i) => {
          const caption = s.alt?.[lang]
          return (
            <li key={s.src} className={phones ? undefined : 'sm:last:odd:col-span-2'}>
              <figure>
                <a
                  href={s.src}
                  aria-labelledby={caption ? `shot-${i}` : undefined}
                  className="group block overflow-hidden rounded-[0.625rem] border border-border"
                >
                  <img
                    src={s.srcSmall}
                    srcSet={`${s.srcSmall} ${Math.min(800, s.width)}w, ${s.src} ${s.width}w`}
                    sizes={phones ? '(min-width: 1024px) 230px, 50vw' : '(min-width: 640px) 480px, 100vw'}
                    width={s.width}
                    height={s.height}
                    alt={caption ? '' : `${project.title[lang]}, ${t.case.screenshots.toLowerCase()}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </a>
                {caption && (
                  <figcaption id={`shot-${i}`} className="mt-2.5 text-[0.9375rem] text-pretty text-muted-fg">
                    {caption}
                  </figcaption>
                )}
              </figure>
            </li>
          )
        })}
      </ul>
    </Block>
  )

  return (
    <article className="pb-20">
      <header>
        <div className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
          <Link
            href={`${homePath(lang)}#projects`}
            className="inline-flex min-h-11 items-center gap-2 rounded-md text-[0.9375rem] font-medium text-muted-fg transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.backToProjects}
          </Link>
          {project.status !== 'ready' && (
            <div className="mt-6">
              <ProjectBadges project={project} lang={lang} />
            </div>
          )}
          <h1 className="display mt-5 text-[clamp(min(2rem,10vw),5.6vw,3.75rem)] text-balance">{project.title[lang]}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-pretty text-muted-fg">{project.summary[lang]}</p>

          <dl className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-6 gap-y-4 sm:grid-cols-4">
            <div className="col-span-full max-w-3xl">
              <dt className="label text-sm text-muted-fg">{t.case.role}</dt>
              <dd className="mt-0.5 text-pretty font-semibold">{project.role[lang]}</dd>
            </div>
            <div>
              <dt className="label text-sm text-muted-fg">{t.case.year}</dt>
              <dd className="mt-0.5 font-semibold">{project.year}</dd>
            </div>
            <div>
              <dt className="label text-sm text-muted-fg">{t.case.category}</dt>
              <dd className="mt-0.5 font-semibold">{t.categories[project.category]}</dd>
            </div>
            <div>
              <dt className="label text-sm text-muted-fg">{t.case.code}</dt>
              <dd className="mt-0.5 font-semibold">{t.case.codeValue[project.code]}</dd>
            </div>
            {project.team && (
              <div>
                <dt className="label text-sm text-muted-fg">{t.case.team}</dt>
                <dd className="mt-0.5 font-semibold">{project.team[lang]}</dd>
              </div>
            )}
          </dl>

          {(project.links.repo || project.links.demo || project.links.video) && (
            <ul className="mt-8 flex flex-wrap gap-3" aria-label={t.case.links}>
              {project.links.repo && project.code === 'public' && (
                <li>
                  <a href={project.links.repo} className="btn btn-secondary">
                    <GitHubIcon className="size-4" />
                    {t.case.repo}
                  </a>
                </li>
              )}
              {project.links.demo && (
                <li>
                  <a href={project.links.demo} className="btn btn-primary">
                    <ExternalLink className="size-4" aria-hidden="true" />
                    {t.case.demo}
                  </a>
                </li>
              )}
              {project.links.video && (
                <li>
                  <a href={project.links.video} className="btn btn-secondary">
                    <PlayCircle className="size-4" aria-hidden="true" />
                    {t.case.video}
                  </a>
                </li>
              )}
            </ul>
          )}
          {project.code === 'private' && !caseHtml && (
            <p className="mt-6 flex max-w-3xl items-start gap-2 rounded-md bg-muted p-4 text-[0.9375rem] text-muted-fg">
              <Lock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {t.case.privateNote}
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          data-cover
          style={{ '--vt-cover': `cover-${project.slug}` } as CSSProperties}
          className="aspect-video overflow-hidden rounded-[0.625rem] border border-border bg-muted"
        >
          {cover ? (
            <img
              src={cover.src}
              srcSet={`${cover.srcSmall} 800w, ${cover.src} 1600w`}
              sizes="(min-width: 1024px) 976px, 100vw"
              width={cover.width}
              height={cover.height}
              alt={cover.alt?.[lang] ?? ''}
              fetchPriority="high"
              className="size-full object-cover"
            />
          ) : (
            <GeneratedCover project={project} lang={lang} large />
          )}
        </div>

        {project.placeholder ? (
          <p className="mt-12 rounded-[0.625rem] border border-dashed border-border p-8 text-center text-muted-fg">
            {t.case.placeholderNote}
          </p>
        ) : caseHtml ? (
          <div className="mt-16 grid grid-cols-1 gap-16">
            <div className="min-w-0">
              {parts.map((html, i) => (
                <Fragment key={i}>
                  {i > 0 && c?.architecture && (
                    <div className="mt-6 mb-8">
                      <ArchitectureDiagram layers={c.architecture} lang={lang} label={t.case.diagramLabel} />
                    </div>
                  )}
                  <div className={`prose-case max-w-3xl ${i > 0 ? 'prose-rest' : ''}`} dangerouslySetInnerHTML={{ __html: html }} />
                </Fragment>
              ))}
            </div>
            {comparison}
            {screenshots}
          </div>
        ) : (
          <div className="mt-16 grid grid-cols-1 gap-16">
            {c?.problem && (
              <Block id="problem" title={t.case.problem}>
                <p className="max-w-3xl text-lg leading-relaxed text-muted-fg">{c.problem[lang]}</p>
              </Block>
            )}

            {comparison}

            {highlights.length > 0 && (
              <Block id="role" title={t.case.highlights}>
                <ul className="max-w-3xl list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-muted-fg marker:text-accent">
                  {highlights.map((h) => (
                    <li key={h.slice(0, 32)}>{h}</li>
                  ))}
                </ul>
              </Block>
            )}

            {c?.architecture && c.architecture.length > 0 && (
              <Block id="architecture" title={t.case.architecture}>
                <ArchitectureDiagram layers={c.architecture} lang={lang} label={t.case.diagramLabel} />
              </Block>
            )}

            {project.stack.length > 0 && (
              <Block id="stack" title={t.case.stack}>
                <StackList stack={project.stack} label={t.case.stack} lang={lang} />
              </Block>
            )}

            {features.length > 0 && (
              <Block id="features" title={t.case.features}>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f.slice(0, 32)} className="rounded-[0.625rem] border border-border bg-card p-5 text-pretty text-muted-fg">
                      {f}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {screenshots}

            {c?.outcome && (
              <Block id="outcome" title={t.case.outcome}>
                <p className="max-w-3xl text-lg leading-relaxed text-muted-fg">{c.outcome[lang]}</p>
              </Block>
            )}
          </div>
        )}
      </div>
      <NextSteps project={project} lang={lang} />
    </article>
  )
}
