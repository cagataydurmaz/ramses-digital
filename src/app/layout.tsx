import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import dynamic from 'next/dynamic'
import HtmlDil from '@/components/HtmlDil'
import './globals.css'
import ConsentScripts from '@/components/ConsentScripts'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LeadTracker from '@/components/LeadTracker'
import SayfaArkaPlani from '@/components/SayfaArkaPlani'

// Lazy-load widget'lar — first paint'i engellemez
const WhatsAppButton = dynamic(() => import('@/components/WhatsAppButton'), { ssr: false })
const PhoneButton = dynamic(() => import('@/components/PhoneButton'), { ssr: false })
const MobileContactBar = dynamic(() => import('@/components/MobileContactBar'), { ssr: false })
const KarEfekti = dynamic(() => import('@/components/KarEfekti'), { ssr: false })
const AsistanSohbet = dynamic(() => import('@/components/AsistanSohbet'), { ssr: false })
const AkilliBalon = dynamic(() => import('@/components/AkilliBalon'), { ssr: false })

const inter = Inter({
  // latin-ext: ş, ğ, İ, Ş, Ğ bu dosyada; önceden yüklenmezse 'optional' ayarında
  // ilk ziyarette bu harfler yedek fontla görünebiliyor.
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  // 'optional': tarayıcı ~100ms içinde font yükleyemezse fallback fontla devam eder,
  // swap beklemez → LCP fontun yüklenmesini beklemiyor, ~1s'ye düşer.
  // adjustFontFallback:true fallback fontun metriklerini Inter'e eşitler → görsel fark yok.
  display: 'optional',
  preload: true,
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ramsesdigital.com'),
  alternates: {
    canonical: 'https://ramsesdigital.com',
    languages: { 'tr-TR': 'https://ramsesdigital.com', 'en': 'https://ramsesdigital.com/en' },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  title: 'Ramses Dijital | SEO, Google Ads ve Web Tasarım Ajansı',
  description:
    'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı — web tasarımı, yazılım geliştirme ve performans odaklı dijital pazarlama.',
  keywords:
    'dijital pazarlama, yazılım ajansı, reklam ajansı, SEO, Google Ads, n8n otomasyon, web tasarım, e-posta pazarlama, veri analizi, dijital pazarlama Kocaeli, reklam ajansı İzmit, Ramses Dijital',
  applicationName: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
  authors: [{ name: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı', url: 'https://ramsesdigital.com' }],
  creator: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
  publisher: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
  category: 'Marketing & Advertising',
  openGraph: {
    title: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
    description: 'Web tasarımı, yazılım geliştirme ve performans odaklı dijital pazarlama — SEO, Google Ads, n8n otomasyon. Markanızı dijitalde büyütün.',
    locale: 'tr_TR',
    type: 'website',
    url: 'https://ramsesdigital.com',
    siteName: 'Ramses Dijital',
    images: [
      {
        url: 'https://ramsesdigital.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
    description: 'SEO, Google Ads, n8n otomasyon, web tasarımı ve yazılım geliştirmede uzman dijital ajans.',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A0F1E',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        {/* İngilizce sayfa (/en): sayfa dili ilk boyamadan önce "en" olsun */}
        <script dangerouslySetInnerHTML={{ __html: "if(location.pathname==='/en')document.documentElement.lang='en'" }} />
      </head>
      <body className="bg-[#0A0F1E] text-white antialiased">
        <Navbar />
        <main className="tema-acik tema-site relative isolate">
          <SayfaArkaPlani />
          {children}
        </main>
        <Footer />
        <HtmlDil />
        <WhatsAppButton />
        <PhoneButton />
        <MobileContactBar />
        <AsistanSohbet />
        <AkilliBalon />
        <LeadTracker />
        <KarEfekti />
        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JQWD80KVTJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            // Yansıtma koruması: site başka bir alan adında açılırsa asıl adrese yönlendir.
            (function(){var h=location.hostname;if(!/(^|\.)ramsesdigital\.com$/.test(h)&&!/^(localhost|127\.0\.0\.1)$/.test(h)&&!/\.vercel\.app$/.test(h)){location.replace('https://ramsesdigital.com'+location.pathname+location.search)}})();
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            // Kendi cihazını ölçümden çıkar: ?ic=1 ile açılan cihaz kalıcı olarak hariç (telefon dahil), ?ic=0 geri alır.
            var icCihaz=false;try{var icP=new URLSearchParams(location.search).get('ic');if(icP==='1'){localStorage.setItem('ramses_ic','1')}else if(icP==='0'){localStorage.removeItem('ramses_ic')}if(icP!==null){var icU=new URL(location.href);icU.searchParams.delete('ic');history.replaceState(null,'',icU.pathname+icU.search+icU.hash)}icCihaz=localStorage.getItem('ramses_ic')==='1'}catch(e){}
            // Yalnızca canlı sitede ölç; yerel testler, önizlemeler ve kendi cihazlarımız raporları şişirmesin.
            if (!icCihaz && /(^|\.)ramsesdigital\.com$/.test(location.hostname)) {
              gtag('config', 'G-JQWD80KVTJ');
              gtag('config', 'AW-18459249890');
            }
          `}
        </Script>
        {/* Clarity ve Meta Pixel */}
        <ConsentScripts />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': ['MarketingAgency', 'LocalBusiness'],
                '@id': 'https://ramsesdigital.com/#organization',
                name: 'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı',
                alternateName: ['Ramses Digital', 'Ramses Dijital', 'Ramses Reklam Ajansı', 'Ramses Dijital Reklam Ajansı'],
                url: 'https://ramsesdigital.com',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://ramsesdigital.com/logo.png',
                  width: 512,
                  height: 512,
                },
                description:
                  'Performans odaklı dijital pazarlama ajansı. SEO, Google Ads, n8n otomasyon, web tasarımı ve veri analizinde uzman. Türkiye geneli ve uluslararası hizmet.',
                slogan: 'Markanızı Dijitalde Büyütün, Gerçek Sonuçlar Elde Edin',
                image: 'https://ramsesdigital.com/og-image.png',
                telephone: '+905355601936',
                address: { '@type': 'PostalAddress', streetAddress: 'Körfez Mah. Sanayi Cd., Berk Sk., Dolphin AVM Kat:2', postalCode: '41050', addressLocality: 'İzmit', addressRegion: 'Kocaeli', addressCountry: 'TR' },
                hasMap: 'https://maps.app.goo.gl/xKzk4Q5VCeK4ePbz6',
                employee: { '@type': 'Person', name: 'Çağatay Durmaz', jobTitle: 'İş Geliştirme ve Yapay Zekâ Lideri' },
                email: 'ramsesdijital@gmail.com',
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '08:00',
                    closes: '21:00',
                  },
                ],
                priceRange: '₺₺',
                areaServed: [
                  { '@type': 'Country', name: 'Türkiye' },
                  { '@type': 'City', name: 'İzmit' },
                  { '@type': 'City', name: 'Kocaeli' },
                ],
                knowsAbout: [
                  'Search Engine Optimization (SEO)',
                  'Generative Engine Optimization (GEO)',
                  'Answer Engine Optimization (AEO)',
                  'Google Ads',
                  'Meta Ads (Instagram ve Facebook reklamları)',
                  'Social Media Management',
                  'Google Analytics 4',
                  'n8n Workflow Automation',
                  'Web Design and Development',
                  'Social Media Marketing',
                  'Content Marketing',
                  'Local SEO',
                ],
                knowsLanguage: ['tr', 'en'],
                sameAs: [
                  'https://www.instagram.com/ramsesdijital/',
                  'https://www.linkedin.com/company/ramses-digital-agency/',
                  'https://www.youtube.com/@RamsesDijital',
                  'https://maps.app.goo.gl/xKzk4Q5VCeK4ePbz6',
                ],
              },
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': 'https://ramsesdigital.com/#website',
                name: 'Ramses Dijital',
                alternateName: 'Ramses Dijital Ajansı',
                url: 'https://ramsesdigital.com/',
                inLanguage: 'tr-TR',
                publisher: { '@id': 'https://ramsesdigital.com/#organization' },
              },
            ]),
          }}
        />
      </body>
    </html>
  )
}
