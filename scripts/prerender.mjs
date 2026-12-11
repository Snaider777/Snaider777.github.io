// Prerenderiza cada ruta a HTML estático después de `vite build`, para SEO y para que la página cargue con contenido.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const site = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'))

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

function page(path, dataPath = path) {
  const { html, head, lang } = render(path)
  return template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-path="${dataPath}">${html}</div>`)
}

const list = routes()
for (const path of list) {
  const file = join(dist, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(path))
}
// 404 de GitHub Pages. data-path vacío para que el cliente vuelva a dibujar según la URL real.
writeFileSync(join(dist, '404.html'), page('/404/', ''))

const today = new Date().toISOString().slice(0, 10)
const pairs = list.filter((p) => !p.startsWith('/es/'))
const urls = pairs
  .flatMap((p) => {
    const es = p === '/' ? '/es/' : '/es' + p
    const alt = `\n    <xhtml:link rel="alternate" hreflang="en" href="${site.siteUrl}${p}"/>\n    <xhtml:link rel="alternate" hreflang="es" href="${site.siteUrl}${es}"/>`
    return [p, es].map((u) => `  <url>\n    <loc>${site.siteUrl}${u}</loc>\n    <lastmod>${today}</lastmod>${alt}\n  </url>`)
  })
  .join('\n')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`)
writeFileSync(join(dist, '.nojekyll'), '')

// En producción se quitan las imágenes de borradores que vite haya copiado desde public/drafts.
if (process.argv.includes('--production')) rmSync(join(dist, 'drafts'), { recursive: true, force: true })
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: ${list.length} rutas, 404.html, sitemap.xml y robots.txt`)
