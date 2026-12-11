import { useCallback, useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { findProject } from './data/projects'
import { headFor } from './head'
import { dict } from './i18n'
import { Link, RouterContext, homePath, parsePath, type Route } from './router'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'

function NotFound({ route }: { route: Route }) {
  const t = dict[route.lang]
  return (
    <section className="mx-auto max-w-3xl px-4 py-32 text-center sm:px-6">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-4 text-muted-fg">{t.notFound.text}</p>
      <Link
        href={homePath(route.lang)}
        className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent-btn px-5 text-sm font-medium text-on-accent hover:opacity-90"
      >
        {t.notFound.home}
      </Link>
    </section>
  )
}

function Footer({ lang }: { lang: 'en' | 'es' }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-fg sm:flex-row sm:justify-between sm:px-6">
        <p>© Snaider Granadino</p>
        <p>{dict[lang].footer}</p>
      </div>
    </footer>
  )
}

export function App({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(initialPath)
  const route = useMemo(() => parsePath(path), [path])

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    const samePage = url.pathname === window.location.pathname
    window.history.pushState(null, '', url.pathname + url.hash)
    setPath(url.pathname)
    window.requestAnimationFrame(() => {
      const target = url.hash ? document.getElementById(url.hash.slice(1)) : null
      if (target) {
        target.scrollIntoView({ behavior: samePage ? 'smooth' : 'auto' })
      } else {
        window.scrollTo(0, 0)
        document.getElementById('main')?.focus({ preventScroll: true })
      }
    })
  }, [])

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const h = headFor(route)
    document.title = h.title
    document.documentElement.lang = route.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', h.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', h.canonical)
  }, [route])

  const project = route.name === 'project' ? findProject(route.slug) : undefined
  const t = dict[route.lang]

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        {t.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.name === 'home' && <Home lang={route.lang} />}
        {route.name === 'project' && project && <CaseStudy key={project.slug} project={project} lang={route.lang} />}
        {(route.name === 'notFound' || (route.name === 'project' && !project)) && <NotFound route={route} />}
      </main>
      <Footer lang={route.lang} />
    </RouterContext.Provider>
  )
}
