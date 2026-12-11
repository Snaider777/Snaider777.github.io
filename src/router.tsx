import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import type { Lang } from './data/types'

export type Route =
  | { name: 'home'; lang: Lang }
  | { name: 'project'; lang: Lang; slug: string }
  | { name: 'notFound'; lang: Lang }

/** Rutas con barra final, como las sirve GitHub Pages: /, /es/, /projects/<slug>/, /es/projects/<slug>/ */
export function parsePath(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean)
  let lang: Lang = 'en'
  if (parts[0] === 'es') {
    lang = 'es'
    parts.shift()
  }
  if (parts.length === 0) return { name: 'home', lang }
  if (parts[0] === 'projects' && parts.length === 2) return { name: 'project', lang, slug: parts[1] }
  return { name: 'notFound', lang }
}

export function homePath(lang: Lang): string {
  return lang === 'es' ? '/es/' : '/'
}

export function projectPath(lang: Lang, slug: string): string {
  return `${lang === 'es' ? '/es' : ''}/projects/${slug}/`
}

export function routePath(route: Route): string {
  if (route.name === 'project') return projectPath(route.lang, route.slug)
  return homePath(route.lang)
}

export function withLang(route: Route, lang: Lang): string {
  return routePath({ ...route, lang } as Route)
}

interface RouterValue {
  route: Route
  navigate: (to: string) => void
}

export const RouterContext = createContext<RouterValue>({
  route: { name: 'home', lang: 'en' },
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}

/** Enlace interno. Navega sin recargar y deja que el navegador maneje clics con modificadores. */
export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useRouter()
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...rest} />
}
