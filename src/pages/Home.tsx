import { Download, MapPin } from 'lucide-react'
import type { Lang } from '../data/types'
import { certifications, education, experience, profile, skills, spokenLanguages } from '../data/profile'
import { dict } from '../i18n'
import { SITE } from '../config'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ProjectsSection } from '../components/Projects'

const btnBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors'
const btnPrimary = `${btnBase} bg-accent-btn text-on-accent hover:opacity-90`
const btnSecondary = `${btnBase} border border-border bg-card text-fg hover:bg-muted`

function SectionHeading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <>
      <p className="font-mono text-sm text-accent">{index}</p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </>
  )
}

function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_80%_-10%,var(--accent-soft),transparent_70%)] opacity-70"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm font-medium text-ok">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {t.available}
          </p>
          <h1 id="hero-title" className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Snaider Granadino
          </h1>
          <p className="mt-3 text-lg font-medium text-accent sm:text-xl">{profile.title[lang]}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted-fg text-pretty">{profile.tagline[lang]}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-fg">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location[lang]}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SITE.cv[lang]} className={btnPrimary} download>
              <Download className="size-4" aria-hidden="true" />
              {t.downloadCv}
              <span className="sr-only"> ({lang === 'en' ? t.cvEn : t.cvEs}, PDF)</span>
            </a>
            <a href={SITE.linkedin} className={btnSecondary} rel="me">
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            <a href={SITE.github} className={btnSecondary} rel="me">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-fg">
            <a
              href={SITE.cv[lang === 'en' ? 'es' : 'en']}
              download
              hrefLang={lang === 'en' ? 'es' : 'en'}
              className="underline decoration-border underline-offset-4 hover:text-fg hover:decoration-fg"
            >
              {lang === 'en' ? t.cvEs : t.cvEn} (PDF)
            </a>
          </p>
        </div>

        <div className="mx-auto lg:mx-0">
          <div className="relative size-56 sm:size-72">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] border border-border bg-card/60 rotate-3" />
            <picture>
              <source type="image/webp" srcSet="/img/snaider-320.webp 320w, /img/snaider-400.webp 400w" sizes="(min-width: 640px) 288px, 224px" />
              <img
                src="/img/snaider-400.jpg"
                width={400}
                height={400}
                alt={t.photoAlt}
                fetchPriority="high"
                decoding="async"
                className="relative size-full rounded-[1.75rem] border border-border object-cover shadow-xl shadow-black/10"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  )
}

function About({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border bg-card py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading id="about-title" index="02" title={t.aboutTitle} />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted-fg">
          {profile.about[lang].map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="experience-title" index="03" title={t.experienceTitle} />
        <ol className="mt-10 space-y-6">
          {experience.map((job) => (
            <li key={job.role.en} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role[lang]}
                </h3>
                <p className="shrink-0 font-mono text-sm text-muted-fg">{job.dates[lang]}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{job.place[lang]}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-fg marker:text-border">
                {job.points[lang].map((pt) => (
                  <li key={pt.slice(0, 32)}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{t.educationTitle}</h3>
            <ol className="mt-6 space-y-6 border-l border-border pl-6">
              {education.map((s) => (
                <li key={s.school.en + s.dates.en} className="relative">
                  <span aria-hidden="true" className="absolute -left-[1.85rem] top-2 size-2.5 rounded-full border-2 border-bg bg-accent" />
                  <p className="font-mono text-sm text-muted-fg">{s.dates[lang]}</p>
                  <h4 className="mt-1 font-semibold">{s.school[lang]}</h4>
                  <p className="mt-1 text-muted-fg">{s.detail[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{t.certificationsTitle}</h3>
            <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card">
              {certifications.map((c) => (
                <li key={c.name.en} className="flex items-baseline justify-between gap-4 px-5 py-4">
                  <span>
                    <span className="font-medium">{c.name[lang]}</span>
                    <span className="text-muted-fg">, {c.issuer}</span>
                  </span>
                  <span className="font-mono text-sm text-muted-fg">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="skills-title" index="04" title={t.skillsTitle} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => {
            const items = Array.isArray(g.items) ? g.items : g.items[lang]
            return (
              <div key={g.group.en} className="rounded-2xl border border-border bg-bg p-5">
                <h3 className="font-mono text-sm font-medium text-accent">{g.group[lang]}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <li key={s} className="rounded-md bg-muted px-2.5 py-1 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
          <div className="rounded-2xl border border-border bg-bg p-5">
            <h3 className="font-mono text-sm font-medium text-accent">{t.languagesTitle}</h3>
            <ul className="mt-3 space-y-2">
              {spokenLanguages.map((l) => (
                <li key={l.name.en}>
                  <span className="font-medium">{l.name[lang]}</span>
                  <span className="text-muted-fg">, {l.level[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
          <SectionHeading id="contact-title" index="05" title={t.contactTitle} />
          <p className="mt-4 max-w-2xl text-lg text-muted-fg">{t.contactIntro}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            <li>
              <a href={SITE.linkedin} rel="me" className={btnPrimary}>
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.github} rel="me" className={btnSecondary}>
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.cv.en} download className={btnSecondary}>
                <Download className="size-4" aria-hidden="true" />
                {t.cvEn}
              </a>
            </li>
            <li>
              <a href={SITE.cv.es} download className={btnSecondary}>
                <Download className="size-4" aria-hidden="true" />
                {t.cvEs}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <ProjectsSection lang={lang} />
      <About lang={lang} />
      <Experience lang={lang} />
      <Skills lang={lang} />
      <Contact lang={lang} />
    </>
  )
}
