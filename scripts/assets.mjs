// Genera la foto en WebP/JPG, los íconos y la imagen Open Graph. Uso: npm run assets
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { launch } from './browser.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const site = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'))
mkdirSync(join(pub, 'img'), { recursive: true })

// Foto: recorte cuadrado con cabeza y hombros. assets/foto.png ya tiene sus proporciones reales
// (410 x 464). La de los CV viejos venía estirada a lo ancho y se corrigió antes de copiarla aquí.
const crop = sharp(join(root, 'assets/foto.png')).extract({ left: 15, top: 0, width: 380, height: 380 }).resize(400, 400, { kernel: 'lanczos3' })
await crop.clone().resize(320).webp({ quality: 85 }).toFile(join(pub, 'img/snaider-320.webp'))
await crop.clone().webp({ quality: 85 }).toFile(join(pub, 'img/snaider-400.webp'))
await crop.clone().jpeg({ quality: 86, mozjpeg: true }).toFile(join(pub, 'img/snaider-400.jpg'))

// Íconos a partir del SVG.
const svg = readFileSync(join(pub, 'favicon.svg'))
const png = (size) => sharp(svg, { density: 384 }).resize(size, size).png().toBuffer()
writeFileSync(join(pub, 'apple-touch-icon.png'), await png(180))
writeFileSync(join(pub, 'icon-192.png'), await png(192))
writeFileSync(join(pub, 'icon-512.png'), await png(512))
// favicon.ico con una imagen PNG de 32 px dentro.
const ico32 = await png(32)
const header = Buffer.alloc(22)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(1, 4)
header.writeUInt8(32, 6)
header.writeUInt8(32, 7)
header.writeUInt16LE(1, 10)
header.writeUInt16LE(32, 12)
header.writeUInt32LE(ico32.length, 14)
header.writeUInt32LE(22, 18)
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([header, ico32]))

writeFileSync(
  join(pub, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Snaider Granadino',
      short_name: 'Snaider',
      start_url: '/',
      display: 'browser',
      background_color: '#09090b',
      theme_color: '#09090b',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ) + '\n',
)

// Imagen Open Graph de 1200 x 630.
const photo = readFileSync(join(pub, 'img/snaider-400.jpg')).toString('base64')
const host = site.siteUrl.replace('https://', '')
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#09090b;color:#fafafa;font-family:'Segoe UI',Inter,Arial,sans-serif;display:flex;align-items:center;padding:0 88px;gap:72px;position:relative;overflow:hidden}
body:before{content:'';position:absolute;inset:0;background:radial-gradient(700px 420px at 85% 0%,rgba(59,130,246,.35),transparent 70%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:40px 40px}
.txt{position:relative;flex:1}
.tag{display:inline-block;font:500 22px Consolas,monospace;color:#6ee7b7;border:1px solid #2a2a30;border-radius:999px;padding:8px 18px;background:#131316}
h1{font-size:76px;font-weight:650;letter-spacing:-1.5px;margin-top:28px;line-height:1.05}
.role{font-size:32px;color:#93c5fd;margin-top:16px;font-weight:550}
.stack{font:400 20px Consolas,monospace;color:#a1a1aa;margin-top:30px;white-space:nowrap}
.url{font:500 22px Consolas,monospace;color:#a1a1aa;margin-top:40px}
img{position:relative;width:340px;height:340px;border-radius:36px;object-fit:cover;border:1px solid #2a2a30;box-shadow:0 30px 60px rgba(0,0,0,.5)}
</style></head><body><div class="grid"></div><div class="txt">
<span class="tag">Available for remote work</span>
<h1>Snaider Granadino</h1>
<div class="role">Forward Deployed AI Engineer<br>and Full Stack Developer</div>
<div class="stack">TypeScript, React, Node.js, PostgreSQL, CI/CD</div>
<div class="url">${host}</div>
</div><img src="data:image/jpeg;base64,${photo}"></body></html>`
const browser = await launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.screenshot({ path: join(pub, 'og-image.png') })
await browser.close()
console.log('assets listos')
