// Informe de Lighthouse en móvil y escritorio. Uso: con `npm run preview` corriendo, `npm run lighthouse`.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import lighthouse from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'
import * as chromeLauncher from 'chrome-launcher'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'reports', 'lighthouse')
mkdirSync(out, { recursive: true })
const BASE = process.env.BASE_URL ?? 'http://localhost:4173'
const paths = (process.env.LH_PATHS ?? '/,/es/,/projects/clinic-management-system/').split(',')

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-first-run'] })
const summary = []
for (const form of ['mobile', 'desktop']) {
  for (const path of paths) {
    const result = await lighthouse(
      BASE + path,
      { port: chrome.port, output: ['html', 'json'], logLevel: 'error' },
      form === 'desktop' ? desktopConfig : undefined,
    )
    const name = `${form}${path.replace(/\//g, '_').replace(/_$/, '') || '_home'}`
    writeFileSync(join(out, `${name}.html`), result.report[0])
    writeFileSync(join(out, `${name}.json`), result.report[1])
    const c = result.lhr.categories
    const row = { form, path, performance: c.performance.score * 100, accessibility: c.accessibility.score * 100, 'best-practices': c['best-practices'].score * 100, seo: c.seo.score * 100 }
    summary.push(row)
    console.log(JSON.stringify(row))
    const failed = Object.values(result.lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable')
    for (const a of failed) console.log(`   ${a.id} ${a.score} ${a.displayValue ?? ''}`)
  }
}
writeFileSync(join(out, 'summary.json'), JSON.stringify(summary, null, 2))
await chrome.kill()
