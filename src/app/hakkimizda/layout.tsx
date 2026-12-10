import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkımızda | Ramses Dijital — Mühendislik Temelli Dijital Ajans',
  description:
    '2019\'dan bu yana mühendis kökenli bir ekiple çalışan Ramses Dijital\'in hikâyesi, ekibi ve değerleri. 50+ tamamlanan proje, 5+ yıl deneyim.',
  openGraph: {
    title: 'Hakkımızda | Ramses Dijital',
    description: 'Mühendislik disiplini ile dijital pazarlamayı birleştiren ajans. 5+ yıl deneyim, 50+ proje.',
    url: 'https://ramsesdigital.com/hakkimizda',
  },
  alternates: { canonical: 'https://ramsesdigital.com/hakkimizda' },
}

export default function HakkimizdaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Hakkımızda — Ramses Dijital',
            url: 'https://ramsesdigital.com/hakkimizda',
            description:
              '2019\'dan bu yana dijital pazarlama ajansı. Mühendis kökenli bir ekip tarafından yürütülen, veri odaklı ve şeffaf raporlayan ajans.',
            mainEntity: {
              '@type': 'Organization',
              name: 'Ramses Dijital',
              url: 'https://ramsesdigital.com',
              foundingDate: '2019',
              foundingLocation: 'İstanbul, Türkiye',
              employee: {
                '@type': 'Person',
                name: 'Çağatay Durmaz',
                jobTitle: 'İş Geliştirme ve Yapay Zekâ Lideri',
                description: 'Elektrik-elektronik mühendisi. Yapay zekâ ve otomasyon, SEO, Google Ads ve web projeleri yürütüyor.',
                image: 'https://ramsesdigital.com/ekip/cagatay-durmaz-2026b.webp',
                url: 'https://ramsesdigital.com/hakkimizda',
              },
            },
          }),
        }}
      />
    </>
  )
}
