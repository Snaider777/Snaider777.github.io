import { SITE } from './config'
import { findProject } from './data/projects'
import { dict } from './i18n'
import { type Route, routePath, withLang } from './router'

export interface HeadData {
  title: string
  description: string
  canonical: string
  alternates: { lang: string; href: string }[]
  image: string
  type: 'website' | 'article'
}

export function headFor(route: Route): HeadData {
  const t = dict[route.lang]
  const abs = (p: string) => SITE.siteUrl + p
  const base = {
    canonical: abs(routePath(route)),
    alternates: [
      { lang: 'en', href: abs(withLang(route, 'en')) },
      { lang: 'es', href: abs(withLang(route, 'es')) },
      { lang: 'x-default', href: abs(withLang(route, 'en')) },
    ],
    image: abs('/og-image.png'),
  }
  if (route.name === 'project') {
    const p = findProject(route.slug)
    if (p) {
      const cover = p.media[0]
      return {
        ...base,
        title: `${p.title[route.lang]}, Snaider Granadino`,
        description: p.summary[route.lang],
        image: cover ? abs(cover.src) : base.image,
        type: 'article',
      }
    }
  }
  if (route.name === 'notFound' || route.name === 'project') {
    return { ...base, title: `${t.notFound.title}, Snaider Granadino`, description: t.metaDescription, type: 'website' }
  }
  const role = route.lang === 'es' ? 'Forward Deployed AI Engineer y Desarrollador Full Stack' : 'Forward Deployed AI Engineer and Full Stack Developer'
  return { ...base, title: `Snaider Granadino, ${role}`, description: t.metaDescription, type: 'website' }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Etiquetas del head para el HTML prerenderizado. */
export function renderHead(route: Route): string {
  const h = headFor(route)
  const locale = route.lang === 'es' ? 'es_SV' : 'en_US'
  const lines = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    ...h.alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`),
    `<meta property="og:type" content="${h.type}" />`,
    `<meta property="og:site_name" content="Snaider Granadino" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:image" content="${h.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${h.image}" />`,
  ]
  if (route.name === 'home') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE.name,
      alternateName: SITE.fullName,
      jobTitle: 'Forward Deployed AI Engineer',
      worksFor: { '@type': 'Organization', name: 'TicoNeural STUDIO' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Sonsonate' },
      address: { '@type': 'PostalAddress', addressRegion: 'Sonsonate', addressCountry: 'SV' },
      url: SITE.siteUrl,
      image: SITE.siteUrl + '/img/snaider-400.jpg',
      sameAs: [SITE.linkedin, SITE.github],
      knowsAbout: ['TypeScript', 'React', 'Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'CI/CD', 'Playwright', 'AI assisted software development'],
    }
    lines.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`)
  }
  if (route.name === 'notFound') lines.push('<meta name="robots" content="noindex" />')
  return lines.join('\n    ')
}
