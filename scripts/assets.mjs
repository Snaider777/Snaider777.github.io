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
      background_color: '#0b0f22',
      theme_color: '#0b0f22',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    null,
    2,
  ) + '\n',
)

// Imagen Open Graph de 1200 x 630, con la fuente, la paleta y las curvas de nivel del sitio.
const photo = readFileSync(join(pub, 'img/snaider-400.jpg')).toString('base64')
const font = readFileSync(join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')).toString('base64')
const map = JSON.parse(readFileSync(join(root, 'src/data/contours.json'), 'utf8'))
const rings = map.rings.map((r) => `<path class="${r.major ? 'major' : ''}" d="${r.d.join('')}"/>`).join('')
const host = site.siteUrl.replace('https://', '')
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0b0f22;color:#f1f3fc;font-family:Archivo,sans-serif;position:relative;overflow:hidden}
svg{position:absolute;width:1680px;height:1260px;left:60px;top:-315px;fill:none;stroke:#aab6ff;stroke-width:1.4;opacity:.42;-webkit-mask-image:linear-gradient(90deg,transparent 28%,#000 48%)}
.major{stroke-width:2.6}
img{position:absolute;left:749px;top:164px;width:302px;height:302px;border-radius:50%;object-fit:cover}
.txt{position:absolute;left:76px;top:0;bottom:0;width:660px;display:flex;flex-direction:column;justify-content:center}
h1{font-size:98px;font-weight:800;font-stretch:112%;letter-spacing:-3px;line-height:.95}
.role{font-size:35px;font-weight:560;color:#aab6ff;margin-top:30px;line-height:1.2}
.url{font-size:25px;font-stretch:90%;font-weight:500;color:#a9b1d0;margin-top:46px}
</style></head><body><svg viewBox="0 0 ${map.width} ${map.height}">${rings}</svg>
<img src="data:image/jpeg;base64,${photo}"><div class="txt">
<h1>Snaider Granadino</h1>
<p class="role">Forward Deployed AI Engineer<br>and Full Stack Developer</p>
<p class="url">${host}</p>
</div></body></html>`
const browser = await launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: join(pub, 'og-image.png') })
await browser.close()
console.log('assets listos')
