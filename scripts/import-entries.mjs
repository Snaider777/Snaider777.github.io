// Importa las entradas de las otras sesiones al portafolio.
// Uso: npm run import-entries   (carpeta por defecto ../portafolio-entradas, junto a este repo,
// o la que indique la variable PORTFOLIO_ENTRIES_DIR)
//
// Por cada <carpeta>/portfolio-entry.json valida el esquema, convierte las imágenes listadas a WebP
// (1600 px y 800 px) en public/projects/<slug>/ y convierte los casos de estudio en markdown a HTML.
// Las entradas listas quedan en src/data/imported.json y public/projects, que se versionan para que el
// build de GitHub Actions no dependa de esta máquina. Los borradores (draft-needs-approval) van a
// src/data/imported.drafts.json y public/drafts, que git ignora, para que nunca lleguen al repo público.
// Las entradas importadas ganan sobre las locales con el mismo slug.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { marked } from 'marked'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = resolve(process.env.PORTFOLIO_ENTRIES_DIR ?? join(root, '..', 'portafolio-entradas'))
const OUT = {
  ready: { img: join(root, 'public', 'projects'), url: '/projects', json: join(root, 'src', 'data', 'imported.json') },
  draft: { img: join(root, 'public', 'drafts'), url: '/drafts', json: join(root, 'src', 'data', 'imported.drafts.json') },
}
const target = (entry) => (entry.status === 'ready' ? OUT.ready : OUT.draft)

const CATEGORIES = ['work', 'freelance', 'personal', 'academic']
const STATUSES = ['ready', 'draft-needs-approval']
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif'])

const warn = (slug, msg) => console.warn(`  [${slug}] ${msg}`)

function isLocalized(v, type = 'string') {
  if (!v || typeof v !== 'object') return false
  return ['en', 'es'].every((l) => (type === 'array' ? Array.isArray(v[l]) : typeof v[l] === 'string'))
}

function validate(e, folder) {
  const errors = []
  if (typeof e.slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) errors.push('slug inválido (solo a-z, 0-9 y guiones)')
  if (e.slug && e.slug !== folder) warn(folder, `el slug "${e.slug}" no coincide con el nombre de la carpeta`)
  if (!isLocalized(e.title)) errors.push('title.en y title.es son obligatorios')
  if (!isLocalized(e.summary)) errors.push('summary.en y summary.es son obligatorios')
  if (!CATEGORIES.includes(e.category)) errors.push(`category debe ser ${CATEGORIES.join(', ')}`)
  if (!['public', 'private'].includes(e.code)) errors.push('code debe ser public o private')
  if (!isLocalized(e.role)) errors.push('role.en y role.es son obligatorios')
  if (!Array.isArray(e.stack)) errors.push('stack debe ser una lista')
  if (!isLocalized(e.highlights, 'array')) errors.push('highlights.en y highlights.es deben ser listas')
  if (!Array.isArray(e.images ?? [])) errors.push('images debe ser una lista')
  if (!STATUSES.includes(e.status)) errors.push(`status debe ser ${STATUSES.join(' o ')}`)
  if (e.year === undefined) errors.push('year es obligatorio')
  return errors
}

/** Quita scripts, iframes y atributos de eventos del HTML generado desde markdown. */
function sanitize(html) {
  return html
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed)[^>]*\/?>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')
}

/** Resuelve un archivo dentro de la carpeta de la entrada, sin permitir salir de ella. */
function inside(dir, name) {
  const p = resolve(dir, name)
  return p.startsWith(dir + sep) && existsSync(p) && statSync(p).isFile() ? p : null
}

/** Vista previa al compartir el caso. JPG de 1200x630, el tamaño que declara src/head.ts y que leen todas las redes. */
async function importSocial(entry, dir) {
  const { img: OUT_IMG, url } = target(entry)
  const name = (entry.images ?? []).find((n) => IMAGE_EXT.has(extname(n).toLowerCase()))
  const file = name && inside(dir, name)
  if (!file) return undefined
  await sharp(file).resize({ width: 1200, height: 630, fit: 'cover' }).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(OUT_IMG, entry.slug, 'og.jpg'))
  return `${url}/${entry.slug}/og.jpg`
}

async function importImages(entry, dir) {
  const { img: OUT_IMG, url } = target(entry)
  for (const o of Object.values(OUT)) rmSync(join(o.img, entry.slug), { recursive: true, force: true })
  const outDir = join(OUT_IMG, entry.slug)
  const media = []
  for (const [i, name] of (entry.images ?? []).entries()) {
    const file = inside(dir, name)
    // Los SVG (por ejemplo diagramas de arquitectura) se copian tal cual, sin scripts, para usarlos desde el markdown.
    if (file && extname(file).toLowerCase() === '.svg') {
      mkdirSync(outDir, { recursive: true })
      const svg = sanitize(readFileSync(file, 'utf8'))
      writeFileSync(join(outDir, basename(name).replace(/[^a-zA-Z0-9_.-]/g, '-')), svg)
      continue
    }
    if (!file || !IMAGE_EXT.has(extname(file).toLowerCase())) {
      warn(entry.slug, `imagen no encontrada o con formato no admitido, ${name}`)
      continue
    }
    mkdirSync(outDir, { recursive: true })
    const base = basename(name, extname(name)).replace(/[^a-zA-Z0-9_-]/g, '-')
    const img = sharp(file)
    const meta = await img.metadata()
    const big = await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(outDir, `${base}.webp`))
    await img.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(outDir, `${base}-800.webp`))
    if (media.length === 0 && (meta.width !== 1600 || meta.height !== 900)) warn(entry.slug, `la portada mide ${meta.width}x${meta.height}, se esperaba 1600x900`)
    const alt = entry.imageAlt && { en: entry.imageAlt.en?.[i] ?? '', es: entry.imageAlt.es?.[i] ?? '' }
    media.push({
      src: `${url}/${entry.slug}/${base}.webp`,
      srcSmall: `${url}/${entry.slug}/${base}-800.webp`,
      width: big.width,
      height: big.height,
      ...(alt && (alt.en || alt.es) ? { alt } : {}),
    })
  }
  return media
}

/** Une las dos imágenes del campo opcional `compare`, por ejemplo { "before": "antes.png", "after": "cover.png" }. */
function importCompare(entry, media) {
  if (!entry.compare) return undefined
  const find = (name) => media.find((m) => basename(m.src, '.webp') === basename(name ?? '', extname(name ?? '')))
  const pair = { before: find(entry.compare.before), after: find(entry.compare.after) }
  if (pair.before && pair.after) return pair
  warn(entry.slug, 'compare necesita dos imágenes que también estén en images')
  return undefined
}

/** Agrega ancho, alto y carga diferida a las imágenes del caso para evitar saltos de diseño. */
function sizeImages(html, entry) {
  const { img: OUT_IMG, url } = target(entry)
  return html.replace(/<img src="(\/(?:projects|drafts)\/[^"]+)"([^>]*)>/g, (tag, src, rest) => {
    const file = join(OUT_IMG, entry.slug, basename(src))
    let w, h
    if (existsSync(file) && src.endsWith('.svg')) {
      const head = readFileSync(file, 'utf8').slice(0, 600)
      const vb = head.match(/viewBox="[\d.]+\s+[\d.]+\s+([\d.]+)\s+([\d.]+)"/)
      w = head.match(/\swidth="([\d.]+)"/)?.[1] ?? vb?.[1]
      h = head.match(/\sheight="([\d.]+)"/)?.[1] ?? vb?.[2]
    }
    const size = w && h ? ` width="${Math.round(w)}" height="${Math.round(h)}"` : ''
    return `<img src="${src}"${rest}${size} loading="lazy" decoding="async">`
  })
}

function importCase(entry, dir) {
  if (!entry.caseStudy) return undefined
  const { url } = target(entry)
  const html = {}
  for (const lang of ['en', 'es']) {
    const name = entry.caseStudy[lang]
    if (!name) continue
    const file = inside(dir, name)
    if (!file) {
      warn(entry.slug, `caso de estudio no encontrado, ${name}`)
      continue
    }
    let md = readFileSync(file, 'utf8')
    // El título y el resumen ya salen en la página, así que se quita el primer encabezado H1.
    md = md.replace(/^\s*#\s+.+\n/, '')
    // Las imágenes relativas apuntan a la copia en WebP.
    md = md.replace(/\]\((?!https?:|\/)([^)\s]+)\.(png|jpe?g|webp|avif)\)/gi, (_, p) => `](${url}/${entry.slug}/${basename(p).replace(/[^a-zA-Z0-9_-]/g, '-')}.webp)`)
    md = md.replace(/\]\((?!https?:|\/)([^)\s]+\.svg)\)/gi, (_, p) => `](${url}/${entry.slug}/${basename(p).replace(/[^a-zA-Z0-9_.-]/g, '-')})`)
    html[lang] = sizeImages(sanitize(marked.parse(md, { async: false })), entry)
  }
  return Object.keys(html).length ? html : undefined
}

async function main() {
  if (!existsSync(SOURCE)) {
    console.log(`No existe ${SOURCE}. No hay entradas para importar.`)
    return
  }
  const folders = readdirSync(SOURCE, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
  const out = []
  const seen = new Set()
  console.log(`Leyendo ${folders.length} carpetas en ${SOURCE}`)
  for (const folder of folders) {
    const dir = join(SOURCE, folder)
    const jsonPath = join(dir, 'portfolio-entry.json')
    if (!existsSync(jsonPath)) continue
    let entry
    try {
      entry = JSON.parse(readFileSync(jsonPath, 'utf8').replace(/^\uFEFF/, ''))
    } catch (e) {
      warn(folder, `JSON inválido, ${e.message}`)
      continue
    }
    const errors = validate(entry, folder)
    if (errors.length) {
      warn(folder, `se omite. ${errors.join('. ')}`)
      continue
    }
    if (seen.has(entry.slug)) {
      warn(folder, `slug repetido "${entry.slug}", se omite`)
      continue
    }
    seen.add(entry.slug)
    const media = await importImages(entry, dir)
    const social = await importSocial(entry, dir)
    const caseHtml = importCase(entry, dir)
    const compare = importCompare(entry, media)
    out.push({
      ...entry,
      links: entry.links ?? {},
      images: entry.images ?? [],
      media: compare ? media.filter((m) => m !== compare.before) : media,
      ...(social ? { social } : {}),
      ...(caseHtml ? { caseHtml } : {}),
      compare,
    })
    console.log(`  ok ${entry.slug} (${entry.status}, ${media.length} imágenes${caseHtml ? ', caso de estudio' : ''})`)
  }

  // Limpia imágenes de entradas que ya no existen en la carpeta de origen.
  for (const o of Object.values(OUT)) {
    if (!existsSync(o.img)) continue
    for (const d of readdirSync(o.img, { withFileTypes: true })) {
      if (d.isDirectory() && !seen.has(d.name)) rmSync(join(o.img, d.name), { recursive: true, force: true })
    }
  }
  const ready = out.filter((e) => e.status === 'ready')
  const drafts = out.filter((e) => e.status !== 'ready')
  writeFileSync(OUT.ready.json, JSON.stringify(ready, null, 2) + '\n')
  writeFileSync(OUT.draft.json, JSON.stringify(drafts, null, 2) + '\n')
  console.log(`Listo. ${ready.length} listas en src/data/imported.json y ${drafts.length} borradores en src/data/imported.drafts.json (ignorado por git)`)
}

await main()
