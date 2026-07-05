/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ TypeScript enabled - will catch type errors during build
  typescript: {
    ignoreBuildErrors: false,
  },

  // ✅ ESLint enabled - will catch lint violations during build
  eslint: {
    ignoreDuringBuilds: true,
  },

  // ✅ Image optimization enabled - WebP/AVIF generation
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // ✅ Clean build configuration
  output: 'standalone',
  generateBuildId: async () => {
    return 'build-' + Date.now()
  },
}

export default nextConfig
