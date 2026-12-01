import type { Metadata } from 'next'
import { PlayCircle } from 'lucide-react'
import CalendlyButton from '@/components/CalendlyButton'
import VideoGalerisi from '@/components/video/VideoGalerisi'
import { kanalVideolari, yatayKapak, YT_KANAL_URL } from '@/lib/youtube'
import { kisaVideolar } from '@/lib/reels'

// Liste YouTube kanalından gelir; 6 saatte bir yenilenir (yeni video kendiliğinden eklenir).
export const revalidate = 3600

const URL = 'https://ramsesdigital.com/videolar'
export const metadata: Metadata = {
  title: 'Dijital Pazarlama Videoları: 30 Saniyede İpuçları | Ramses Dijital',
  description: 'Google’da görünürlük, SEO, reklam, web sitesi ve sosyal medya üzerine kısa ve uygulanabilir videolar. Güzellik merkezi ve diş kliniği gibi sektörlere özel ipuçları.',
  alternates: { canonical: URL },
  openGraph: { title: 'Dijital Pazarlama Videoları | Ramses Dijital', description: '30 saniyede uygulanabilir dijital pazarlama ipuçları.', url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

export default async function VideolarPage() {
  const [shorts, kanal] = await Promise.all([kisaVideolar(), kanalVideolari()])
  const yatay = kanal.filter((v) => !v.shorts)
  const site = 'https://ramsesdigital.com'
  const videoNesneleri = [
    ...shorts.filter((v) => v.yt).map((v) => ({ id: v.yt!, ad: v.baslik, tarih: v.tarih, kapak: site + v.kapak, url: `https://www.youtube.com/shorts/${v.yt}` })),
    ...yatay.map((v) => ({ id: v.id, ad: v.baslik, tarih: v.tarih, kapak: yatayKapak(v.id), url: `https://www.youtube.com/watch?v=${v.id}` })),
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: 'Ramses Dijital videoları', url: URL },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
        { '@type': 'ListItem', position: 2, name: 'Videolar', item: URL },
      ] },
      { '@type': 'ItemList', itemListElement: videoNesneleri.map((v, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'VideoObject', name: v.ad, description: v.ad, uploadDate: v.tarih, thumbnailUrl: v.kapak, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, url: v.url },
      })) },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="tema-koyu tema-hero relative pt-32 pb-14 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <PlayCircle size={14} className="text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Her gün yeni bir ipucu</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Dijital Pazarlama <span className="gradient-text">Videoları</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Google’da görünmek, reklam, web sitesi ve sosyal medya üzerine kısa, uygulanabilir videolar. Videolar burada oynar; yenileri her gün eklenir.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <CalendlyButton label="Ücretsiz Danışmanlık Al" variant="primary" />
            <a href={YT_KANAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl border border-white/20 px-5 py-3 text-white font-semibold hover:border-white/50 transition-colors">YouTube kanalımız</a>
          </div>
        </div>
      </section>
      {shorts.length + yatay.length > 0 ? <VideoGalerisi shorts={shorts} yatay={yatay} /> : (
        <section className="py-16 px-6"><p className="max-w-xl mx-auto text-center text-zinc-400">Videolar şu an yüklenemedi. YouTube kanalımızdan izleyebilirsiniz.</p></section>
      )}
    </>
  )
}
