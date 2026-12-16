// Points next/image at the WebP copies made by scripts/optimize-images.mjs.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return src.replace(/^\//, '/opt/').replace(/\.\w+$/, `-${width}.webp`)
}
