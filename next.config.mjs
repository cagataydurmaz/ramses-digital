/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Kota: optimize edilen görseller 31 gün önbellekte kalsın (Next 14 varsayılanı 60 sn → sık sunucu trafiği), en büyük genişlik 1920
    minimumCacheTTL: 2678400,
    // Daha az genişlik = her <img> srcset'i yarı boyda (sayfa HTML'i küçülür) ve daha az görsel dönüştürme
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'image.thum.io',
      },
      {
        // YouTube Shorts dikey kareleri (kısa video şeridi, /videolar)
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
    ],
  },
  async headers() {
    // Güvenlik başlıkları: tarayıcıya "siteyi başka sitelerin içine gömme, dosya türünü tahmin etme,
    // kamera/mikrofon/konum isteme" der. Görünümü değiştirmez. (HSTS'yi Vercel zaten gönderiyor.)
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/hizmetler/seo-kocaeli', destination: '/kocaeli-seo', permanent: true },
      { source: '/hizmetler/web-tasarim-kocaeli', destination: '/kocaeli-web-tasarim', permanent: true },
      { source: '/hizmetler/google-ads-kocaeli', destination: '/kocaeli-google-ads', permanent: true },
    ]
  },
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
};

export default nextConfig;
