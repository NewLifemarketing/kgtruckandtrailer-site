import type { NextConfig } from 'next'

// Static site for GitHub Pages (see .github/workflows/pages.yml). There is no image server there,
// so scripts/optimize-images.mjs makes the sizes below before each build. Keep both lists the same.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [128, 256, 384],
  },
}

export default nextConfig
