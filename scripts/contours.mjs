// Genera las curvas de nivel del fondo (src/data/contours.json). Uso: npm run contours
// Es un relieve inventado con la forma del volcán de Izalco: un cono casi perfecto con barrancos
// en las faldas y dos cerros vecinos al norte. No son datos topográficos reales.
import { writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const W = 1600
const H = 1200
const CX = W / 2
const CY = H / 2
const STEP = 10

function height(x, y) {
  const dx = x - CX
  const dy = y - CY
  const r = Math.hypot(dx, dy)
  const a = Math.atan2(dy, dx)
  // Los barrancos se marcan más lejos de la cima, que se mantiene redonda.
  const gully = Math.min(1, Math.max(0, (r - 150) / 420))
  const wobble = 1 + gully * (0.07 * Math.sin(3 * a + 0.6) + 0.045 * Math.sin(5 * a + 2.1) + 0.03 * Math.sin(9 * a + 0.4 + r / 160))
  const cone = 1000 * Math.exp(-(r * wobble) / 330)
  const hill = (hx, hy, h, s) => h * Math.exp(-(((x - hx) / s) ** 2 + ((y - hy) / (s * 0.8)) ** 2))
  return cone + hill(1330, 170, 330, 230) + hill(330, 150, 260, 250) + hill(1380, 1010, 120, 260)
}

const nx = W / STEP + 1
const ny = H / STEP + 1
const grid = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => height(i * STEP, j * STEP)))

/** Marching squares: segmentos de cada celda unidos en líneas. */
function contour(level) {
  const next = new Map()
  const pts = new Map()
  const key = (i, j, side) => `${i},${j},${side}`
  const t = (a, b) => (level - a) / (b - a)
  for (let j = 0; j < ny - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const [a, b, c, d] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]]
      const code = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
      if (code === 0 || code === 15) continue
      const top = key(i, j, 'h')
      const bottom = key(i, j + 1, 'h')
      const left = key(i, j, 'v')
      const right = key(i + 1, j, 'v')
      if ((a > level) !== (b > level)) pts.set(top, [(i + t(a, b)) * STEP, j * STEP])
      if ((d > level) !== (c > level)) pts.set(bottom, [(i + t(d, c)) * STEP, (j + 1) * STEP])
      if ((a > level) !== (d > level)) pts.set(left, [i * STEP, (j + t(a, d)) * STEP])
      if ((b > level) !== (c > level)) pts.set(right, [(i + 1) * STEP, (j + t(b, c)) * STEP])
      const segs = {
        1: [[left, bottom]], 2: [[bottom, right]], 3: [[left, right]], 4: [[right, top]],
        5: [[left, top], [right, bottom]], 6: [[bottom, top]], 7: [[left, top]], 8: [[top, left]],
        9: [[top, bottom]], 10: [[top, right], [bottom, left]], 11: [[top, right]], 12: [[right, left]],
        13: [[right, bottom]], 14: [[bottom, left]],
      }[code]
      for (const [p, q] of segs) {
        next.set(p, [...(next.get(p) ?? []), q])
        next.set(q, [...(next.get(q) ?? []), p])
      }
    }
  }
  const seen = new Set()
  const lines = []
  // Primero las líneas abiertas (tocan el borde) y después las cerradas.
  const starts = [...next.keys()].sort((p, q) => next.get(p).length - next.get(q).length)
  for (const s of starts) {
    if (seen.has(s)) continue
    const line = [s]
    seen.add(s)
    let cur = s
    for (;;) {
      const n = next.get(cur).find((k) => !seen.has(k))
      if (!n) break
      seen.add(n)
      line.push(n)
      cur = n
    }
    lines.push({ closed: next.get(s).length === 2, pts: line.map((k) => pts.get(k)) })
  }
  return lines
}

/** Toma pocos puntos repartidos por igual y los une con curvas suaves (Catmull-Rom a Bézier). */
function toPath({ pts, closed }) {
  const acc = [0]
  const all = closed ? [...pts, pts[0]] : pts
  for (let i = 1; i < all.length; i++) acc.push(acc[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]))
  const total = acc.at(-1)
  if (total < 260) return null
  const n = Math.max(8, Math.round(total / 85))
  const out = []
  let k = 0
  for (let i = 0; i <= n - (closed ? 1 : 0); i++) {
    const at = (total * i) / n
    while (k < acc.length - 2 && acc[k + 1] < at) k++
    const f = (at - acc[k]) / (acc[k + 1] - acc[k] || 1)
    out.push([all[k][0] + f * (all[k + 1][0] - all[k][0]), all[k][1] + f * (all[k + 1][1] - all[k][1])])
  }
  const at = (i) => (closed ? out[(i + out.length) % out.length] : out[Math.min(out.length - 1, Math.max(0, i))])
  const f = (v) => Math.round(v)
  let d = `M${f(out[0][0])} ${f(out[0][1])}`
  const count = closed ? out.length : out.length - 1
  for (let i = 0; i < count; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += i === 0 ? `C${f(c1[0])} ${f(c1[1])} ` : 'S'
    d += `${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + (closed ? 'Z' : '')
}

const levels = [620, 555, 495, 440, 390, 345, 305, 268, 235, 205, 178, 154, 132, 112]
const rings = levels
  .map((l, i) => ({ i, major: i % 4 === 0, d: contour(l).map(toPath).filter(Boolean) }))
  .filter((r) => r.d.length > 0)
const data = { width: W, height: H, rings }
writeFileSync(join(root, 'src/data/contours.json'), JSON.stringify(data) + '\n')
console.log(`contours: ${rings.length} niveles, ${rings.reduce((n, r) => n + r.d.length, 0)} líneas, ${JSON.stringify(data).length} bytes`)
