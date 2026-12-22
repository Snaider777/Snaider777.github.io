// Capturas de la vista previa en escritorio y móvil, en ambos idiomas y modos.
// Uso: con `npm run preview` corriendo, `npm run screenshots` (BASE_URL cambia el servidor).
import { mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { launch } from './browser.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'reports', process.env.SHOTS_DIR ?? 'screenshots')
mkdirSync(out, { recursive: true })
const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const CASE = process.env.CASE_SLUG ?? 'clinic-management-system'

const devices = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  { name: 'mobile', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
]
const pages = [
  { name: 'home', path: { en: '/', es: '/es/' } },
  { name: 'case', path: { en: `/projects/${CASE}/`, es: `/es/projects/${CASE}/` } },
  { name: 'team-case', path: { en: '/projects/cmi-dashboard/', es: '/es/projects/cmi-dashboard/' } },
]

const browser = await launch()
for (const d of devices) {
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ ...d, colorScheme: scheme, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    for (const p of pages) {
      for (const lang of ['en', 'es']) {
        await page.goto(BASE + p.path[lang], { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)
        const file = join(out, `${p.name}-${lang}-${d.name}-${scheme}.png`)
        await page.screenshot({ path: file, fullPage: true })
        // Vista de la primera pantalla, más fácil de revisar.
        if (p.name === 'home') await page.screenshot({ path: file.replace('.png', '-fold.png') })
        console.log('captura', file.slice(root.length + 1))
      }
    }
    await ctx.close()
  }
}
await browser.close()
