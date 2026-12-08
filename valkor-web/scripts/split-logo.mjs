// Recorta el archivo ORIGINAL del logo en monograma y wordmark, con fondo transparente.
// No redibuja nada: solo recorta y convierte el negro de fondo en transparencia.
// Uso: node scripts/split-logo.mjs
import sharp from "sharp"

const SRC = "public/brand/valkor-logo-original.png"
const OUT = "public/brand"

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: w, height: h, channels: c } = info

const lum = (i) => Math.max(data[i], data[i + 1], data[i + 2])
const rowHas = (y) => {
  for (let x = 0; x < w; x++) if (lum((y * w + x) * c) > 60) return true
  return false
}

// Bandas horizontales con contenido (monograma arriba, wordmark abajo)
const bands = []
let start = -1
let gap = 0
for (let y = 0; y < h; y++) {
  if (rowHas(y)) {
    if (start < 0) start = y
    gap = 0
  } else if (start >= 0 && ++gap > 12) {
    bands.push([start, y - gap])
    start = -1
  }
}
if (start >= 0) bands.push([start, h - 1])
console.log("bandas", bands)

const bbox = ([y0, y1]) => {
  let x0 = w, x1 = 0
  for (let y = y0; y <= y1; y++)
    for (let x = 0; x < w; x++)
      if (lum((y * w + x) * c) > 60) { if (x < x0) x0 = x; if (x > x1) x1 = x }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }
}

// Negro -> transparente (alpha = luminancia máxima, color des-premultiplicado)
const toTransparent = async (region, file, pad) => {
  const { data: d, info: i } = await sharp(SRC).extract(region).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let p = 0; p < d.length; p += 4) {
    const a = Math.max(d[p], d[p + 1], d[p + 2])
    if (a < 8) { d[p + 3] = 0; continue }
    d[p] = Math.min(255, Math.round((d[p] * 255) / a))
    d[p + 1] = Math.min(255, Math.round((d[p + 1] * 255) / a))
    d[p + 2] = Math.min(255, Math.round((d[p + 2] * 255) / a))
    d[p + 3] = a
  }
  await sharp(d, { raw: { width: i.width, height: i.height, channels: 4 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(`${OUT}/${file}`)
  console.log(file, i.width, i.height)
}

const [mono, word] = bands
await toTransparent(bbox(mono), "valkor-monogram.png", 8)
await toTransparent(bbox(word), "valkor-wordmark.png", 4)

// Favicon / OG: monograma sobre negro
const monoBox = bbox(mono)
const side = Math.max(monoBox.width, monoBox.height) + 80
await sharp({ create: { width: side, height: side, channels: 4, background: "#000000" } })
  .composite([{ input: `${OUT}/valkor-monogram.png`, gravity: "center" }])
  .png()
  .toBuffer()
  .then((buf) => sharp(buf).resize(512, 512).png().toFile("app/icon.png"))
await sharp(SRC).resize(1200, 630, { fit: "contain", background: "#000000" }).png().toFile("app/opengraph-image.png")
console.log("icon + og listos")
