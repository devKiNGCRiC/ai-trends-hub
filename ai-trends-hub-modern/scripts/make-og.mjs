// Regenerates public/og.png (the social share card) from the same contour
// maths as the hero. Run: node scripts/make-og.mjs
import sharp from 'sharp'
import { contours } from 'd3-contour'

const W = 1200, H = 630, NX = 120, NY = 63
const F = [
  [0.72, 0.6, -1.0, 0.13], [0.24, 0.32, -0.62, 0.09], [0.3, 0.8, -0.48, 0.08],
  [0.5, 0.42, 0.5, 0.1], [0.84, 0.22, 0.32, 0.08], [0.1, 0.62, 0.25, 0.07],
]
const loss = (x, y) => F.reduce((v, [fx, fy, h, s]) => v + h * Math.exp(-((x - fx) ** 2 + (y - fy) ** 2) / (2 * s * s)), 1.2 + 0.9 * ((x - 0.5) ** 2 + (y - 0.5) ** 2))
const values = []
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) values.push(loss((i + 0.5) / NX, (j + 0.5) / NY))
const sx = W / NX, sy = H / NY
const paths = contours().size([NX, NY]).thresholds(18)(values).map((c, k) => {
  const d = c.coordinates.flatMap((poly) => poly.map((ring) => 'M' + ring.map(([x, y]) => `${(x * sx).toFixed(1)},${(y * sy).toFixed(1)}`).join('L') + 'Z')).join('')
  return `<path d="${d}" fill="none" stroke="#9A6B3F" stroke-opacity="${k % 4 === 0 ? 0.8 : 0.4}" stroke-width="${k % 4 === 0 ? 2.4 : 1.2}"/>`
}).join('')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="100%" height="100%" fill="#EEF1EC"/>${paths}
<rect x="56" y="150" width="760" height="330" rx="18" fill="#EEF1EC" fill-opacity="0.94" stroke="#C5CDC4"/>
<text x="96" y="250" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="76" font-weight="700" fill="#1F2A2E">AI Trends Hub</text>
<text x="96" y="322" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="34" fill="#1F2A2E">Try real AI models,</text>
<text x="96" y="368" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="34" fill="#1F2A2E">then see how they work.</text>
<rect x="96" y="410" width="120" height="10" rx="5" fill="#F2C230"/>
<circle cx="${0.72 * W}" cy="${0.6 * H}" r="13" fill="#F2C230" stroke="#1F2A2E" stroke-width="4"/>
</svg>`
await sharp(Buffer.from(svg)).png().toFile('public/og.png')
console.log('wrote public/og.png')
