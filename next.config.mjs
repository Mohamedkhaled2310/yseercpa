/** @type {import('next').NextConfig} */
const ONE_YEAR = 'public, max-age=31536000, immutable'
const ONE_WEEK = 'public, max-age=604800, stale-while-revalidate=86400'

const nextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,

  images: {
    // Serve modern formats: AVIF first (smallest), WebP fallback
    formats: ['image/avif', 'image/webp'],
    // Quality levels allowed for <Image quality={...}> (75 = default, 85–90 for hero photos)
    qualities: [75, 85, 90],
    deviceSizes: [390, 640, 750, 828, 1080, 1280, 1440, 1920, 2560],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },

  experimental: {
    // Two root layouts (ar + en) → one shared 404 for unmatched URLs
    globalNotFound: true,
    optimizePackageImports: ['lucide-react'],
  },

  async redirects() {
    return [
      // Old dynamic OG endpoint → static, pre-rendered preview image
      { source: '/og-preview', destination: '/og/home-ar.jpg', permanent: true },
    ]
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: ONE_YEAR }] },
      { source: '/og/:path*', headers: [{ key: 'Cache-Control', value: ONE_WEEK }] },
      { source: '/:file(yseer-[^/]+\\.(?:png|svg))', headers: [{ key: 'Cache-Control', value: ONE_WEEK }] },
    ]
  },
}

export default nextConfig
