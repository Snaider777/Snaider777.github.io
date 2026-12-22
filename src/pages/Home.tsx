import type { CSSProperties } from 'react'
import { Download, MapPin } from 'lucide-react'
import type { Lang } from '../data/types'
import { certifications, education, experience, profile, skills, spokenLanguages } from '../data/profile'
import { dict } from '../i18n'
import { SITE } from '../config'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { ContourMap } from '../components/ContourMap'
import { ProjectsSection } from '../components/Projects'
import { SectionHeading } from '../components/SectionHeading'

const order = (i: number) => ({ '--i': i }) as CSSProperties

function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const otherLang = lang === 'en' ? 'es' : 'en'
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Apaga las curvas antes del borde para que no se corten en una línea recta. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-40 bg-linear-to-t from-bg to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-6 px-4 pt-6 pb-20 sm:gap-y-8 sm:px-6 sm:pt-14 short:grid-cols-[1fr_auto] short:pt-6 lg:min-h-[min(46rem,calc(100svh-4rem))] lg:grid-cols-[1fr_auto] lg:py-16">
        <div className="relative max-w-2xl min-w-0">
          <h1 id="hero-title" className="display text-[min(13vw,6.25rem)] short:text-[min(13vw,6.25rem,20vh)]">
            <span className="block overflow-hidden">
              <span className="enter-line block">Snaider</span>
            </span>{' '}
            <span className="-mt-[0.06em] block overflow-hidden pt-[0.02em] pb-[0.04em]">
              <span className="enter-line block" style={order(1)}>
                Granadino
              </span>
            </span>
          </h1>
          <p className="enter-text title mt-5 text-xl text-accent sm:text-2xl">{profile.title[lang]}</p>
          <p className="enter-text mt-3 inline-flex items-center gap-2.5 text-[0.9375rem] font-semibold text-ok">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="beacon absolute inset-0 rounded-full bg-ok" />
              <span className="relative size-2.5 rounded-full bg-ok" />
            </span>
            {t.available}
          </p>
          <p className="enter-text mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted-fg">{profile.tagline[lang]}</p>

          <div className="enter mt-8 flex flex-wrap gap-3" style={order(2)}>
            <a href={SITE.cv[lang]} className="btn btn-primary basis-full sm:basis-auto" download>
              <Download className="size-4" aria-hidden="true" />
              {t.downloadCv}
              <span className="sr-only"> ({lang === 'en' ? t.cvEn : t.cvEs}, PDF)</span>
            </a>
            <a href={SITE.linkedin} className="btn btn-secondary flex-1 sm:flex-none" rel="me">
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            <a href={SITE.github} className="btn btn-secondary flex-1 sm:flex-none" rel="me">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </div>
          <p className="enter mt-1" style={order(3)}>
            <a
              href={SITE.cv[otherLang]}
              download
              hrefLang={otherLang}
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted-fg underline decoration-border decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {lang === 'en' ? t.cvEs : t.cvEn} (PDF)
            </a>
          </p>

          <p className="enter mt-4 flex items-center gap-2 text-[0.9375rem] text-muted-fg" style={order(4)}>
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location[lang]}
          </p>
        </div>

        {/* La foto ocupa la cima del relieve. En móvil va antes del nombre solo a la vista. */}
        <div className="relative -order-1 size-24 sm:size-44 short:order-none short:size-32 short:self-start lg:order-none lg:mr-6 lg:size-72">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[555.6%] -translate-x-1/2 -translate-y-1/2">
            <div className="hero-drift [mask-image:radial-gradient(closest-side,#000_40%,transparent)] lg:[mask-image:radial-gradient(farthest-side,#000_30%,transparent_92%)]">
              <ContourMap className="contour-load w-full" />
            </div>
          </div>
          {/* Hasta tableta el círculo es pequeño, así que se acerca el encuadre al rostro. */}
          <picture className="enter-photo block size-full overflow-hidden rounded-full">
            <source
              type="image/webp"
              srcSet="/img/snaider-320.webp 320w, /img/snaider-400.webp 400w"
              sizes="(min-width: 1024px) 288px, (min-width: 640px) 273px, 150px"
            />
            <img
              src="/img/snaider-400.jpg"
              width={400}
              height={400}
              alt={t.photoAlt}
              fetchPriority="high"
              decoding="async"
              className="size-full origin-[52%_24%] object-cover max-lg:scale-[1.55]"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}

function About({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const [lead, ...rest] = profile.about[lang]
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="bg-card py-14 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div className="self-start lg:sticky lg:top-28">
          <SectionHeading id="about-title" title={t.aboutTitle} />
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-pretty text-muted-fg">
          <p data-reveal="" className="text-xl leading-relaxed text-fg sm:text-2xl sm:leading-normal">
            {lead}
          </p>
          {rest.map((p) => (
            <p key={p.slice(0, 24)} data-reveal="" className="max-w-2xl">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience({ lang }: { lang: Lang }) {
  const t = dict[lang]
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-title" className="py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="experience-title" title={t.experienceTitle} />

        <div className="timeline relative mt-12">
          <span aria-hidden="true" className="absolute inset-y-2 left-[5px] w-0.5 bg-border lg:left-[15rem]" />
          <span aria-hidden="true" className="timeline-fill absolute inset-y-2 left-[5px] w-0.5 bg-ember lg:left-[15rem]" />
          <ol role="list" className="space-y-14">
            {experience.map((job) => (
              <li key={job.role.en} data-reveal="" className="relative pl-9 lg:grid lg:grid-cols-[15rem_1fr] lg:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-0 size-3 rounded-full border-2 border-accent bg-bg lg:left-[calc(15rem-5px)]"
                />
                <p className="label text-base text-muted-fg lg:pt-0.5">{job.dates[lang]}</p>
                <div className="lg:pl-12">
                  <h3 className="title text-2xl">{job.role[lang]}</h3>
                  <p className="mt-1.5 font-semibold text-accent">{job.place[lang]}</p>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2.5 pl-5 text-pretty text-muted-fg marker:text-accent">
                    {job.points[lang].map((pt) => (
                      <li key={pt.slice(0, 32)}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 data-reveal="" className="title text-2xl sm:text-3xl">
              {t.educationTitle}
            </h3>
            <ol role="list" className="mt-4">
              {education.map((s) => (
                <li key={s.school.en + s.dates.en} data-reveal="" data-kind="row" className="rule relative py-5">
                  <p className="label text-muted-fg">{s.dates[lang]}</p>
                  <h4 className="mt-0.5 text-lg font-semibold">{s.school[lang]}</h4>
                  <p className="mt-1 text-pretty text-muted-fg">{s.detail[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 data-reveal="" className="title text-2xl sm:text-3xl">
              {t.certificationsTitle}
            </h3>
            <ul role="list" className="mt-4">
              {certifications.map((c) => (
                <li key={c.name.en} data-reveal="" data-kind="row" className="rule relative flex items-baseline justify-between gap-4 py-5">
                  <span className="min-w-0">
                    <span className="text-lg font-semibold">{c.name[lang]}</span>
                    <span className="text-muted-fg">, {c.issuer}</span>
                  </span>
                  <span className="label text-muted-fg">{c.year}</span>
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
  const rows = skills.map((g) => ({ name: g.group[lang], items: Array.isArray(g.items) ? g.items : g.items[lang] }))
  const row = 'rule relative grid gap-x-8 gap-y-2 py-3.5 sm:grid-cols-[15rem_1fr] sm:items-baseline sm:py-5'
  const itemList = 'flex flex-wrap gap-x-4 gap-y-1 font-medium sm:gap-x-7 sm:gap-y-1.5 sm:text-2xl sm:leading-snug'
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="bg-card py-14 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="skills-title" title={t.skillsTitle} />
        <div className="mt-10">
          {rows.map((g) => (
            <div key={g.name} data-reveal="" data-kind="row" className={row}>
              <h3 className="font-semibold text-accent">{g.name}</h3>
              <ul role="list" className={itemList}>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
          <div data-reveal="" data-kind="row" className={row}>
            <h3 className="font-semibold text-accent">{t.languagesTitle}</h3>
            <ul role="list" className={itemList}>
              {spokenLanguages.map((l) => (
                <li key={l.name.en}>
                  {l.name[lang]}
                  <span className="font-normal text-muted-fg sm:text-lg">, {l.level[lang]}</span>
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
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      data-reveal=""
      data-kind="map"
      className="panel relative isolate overflow-hidden py-20 sm:py-32"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[100rem] -translate-x-1/3 -translate-y-1/2 [mask-image:linear-gradient(to_right,transparent_8%,#000_42%)] lg:left-[78%] lg:-translate-x-1/2">
        <ContourMap className="w-full" />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="contact-title" title={t.contactTitle} />
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-pretty">{t.contactIntro}</p>
        <ul role="list" className="mt-9 flex max-w-3xl flex-wrap gap-3">
          <li>
            <a href={SITE.linkedin} rel="me" className="btn btn-primary">
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={SITE.github} rel="me" className="btn btn-secondary">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </li>
          <li>
            <a href={SITE.cv.en} download hrefLang="en" className="btn btn-secondary">
              <Download className="size-4" aria-hidden="true" />
              {t.cvEn}
            </a>
          </li>
          <li>
            <a href={SITE.cv.es} download hrefLang="es" className="btn btn-secondary">
              <Download className="size-4" aria-hidden="true" />
              {t.cvEs}
            </a>
          </li>
        </ul>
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
