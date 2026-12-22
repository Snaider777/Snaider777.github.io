import { useCallback, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { Header } from './components/Header'
import { findProject } from './data/projects'
import { headFor } from './head'
import { dict } from './i18n'
import { useReveal, withTransition } from './motion'
import { Link, RouterContext, homePath, parsePath, type Route } from './router'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'

function NotFound({ route }: { route: Route }) {
  const t = dict[route.lang]
  return (
    <section className="mx-auto max-w-3xl px-4 py-32 text-center sm:px-6">
      <p className="display text-6xl text-accent">404</p>
      <h1 className="display mt-4 text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 text-muted-fg">{t.notFound.text}</p>
      <Link
        href={homePath(route.lang)}
        className="btn btn-primary mt-8"
      >
        {t.notFound.home}
      </Link>
    </section>
  )
}

function Footer({ lang }: { lang: 'en' | 'es' }) {
  return (
    <footer>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-fg sm:flex-row sm:justify-between sm:px-6">
        <p>© Snaider Granadino</p>
        <p>{dict[lang].footer}</p>
      </div>
    </footer>
  )
}

export function App({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(initialPath)
  const [announcement, setAnnouncement] = useState('')
  const route = useMemo(() => parsePath(path), [path])
  useReveal(path)

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    const samePage = url.pathname === window.location.pathname
    window.history.pushState(null, '', url.pathname + url.hash)

    // El scroll y el foco van juntos: quien usa teclado sigue desde la sección a la que llegó.
    // Entre páginas el scroll es inmediato. 'auto' usaría el desplazamiento suave definido en CSS.
    const settle = () => {
      const behavior = samePage ? 'auto' : 'instant'
      const target = url.hash ? document.getElementById(url.hash.slice(1)) : null
      if (target) target.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })
      ;(target ?? document.getElementById('main'))?.focus({ preventScroll: true })
    }

    if (samePage) {
      settle()
      return
    }
    withTransition('page', () => {
      flushSync(() => setPath(url.pathname))
      settle()
    })
    setAnnouncement(headFor(parsePath(url.pathname)).title)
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fg focus:font-medium focus:px-4 focus:py-2 focus:text-bg"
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
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </RouterContext.Provider>
  )
}
