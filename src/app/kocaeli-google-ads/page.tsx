import type { Metadata } from 'next'
import SiziArayalimFormu from '@/components/SiziArayalimFormu'
import Link from 'next/link'
import CityServiceSections, { cityServiceFaqs } from '@/components/CityServiceSections'
import CalendlyButton from '@/components/CalendlyButton'
import ReviewsMarquee from '@/components/ReviewsMarquee'
import RelatedPages from '@/components/RelatedPages'
import { MapPin, Megaphone, ArrowRight, Target, BarChart3, Zap, TrendingUp, DollarSign, Clock, CheckCircle2 } from 'lucide-react'
import HeroGuvenSatiri from '@/components/HeroGuvenSatiri'
import ReklamTelefon from '@/components/telefon/ReklamTelefon'

export const metadata: Metadata = {
  title: 'Kocaeli Google Ads (AdWords) Ajansı | Ramses Dijital',
  description:
    'Kocaeli Google Ads ajansı ve AdWords danışmanlığı. İzmit, Gebze, Darıca ve tüm Kocaeli ilçelerinde hedefli arama reklamları.',
  alternates: { canonical: 'https://ramsesdigital.com/kocaeli-google-ads' },
  openGraph: {
    title: 'Kocaeli Google Ads Yönetimi | Ramses Dijital',
    description: 'Kocaeli işletmeleri için Google Ads kampanyası. Doğru kitleye, doğru zamanda ulaşın.',
    url: 'https://ramsesdigital.com/kocaeli-google-ads',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

const services = [
  { icon: Target, title: 'İlçe Bazlı Arama Reklamları', desc: '"Gebze oto servis", "İzmit oto servis", "Darıca muhasebe" — her ilçe için özel kampanya yapısı.' },
  { icon: Megaphone, title: 'Google Haritalar Reklamları', desc: 'Kocaeli\'de konuma dayalı "yakınımdaki X" aramalarında öne çıkın. En yüksek yerel dönüşüm.' },
  { icon: TrendingUp, title: 'Remarketing', desc: 'Kocaeli\'den sitenizi ziyaret edip ayrılanları geri getirin. Satın alma niyeti en yüksek kitle.' },
  { icon: BarChart3, title: 'Dönüşüm İzleme', desc: 'Telefon araması, form gönderimi, WhatsApp tıklaması — her aksiyonu izliyoruz.' },
  { icon: DollarSign, title: 'Bütçe Optimizasyonu', desc: 'Kocaeli\'de rekabetçi sektörlerde düşük CPA için Quality Score odaklı teklif stratejisi.' },
  { icon: Zap, title: 'A/B Reklam Testleri', desc: 'Hangi başlık Kocaeli müşterisine daha iyi dönüşüm veriyor? Sürekli test ve optimizasyon.' },
]

const faqs = [
  { q: 'Kocaeli sanayi ve B2B firmaları için Google Ads işe yarıyor mu?', a: 'Evet, ancak B2B için strateji farklıdır. "Kocaeli paslanmaz çelik tedarikçi" veya "Gebze endüstriyel boya" gibi uzun kuyruklu B2B aramaları düşük hacimli ama çok yüksek değerli. Bu segmentte düşük trafik yüksek sipariş değeri anlamına gelir. Display + LinkedIn kombinasyonu da önerebiliriz.' },
  { q: 'Raporlama nasıl yapılıyor?', a: 'Aylık Google Ads performans raporu: gösterim, tıklama, CPC, dönüşüm, ROAS ve CPA metrikleri. Canlı Google Ads rapor panosu erişimi veriyoruz. Her kuruşun nereye gittiğini görürsünüz — sürpriz yok.' },
  { q: 'Kocaeli\'de Google Ads yönetimi için sözleşme şartı var mı?', a: 'Taahhüt şartı yok; yine de en az 3 ay çalışmayı öneriyoruz. Google Ads öğrenme dönemi 30 gün, optimizasyon için en az 60-90 gün gerekiyor. İlk ayda çok yüksek CPA normal — algoritma öğreniyor. 3 ay sonunda net ROI tablonuz netleşir ve devam kararını veri bazlı alırsınız.' },
  { q: 'Reklam hesabımız kimin mülkiyetinde olur?', a: 'Sizin. Hesabı kendi adınıza açarız, biz sadece yönetici olarak bağlanırız — Kocaeli\'deki sanayi firmalarının tedarikçi ilişkilerinde sıkça sorulan bir güven meselesi, hesap her zaman sizin kontrolünüzde kalır.' },
  ...cityServiceFaqs('kocaeli', 'ads'),
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Kocaeli Google Ads Yönetimi',
      description: 'Kocaeli ve tüm ilçeleri için Google Ads kampanya kurulumu, yönetimi ve optimizasyonu.',
      provider: { '@type': 'LocalBusiness', name: 'Ramses Dijital', url: 'https://ramsesdigital.com' },
      areaServed: [
        { '@type': 'City', name: 'Kocaeli' }, { '@type': 'City', name: 'İzmit' },
        { '@type': 'City', name: 'Gebze' }, { '@type': 'City', name: 'Darıca' },
      ],
      url: 'https://ramsesdigital.com/kocaeli-google-ads',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
        { '@type': 'ListItem', position: 2, name: 'Kocaeli Google Ads', item: 'https://ramsesdigital.com/kocaeli-google-ads' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export default function KocaeliGoogleAdsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="tema-koyu tema-hero relative pt-24 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.144)_0%,rgba(59,130,246,0.048)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div data-hero-bolunmus className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <MapPin size={13} className="text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Kocaeli — Tüm İlçeler</span>
          </div>
          <h1 className="text-[2rem] sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Kocaeli Google Ads
            <br />
            <span className="gradient-text">İlçe Bazlı Hedefleme</span>
          </h1>
          <p className="line-clamp-3 sm:line-clamp-none text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            İzmit, Gebze, Darıca veya Körfez — Kocaeli&apos;nin hangi ilçesinde müşteri arıyorsanız, tam o noktada reklamınız çıksın.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <CalendlyButton label="Ücretsiz Kampanya Analizi" variant="primary" />
            <Link href="/hizmetler/google-ads" className="text-zinc-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-1.5">
              Detaylı Hizmet Bilgisi <ArrowRight size={14} />
            </Link>
          </div>
          <HeroGuvenSatiri />
          </div>
          <div className="mx-auto w-full max-w-[300px] lg:max-w-none">
            <ReklamTelefon aramalar={['kocaeli oto servis', 'kocaeli klima servisi', 'kocaeli nakliyat']} />
          </div>
        </div>
      </section>

      <section className="pb-10 md:pb-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { value: '12', label: 'Kocaeli ilçesi — tam kapsam' },
            { value: '1-2 Hafta', label: 'Kampanya başlangıcı' },
            { value: 'Dahil', label: 'Dönüşüm takibi kurulumu' },
            { value: 'Aylık', label: 'Şeffaf performans raporu' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center bg-white/[0.03] border border-white/[0.06] rounded-xl p-5">
              <p className="text-3xl font-bold text-white mb-1">{value}</p>
              <p className="text-zinc-500 text-xs leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-14 md:pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Kocaeli İçin Google Ads Hizmetlerimiz</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-xl p-6">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-blue-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-6 relative isolate before:absolute before:inset-x-0 before:-inset-y-16 before:-z-10 before:pointer-events-none before:bg-gradient-to-br before:from-blue-800/30 before:via-[#0c1330]/75 before:to-violet-800/30 before:[mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-blue-500/5 border border-blue-500/15 rounded-2xl p-8">
            <Clock size={24} className="text-blue-400 mb-4" />
            <h2 className="text-xl font-bold text-white mb-3">Kocaeli&apos;de Quality Score Neden Kritik?</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Kocaeli&apos;de rekabetçi sektörlerde (diş kliniği, oto servis, nakliyat) en yüksek teklifi vermek üstte çıkmayı garantilemez.
              <strong className="text-white"> Quality Score</strong> belirleyicidir: reklam metni, açılış sayfası uyumu ve beklenen tıklama oranı yüksekse
              rakibinizden daha az ödeyip daha üstte çıkarsınız. Tüm kampanyalarımızda bu optimizasyon önceliklidir.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-10 md:pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 text-center">İlçelere Göre Google Ads (AdWords) Yaklaşımı</h2>
          <p className="text-zinc-400 text-center max-w-2xl mx-auto mb-8">Kocaeli&apos;de her ilçenin müşterisi ve araması farklı. Kampanyayı yalnızca hizmet verdiğiniz bölgeye göre kuruyoruz.</p>
          <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
            <table className="w-full text-sm text-left min-w-[640px]">
              <thead className="bg-[#0D1225] text-white">
                <tr>
                  <th className="p-4 font-semibold">İlçe</th>
                  <th className="p-4 font-semibold">Öne çıkan işletmeler</th>
                  <th className="p-4 font-semibold">Kampanya yaklaşımı</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['İzmit', 'Klinik, oto servis, eğitim, esnaf', 'Merkez ve mahalle hedefli arama reklamları, mobilde arama düğmesi.', '/izmit-google-ads'],
                  ['Gebze, Darıca, Çayırova', 'Sanayi tedarikçileri, klinik, emlak', 'Ürün adlarıyla B2B kampanyalar; yerel hizmetlerde dar konum hedefi.', '/gebze-google-ads'],
                  ['Dilovası, Şekerpınar', 'Kimya, metal, otomotiv tedarikçileri, lojistik', 'Ürün ve hizmet adlarıyla, satın almacılara yönelik arama kampanyaları.', '/dilovasi-dijital-pazarlama'],
                  ['Körfez, Derince', 'Lojistik, liman hizmetleri, teknik servis', 'Hizmet bazlı kampanyalar; iş ilanı aramaları negatif kelimeyle ayıklanır.', ''],
                  ['Kartepe, Başiskele', 'Otel, bungalov, restoran, etkinlik', 'Sezona göre bütçe; İstanbul ve çevre illerden gelen aramalara konum hedefi.', ''],
                  ['Gölcük, Karamürsel, Kandıra', 'Sahil işletmeleri, yerel hizmetler', 'Düşük bütçeli, dar bölgeli kampanyalar ve Google İşletme Profili desteği.', ''],
                ].map(([ilce, isletme, yaklasim, href]) => (
                  <tr key={ilce} className="border-t border-white/[0.06]">
                    <td className="p-4 text-white font-medium align-top">{href ? <Link href={href} className="hover:text-blue-300">{ilce}</Link> : ilce}</td>
                    <td className="p-4 text-zinc-400 align-top">{isletme}</td>
                    <td className="p-4 text-zinc-400 align-top leading-relaxed">{yaklasim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-zinc-500 text-xs text-center mt-4">Avukatlık gibi reklam kısıtı olan mesleklerde Google Ads yerine SEO öneriyoruz.</p>
        </div>
      </section>

      <CityServiceSections city="kocaeli" hizmet="ads" />

      <section className="py-12 md:py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Sık Sorulan Sorular</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-[#0D1225] border border-white/[0.06] rounded-xl p-6">
                <h3 className="text-white font-semibold mb-2 text-sm md:text-base">{q}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiziArayalimFormu />
      <ReviewsMarquee />

      <RelatedPages
        pages={[
          { label: 'Kocaeli Dijital Pazarlama', href: '/kocaeli-dijital-pazarlama' },
          { label: 'Kocaeli SEO', href: '/kocaeli-seo' },
          { label: 'Kocaeli Web Tasarım', href: '/kocaeli-web-tasarim' },
          { label: 'Kocaeli Yazılım Ajansı', href: '/kocaeli-yazilim-ajansi' },
          { label: 'İzmit Google Ads', href: '/izmit-google-ads' },
        ]}
      />

      <section className="py-12 md:py-16 px-6 relative isolate before:absolute before:inset-x-0 before:-inset-y-16 before:-z-10 before:pointer-events-none before:bg-gradient-to-br before:from-blue-800/30 before:via-[#0c1330]/75 before:to-violet-800/30 before:[mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Kocaeli&apos;de Reklamlarınız Bugün Başlasın</h2>
          <p className="text-zinc-400 text-lg mb-8">Mevcut kampanyanızı ücretsiz analiz edelim ya da sıfırdan kuralım.</p>
          <CalendlyButton label="Ücretsiz Kampanya Analizi" variant="primary" />
          <p className="text-zinc-600 text-xs mt-4">Kredi kartı gerekmez · Taahhüt yok</p>
        </div>
      </section>
    </>
  )
}
