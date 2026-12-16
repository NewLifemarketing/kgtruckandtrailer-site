// Makes WebP copies of every photo at each width next/image asks for, in public/opt (not committed).
import { mkdir, readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const WIDTHS = [128, 256, 384, 640, 828, 1200, 1920] // same as next.config.ts
const DIRS = ['images/stock', 'brand']

for (const dir of DIRS) {
  const out = path.join('public/opt', dir)
  await mkdir(out, { recursive: true })
  for (const file of await readdir(path.join('public', dir))) {
    const src = path.join('public', dir, file)
    const { mtimeMs } = await stat(src)
    await Promise.all(WIDTHS.map(async (width) => {
      const dest = path.join(out, `${path.parse(file).name}-${width}.webp`)
      const done = await stat(dest).catch(() => null)
      if (done && done.mtimeMs > mtimeMs) return
      await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 75 }).toFile(dest)
    }))
  }
}
