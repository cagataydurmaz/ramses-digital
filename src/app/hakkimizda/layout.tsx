import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkımızda | Ramses Dijital — Mühendislik Temelli Dijital Ajans',
  description:
    'Mühendis kökenli bir ekiple çalışan Ramses Dijital\'in hikâyesi ve değerleri. 50+ tamamlanan proje, 5+ yıl deneyim.',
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
              '5+ yıllık deneyime sahip dijital pazarlama ajansı. Mühendis kökenli bir ekip tarafından yürütülen, veri odaklı ve şeffaf raporlayan ajans.',
            mainEntity: {
              '@type': 'Organization',
              name: 'Ramses Dijital',
              url: 'https://ramsesdigital.com',
            },
          }),
        }}
      />
    </>
  )
}
