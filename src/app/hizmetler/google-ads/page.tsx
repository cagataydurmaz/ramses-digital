import type { Metadata } from 'next'
import KurucuKutusu from '@/components/KurucuKutusu'
import KampanyaSeridi from '@/components/KampanyaSeridi'
import { WhatsAppTelefonBolumu, GoogleAdsVideoBolumu } from '@/components/telefon/TelefonBolumleri'
import AdsButceGrafigi from '@/components/grafik/AdsButceGrafigi'
import ReklamTelefon from '@/components/telefon/ReklamTelefon'
import KapakGorseli from '@/components/KapakGorseli'
import KisaOzet from '@/components/KisaOzet'
import EticaretOrtakBolumu from '@/components/EticaretOrtakBolumu'
import FiyatHesaplaKarti from '@/components/FiyatHesaplaKarti'
import Link from 'next/link'
import CityLinksGrid from '@/components/CityLinksGrid'
import CalendlyButton from '@/components/CalendlyButton'
import { TrendingUp, Target, BarChart3, ShoppingBag, Youtube, Repeat, ArrowRight, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Google Ads Yönetimi ve Performans Reklamı | Ramses Dijital',
  description:
    'Profesyonel Google Ads kampanya yönetimi. Search, Display, YouTube, Shopping ve Remarketing kampanyaları; dönüşüm ölçümü ve şeffaf raporlama.',
  alternates: { canonical: 'https://ramsesdigital.com/hizmetler/google-ads' },
  openGraph: {
    title: 'Google Ads Yönetimi | Ramses Dijital',
    description: 'ROI odaklı Google Ads kampanya yönetimi. Search, Display, YouTube ve Remarketing.',
    url: 'https://ramsesdigital.com/hizmetler/google-ads',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Google Ads Yönetimi — Ramses Dijital',
    description: 'Search, Display, YouTube, Shopping. ROI odaklı reklam yönetimi.',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

const campaignTypes = [
  { icon: Target, title: 'Search Ads', desc: 'Google\'da aktif olarak hizmet/ürün arayan müşterilere ulaşın. En yüksek satın alma niyeti.' },
  { icon: TrendingUp, title: 'Display Ağı', desc: 'Milyonlarca web sitesinde marka bilinirliği ve retargeting kampanyaları.' },
  { icon: Youtube, title: 'YouTube Reklamları', desc: 'Video içerikle hedef kitleye duygusal bağ kurun. TrueView ve Bumper Ad formatları.' },
  { icon: ShoppingBag, title: 'Shopping Kampanyaları', desc: 'E-ticaret işletmeleri için ürün odaklı reklam. Görsel + fiyat + marka tek bakışta.' },
  { icon: Repeat, title: 'Remarketing', desc: 'Sitenizi ziyaret edip dönüşmeyen kullanıcıları geri kazanın.' },
  { icon: BarChart3, title: 'Performance Max', desc: 'Google\'ın AI destekli yeni nesil kampanyaları. Tüm kanalları otomatik optimize eder.' },
]

const process = [
  { step: '01', title: 'Hesap Denetimi', desc: 'Mevcut hesabınızın detaylı incelemesi: kayıp anahtar kelimeler, israf eden kampanyalar, kalite skorları ve dönüşüm takibi sağlığı.' },
  { step: '02', title: 'Strateji & Bütçe Planı', desc: 'Hedeflerinize göre kampanya yapısı, anahtar kelime listesi, teklif stratejisi ve aylık bütçe dağılımı.' },
  { step: '03', title: 'Reklam Yazımı & Görsel', desc: 'A/B test edilebilir 4-6 ad varyasyonu, profesyonel görseller ve landing page önerileri.' },
  { step: '04', title: 'Conversion Tracking', desc: 'GA4, GTM ile temiz dönüşüm takibi. Mikro/makro dönüşümler ayrı ayrı izlenir.' },
  { step: '05', title: 'Optimizasyon Döngüsü', desc: 'Haftalık teklif ayarları, negatif anahtar kelime listesi, ad performans analizi ve sürekli A/B test.' },
]

const faqs = [
  { q: 'Google Ads bütçem ne kadar olmalı?', a: 'İşletme büyüklüğüne ve sektöre göre değişir — KOBİ\'ler ile e-ticaret/geniş kitleli işletmeler farklı seviyelerde bütçe gerektirir. İlk ay test ve kalibre, sonraki aylar ölçeklendirme aşamasıdır. Ücretsiz danışmanlıkta size özel bütçe önerisi sunuyoruz.' },
  { q: 'Yönetim ücretiniz nedir?', a: 'İki ayrı ödeme var: reklam bütçeniz (doğrudan Google\'a gider, bize ödenmez) ve bizim yönetim ücretimiz. Yönetim ücreti işletmenizin büyüklüğüne ve kampanya kapsamına göre belirlenir; tahmini teklifi AI teklif hesaplayıcı ile 30 saniyede görebilirsiniz.' },
  { q: 'Ne kadar sürede sonuç alırım?', a: 'Search kampanyalarında ilk dönüşümler 1-7 gün içinde gelir. Optimal ROAS\'a ulaşmak için 30-60 günlük bir öğrenme süreci gerekir. Bu sürede algoritma anahtar kelime ve kitleyi öğrenir; üçüncü aydan itibaren ölçeklendirme başlar.' },
  { q: 'ROAS ne demek ve hedef ne olmalı?', a: 'ROAS = Gelir / Reklam Harcaması. Yani 4x ROAS, harcadığınız reklam bütçesinin 4 katı gelir getirdiği anlamına gelir. Sektöre göre değişmekle birlikte: e-ticaret 3-5x, B2B SaaS 5-10x, profesyonel hizmetler 6-15x sağlıklı hedeflerdir.' },
  { q: 'Reklam metnini siz mi yazıyorsunuz?', a: 'Evet, tüm reklam metni ve görsel tasarımları biz hazırlıyoruz. Sektörünüze özel 4-6 ad varyasyonu yazıp A/B testle en iyi performans göstereni belirliyoruz. Görsel ihtiyacında profesyonel grafiker desteği sağlıyoruz.' },
  { q: 'Sözleşme süresi ne kadar?', a: 'Taahhüt şartı yok. Google Ads algoritmasının öğrenme süresi nedeniyle en az 3 ay çalışmayı öneriyoruz; daha kısa çalışmalar yatırımınızı tam değerlendiremez. İsteğe bağlı 6 ay ve üzeri anlaşmada %10 yönetim indirimi sağlıyoruz.' },
  { q: 'Raporlama nasıl yapılıyor?', a: 'Aylık detaylı performans raporu (PDF) + canlı Looker Studio rapor panosu erişimi sağlıyoruz. Harcama, dönüşüm, ROAS, CPC, CTR ve sektörel kıyaslamalar şeffaf şekilde takip edilir. Haftalık 15 dk\'lık check-in görüşmesi de pakete dahil.' },
  { q: 'Mevcut Google Ads hesabımı devralabilir misiniz?', a: 'Evet, mevcut hesabınızın sahipliğini değiştirmeden, manager (MCC) hesabımız üzerinden erişim alıyoruz. Hesabınız tamamen size ait kalır; istediğiniz an erişimi geri çekebilirsiniz. Geçmiş veriler ve dönüşüm geçmişi korunur.' },
]

export default function GoogleAdsHizmetPage() {
  return (
    <>
      <section className="tema-koyu tema-hero relative pt-24 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18)_0%,rgba(249,115,22,0.06)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div data-hero-bolunmus className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 mb-6">
            <TrendingUp size={14} className="text-orange-400" />
            <span className="text-orange-400 text-xs font-medium tracking-wider uppercase">Google Ads · Performance Marketing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
            ROI Odaklı
            <br />
            <span className="gradient-text">Google Ads Yönetimi</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-10">
            Search&apos;ten YouTube&apos;a, Shopping&apos;den Remarketing&apos;e — bütçenizi en yüksek ROAS&apos;ı getirecek
            şekilde optimize ediyoruz. Şeffaf raporlama, gerçek sonuçlar.
          </p>
          <CalendlyButton label="Ücretsiz Hesap Denetimi" variant="primary" />
          </div>
          <div className="order-first lg:order-none mx-auto w-full max-w-[300px] lg:max-w-none">
            <ReklamTelefon aramalar={['izmit oto servis', 'gebze diş kliniği', 'kocaeli nakliyat']} />
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 px-6 border-y border-white/[0.04]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
          <div><div className="text-2xl md:text-4xl font-bold text-white">50+</div><div className="text-zinc-400 text-xs md:text-sm mt-1">Tamamlanan Proje</div></div>
          <div><div className="text-2xl md:text-4xl font-bold text-white">%96</div><div className="text-zinc-400 text-xs md:text-sm mt-1">Müşteri Memnuniyeti</div></div>
          <div><div className="text-2xl md:text-4xl font-bold text-white">Aylık</div><div className="text-zinc-400 text-xs md:text-sm mt-1">Şeffaf Rapor</div></div>
          <div><div className="text-2xl md:text-4xl font-bold text-white">5.0/5</div><div className="text-zinc-400 text-xs md:text-sm mt-1">Google Puanı</div></div>
        </div>
      </section>

      <KampanyaSeridi hizmetler={['Google Ads']} basliklar={['Google Ads', 'Referans', 'Kocaeli']} />
      <WhatsAppTelefonBolumu ters />
      <GoogleAdsVideoBolumu ters />
      <AdsButceGrafigi />
      <EticaretOrtakBolumu />

      <KurucuKutusu yerel />
      <KisaOzet>
        Google Ads, arama yapan kişinin karşısına hemen çıkmanızı sağlar; bütçe durunca görünürlük de durur. Kampanya kurulumu, dönüşüm takibi ve düzenli optimizasyonu biz yürütüyoruz; reklam bütçesi doğrudan Google’a ödenir, yönetim ücretimiz ayrıdır.
      </KisaOzet>

      <FiyatHesaplaKarti />




      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-orange-500 text-sm font-medium tracking-wider uppercase mb-3">Kampanya Türleri</p>
            <h2 className="text-4xl font-bold text-white mb-4">Tüm Google Ads Kanalları</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Her hedef için doğru kampanya türü. Tek bir formül değil, işletmenize özel strateji.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {campaignTypes.map((c) => {
              const Icon = c.icon
              return (
                <div key={c.title} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6 hover:border-orange-500/30 transition-colors">
                  <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={20} className="text-orange-400" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{c.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{c.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <KapakGorseli src="/gorseller/google-ads.webp" alt="Dizüstü bilgisayar ekranında reklam performans grafikleri" />

      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-orange-500 text-sm font-medium tracking-wider uppercase mb-3">Süreç</p>
            <h2 className="text-4xl font-bold text-white mb-4">5 Adımda Google Ads</h2>
          </div>
          <div className="space-y-4">
            {process.map((p) => (
              <div key={p.step} className="belir flex gap-6 items-start bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <div className="surec-no text-3xl font-bold gradient-text shrink-0">{p.step}</div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{p.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">Google Ads&apos;te Başarının Sırrı</h2>
          <div className="space-y-5 text-zinc-300 leading-relaxed">
            <p>Google Ads, doğru kurgulandığında hizmetinizi arayan kişinin karşısına hemen çıkmanızı sağlayan en doğrudan dijital pazarlama kanallarından biridir. Yanlış kurgulandığındaysa bütçenizi haftalar içinde tüketebilir. Aradaki fark: <strong className="text-white">veri ve disiplin</strong>.</p>
            <p>Birçok ajans &ldquo;set it and forget it&rdquo; mantığıyla çalışır: kampanyayı kurar ve aylarca dokunmaz. Biz aksine, haftalık teklif optimizasyonu, negatif anahtar kelime ekleme, ad performans analizi ve A/B testlerle sürekli iyileştirme yaparız.</p>
            <p>Uzun kuyruklu anahtar kelimelerle düşük CPC&apos;li yüksek dönüşümlü kampanyalar kurabiliyoruz. Coğrafi hedefleme, saat ve cihaz optimizasyonları gibi mikro detaylar ROAS&apos;ınızı katlıyor.</p>
            <p>Ramses Dijital ekibi kampanyaları her ay aynı disiplinle yönetir: dönüşüm ölçümü kurulmadan reklam açılmaz, talep getirmeyen anahtar kelimeler durdurulur ve sonuçlar sade bir raporla paylaşılır.</p>
          </div>
        </div>
      </section>

      <CityLinksGrid servis="google-ads" />

      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-medium tracking-wider uppercase mb-3">SSS</p>
            <h2 className="text-4xl font-bold text-white mb-4">Sık Sorulan Sorular</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <details key={i} className="group bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.12] transition-colors">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <h3 className="text-white font-semibold text-base">{item.q}</h3>
                  <span className="text-orange-400 text-2xl leading-none group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <p className="text-zinc-400 text-sm leading-relaxed mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">İlgili Rehberler</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/blog/google-ads-tam-rehberi-2024" className="group bg-[#0D1225] border border-white/[0.06] hover:border-orange-500/30 rounded-xl p-5 transition-all">
              <p className="text-orange-400 text-xs font-medium uppercase tracking-wider mb-2">Rehber</p>
              <h3 className="text-white font-medium leading-snug group-hover:text-orange-300 transition-colors">Google Ads Tam Rehberi 2024</h3>
            </Link>
            <Link href="/blog/yapay-zeka-ile-rakip-analizi" className="group bg-[#0D1225] border border-white/[0.06] hover:border-orange-500/30 rounded-xl p-5 transition-all">
              <p className="text-orange-400 text-xs font-medium uppercase tracking-wider mb-2">Strateji</p>
              <h3 className="text-white font-medium leading-snug group-hover:text-orange-300 transition-colors">Yapay Zeka ile Rakip Analizi</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-b from-orange-500/10 to-transparent border border-orange-500/20 rounded-3xl p-10 md:p-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Kampanyanızı Birlikte İnceleyelim</h2>
          <p className="text-zinc-400 text-lg mb-8">Mevcut Google Ads hesabınızı ücretsiz inceleyip, israf eden alanları ve kazanç fırsatlarını çıkartalım.</p>
          <CalendlyButton label="Ücretsiz Hesap Denetimi" variant="primary" />
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Service',
        name: 'Google Ads Yönetimi',
        description: 'Türkiye genelindeki işletmeler için Search, Display, YouTube, Shopping ve Remarketing kampanya yönetimi.',
        provider: { '@type': 'Organization', name: 'Ramses Dijital', url: 'https://ramsesdigital.com' },
        areaServed: { '@type': 'Country', name: 'Türkiye' },
        serviceType: 'Pay Per Click Advertising',
        url: 'https://ramsesdigital.com/hizmetler/google-ads',
      })}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      })}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: 'https://ramsesdigital.com' },
          { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: 'https://ramsesdigital.com/hizmetler' },
          { '@type': 'ListItem', position: 3, name: 'Google Ads Yönetimi', item: 'https://ramsesdigital.com/hizmetler/google-ads' },
        ],
      })}} />
    </>
  )
}
