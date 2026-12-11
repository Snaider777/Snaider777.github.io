import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { renderHead } from './head'
import { parsePath } from './router'
import { projects } from './data/projects'

export function render(path: string) {
  const route = parsePath(path)
  const html = renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  )
  return { html, head: renderHead(route), lang: route.lang }
}

/** Rutas que se prerenderizan. */
export function routes(): string[] {
  const list = ['/', '/es/']
  for (const p of projects) list.push(`/projects/${p.slug}/`, `/es/projects/${p.slug}/`)
  return list
}
