import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const jobs = [
  {
    src: 'public/assets/images/food/shrimp-dumplings-cutout.webp',
    out: 'public/assets/print/shrimp-dumplings-duotone.webp',
    dark: [126, 18, 28],
    light: [244, 234, 210],
    levels: 5,
  },
  {
    src: 'public/assets/images/transport/hk-star-ferry-cutout.webp',
    out: 'public/assets/print/star-ferry-duotone.webp',
    dark: [9, 28, 150],
    light: [244, 234, 210],
    levels: 4,
  },
  {
    src: 'public/assets/images/culture/red-flower-branch-cutout.webp',
    out: 'public/assets/print/red-flower-branch-silhouette.webp',
    silhouette: [226, 0, 18],
  },
  {
    src: 'public/assets/images/food/roast-pigeons-cutout.webp',
    out: 'public/assets/print/roast-pigeons-silhouette.webp',
    silhouette: [12, 32, 180],
  },
]

await mkdir('public/assets/print', { recursive: true })

for (const job of jobs) {
  const { data, info } = await sharp(job.src)
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const out = Buffer.alloc(data.length)

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = data[i + 3]

    if (a === 0) {
      out[i] = 0
      out[i + 1] = 0
      out[i + 2] = 0
      out[i + 3] = 0
      continue
    }

    if (job.silhouette) {
      out[i] = job.silhouette[0]
      out[i + 1] = job.silhouette[1]
      out[i + 2] = job.silhouette[2]
      out[i + 3] = a
      continue
    }

    let l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    l = Math.round(l * (job.levels - 1)) / (job.levels - 1)
    out[i] = Math.round(job.dark[0] + (job.light[0] - job.dark[0]) * l)
    out[i + 1] = Math.round(job.dark[1] + (job.light[1] - job.dark[1]) * l)
    out[i + 2] = Math.round(job.dark[2] + (job.light[2] - job.dark[2]) * l)
    out[i + 3] = a
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 86, alphaQuality: 92, effort: 6 })
    .toFile(job.out)

  console.log(job.out)
}
