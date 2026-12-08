import type { Metadata } from 'next'
import Link from 'next/link'
import KisaOzet from '@/components/KisaOzet'
import CalendlyButton from '@/components/CalendlyButton'
import EticaretTelefon from '@/components/telefon/EticaretTelefon'
import EticaretPaketleri from '@/components/eticaret/EticaretPaketleri'
import EticaretAnalizFormu from '@/components/eticaret/EticaretAnalizFormu'
import { Target, Store, Clapperboard, Megaphone, Layers, Globe2, Search, BarChart3, ShoppingBag, ArrowRight, Zap } from 'lucide-react'

// E-ticaret (8 Aralık 2026, kullanıcı kararı: "tek marka Ramses, her şey tek sitede"): eski ortak sitedeki hizmet, paket
// ve analiz formu burada. Fiyat yazılmaz (site kuralı); paket kartı ve form WhatsApp'a hazır mesaj açar.
const URL = 'https://ramsesdigital.com/hizmetler/e-ticaret'

export const metadata: Metadata = {
  title: 'E-ticaret Ajansı: Shopify Mağaza ve Reklam Yönetimi | Ramses Dijital',
  description: 'Shopify mağaza kurulumu, ürün videosu, Instagram ve Google reklamları, yurt dışına satış. Ürününüzü satan bir sisteme dönüştüren tek e-ticaret ekibi. Ücretsiz analiz.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'E-ticaret: Mağazadan Reklama Tek Ekip | Ramses Dijital',
    description: 'Shopify mağaza, ürün videosu, Instagram ve Google reklamları, yurt dışına satış. Ücretsiz e-ticaret analizi.',
    url: URL,
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

const hizmetler = [
  { icon: Target, title: 'Strateji ve konumlandırma', desc: 'Pazar, rakip ve fiyat analiziyle ürününüzün kime, nasıl ve hangi teklifle satılacağı netleşir.' },
  { icon: Store, title: 'Shopify mağaza ve dönüşüm', desc: 'Telefonda hızlı, güven veren, sepete eklemeyi kolaylaştıran mağaza; ürün ve ödeme sayfaları satışa göre düzenlenir.' },
  { icon: Clapperboard, title: 'Ürün videosu ve kreatif', desc: 'Reklamda ve Reels’te kullanılacak ürün videoları, görseller ve reklam metinleri çekim ve kurgu ekibimizle hazırlanır.' },
  { icon: Megaphone, title: 'Instagram ve Facebook reklamları', desc: 'Kampanya kurulumu, kreatif testleri, yeniden hedefleme ve haftalık bütçe iyileştirmesi.' },
  { icon: Layers, title: 'Teklif ve satış akışı', desc: 'Paket, set ve kampanya kurgusu; ziyaretçiyi ilk tıklamadan siparişe götüren satış akışı.' },
  { icon: Globe2, title: 'Yurt dışına satış', desc: 'Çok dilli, çok para birimli mağaza, uluslararası ödeme ve kargo, hedef ülkeye göre reklam.' },
  { icon: Search, title: 'Google Ads ve SEO', desc: 'Ürününüzü Google’da arayan kişiye Alışveriş ve arama reklamlarıyla, kategori sayfalarınızla ulaşırız.' },
  { icon: BarChart3, title: 'Satış ölçümü', desc: 'GA4, Meta Pixel ve dönüşüm takibi: hangi reklamın, hangi ürünün satış getirdiğini açıkça görürsünüz.' },
]

const adimlar = [
  { no: '01', title: 'Netleştir', desc: 'Önce doğru sorunu buluruz: ürün, teklif, fiyat, kanal ve rakipler incelenir.' },
  { no: '02', title: 'Kur', desc: 'Mağaza, ölçüm, kreatif ve reklam altyapısı satışa göre kurulur.' },
  { no: '03', title: 'Büyüt', desc: 'Veriye göre test eder, işe yarayana bütçe kaydırır, satışı ölçerek büyütürüz.' },
]

const platformlar = ['Shopify', 'Instagram', 'Trendyol', 'Etsy', 'Shopier', 'WooCommerce']
const markalar = ['QUARVO', 'TARRONS', 'WEECARRIER', 'PURESONRISA', 'QUZGUN', 'VIVAMU']

const faqs = [
  { q: 'Hangi paketle başlamalıyım?', a: 'Henüz satış yapmıyorsanız ya da yönünüzden emin değilseniz START ile yol haritası çıkarın. Mağazanız yoksa BUILD, satan bir ürününüz varsa ve reklamla büyütmek istiyorsanız SCALE, yurt dışına satmak istiyorsanız GLOBAL uygundur. Ücretsiz analizden sonra size uygun paketi öneriyoruz.' },
  { q: 'Neden Shopify?', a: 'Shopify; ödeme, kargo, stok ve reklam ölçümünü tek yerde toplar, telefonda hızlı çalışır ve büyüdükçe kolayca genişler. Mevcut WooCommerce, Trendyol ya da Shopier satışlarınızı da hesaba katarak plan yapıyoruz.' },
  { q: 'Reklam bütçesi pakete dahil mi?', a: 'Hayır. Reklam bütçesi doğrudan Meta ya da Google’a, sizin kartınızdan ödenir; paket ücreti yalnızca hizmet bedelidir. Reklam hesapları sizin adınıza kalır.' },
  { q: 'Pro ile Grow arasındaki fark nedir?', a: 'Kapsam aynıdır. Pro’da sabit aylık ücret ödersiniz, satış başına ücret yoktur. Grow’da aylık ücret daha düşüktür, buna gerçekleşen satış başına küçük bir pay eklenir; satış arttıkça biz de kazanırız.' },
  { q: 'Ürün videolarını siz mi çekiyorsunuz?', a: 'Evet. Reklamda kullanılacak ürün videoları, Reels ve görseller çekim ve kurgu ekibimizle hazırlanır. Ürünü bize gönderebilir ya da çekimi işletmenizde planlayabiliriz.' },
  { q: 'Satış garantisi veriyor musunuz?', a: 'Satış rakamı garantisi vermiyoruz; sonuç ürüne, fiyata ve pazara bağlıdır. Bunun yerine her adımı ölçüyor, haftalık iyileştiriyor ve rakamları açıkça paylaşıyoruz. Sadece reklam desteği isteyenler için ilk 7 gün sabit hizmet bedeli olmayan bir test seçeneğimiz var.' },
]

export default function EticaretPage() {
  return (
    <>
      <section className="tema-koyu tema-hero relative pt-24 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.18)_0%,rgba(16,185,129,0.05)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div data-hero-bolunmus className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 rounded-full px-4 py-1.5 mb-6">
              <ShoppingBag size={14} className="text-emerald-400" />
              <span className="text-emerald-400 text-xs font-medium tracking-wider uppercase">E-ticaret · Shopify · Reklam</span>
            </div>
            <h1 className="text-[2.1rem] sm:text-5xl md:text-6xl font-bold text-white mb-5 md:mb-6 leading-[1.1]">
              Ürününüzü
              <br />
              <span className="gradient-text">satan bir sisteme</span> dönüştürüyoruz
            </h1>
            <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 md:mb-10">
              Strateji, Shopify mağaza, ürün videosu, Instagram ve Google reklamları, yurt dışına satış. E-ticaretin tüm işi tek ekipte; muhatabınız tek.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#analiz" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDE047] hover:bg-[#facc15] px-8 py-4 text-base font-extrabold text-[#0F1B2D]">Ücretsiz analiz alın</a>
              <a href="#paketler" className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-emerald-400">Paketleri inceleyin <ArrowRight size={16} /></a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[280px] sm:max-w-[300px] lg:max-w-none">
            <EticaretTelefon />
          </div>
        </div>
      </section>

      <KisaOzet>
        E-ticareti parça parça değil, bir bütün olarak ele alıyoruz: önce ürün, teklif ve pazar netleşir; sonra Shopify mağaza, ölçüm ve reklam kreatifleri kurulur; ardından Instagram ve Google reklamları veriyle büyütülür. Paketler START, BUILD, SCALE ve GLOBAL; reklam bütçesi pakete dahil değildir, doğrudan reklam platformuna ödenir.
      </KisaOzet>

      <section id="ne-yapiyoruz" className="py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3">Ne yapıyoruz?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Mağazadan reklama, e-ticaretin tüm işi</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Ayrı ayrı firmayla uğraşmazsınız. Strateji, mağaza, video, reklam ve ölçüm aynı ekipte, aynı hedefe çalışır.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {hizmetler.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
                <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4"><Icon size={20} className="text-emerald-400" /></div>
                <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#080D18]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3">Süreç</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Dağınıklıktan sisteme: 3 adım</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 md:gap-5">
            {adimlar.map((a) => (
              <div key={a.no} className="kart-kompakt belir bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <div className="surec-no text-3xl font-bold gradient-text mb-2">{a.no}</div>
                <h3 className="text-white font-semibold text-xl mb-1">{a.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="paketler" className="scroll-mt-24 py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3">Hizmet paketleri</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nerede olduğunuza göre paket</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Başlamadan önce yol haritası, sıfırdan mağaza, satan ürünü büyütmek ya da yurt dışına açılmak. Fiyat için paketin altındaki düğmeye dokunun.</p>
          </div>
          <EticaretPaketleri />
        </div>
      </section>

      <section className="pb-16 md:pb-20 px-6">
        <div className="max-w-5xl mx-auto eticaret-parla rounded-3xl bg-gradient-to-br from-[#065f46] via-[#059669] to-[#1d4ed8] ring-2 ring-[#34d399] p-6 md:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE047] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F1B2D] mb-4"><Zap size={14} /> Sadece reklam</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#ffffff] mb-3">Mağazanız hazır, sadece reklam desteği mi istiyorsunuz?</h2>
          <p className="text-[#ecfdf5] text-base md:text-lg max-w-3xl mb-6">
            Aylık reklam yönetimiyle Instagram ve Facebook kampanyalarınızı kurar, test eder ve yönetiriz. Emin olmak istiyorsanız <b>7 günlük test</b> ile başlayın: ilk 7 gün sabit hizmet bedeli yok, yalnızca gelen nitelikli talep başına önceden konuştuğumuz bir performans bedeli var. Reklam bütçesi size aittir.
          </p>
          <a href="#analiz" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDE047] hover:bg-[#facc15] px-8 py-4 text-base font-extrabold text-[#0F1B2D]">7 günlük testi başlatın <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#080D18]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Çalıştığımız platformlar</h2>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10 md:mb-12">
            {platformlar.map((p) => <span key={p} className="rounded-full border border-white/[0.1] bg-[#0D1225] px-4 sm:px-5 py-2 sm:py-2.5 text-sm font-semibold text-zinc-200">{p}</span>)}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">E-ticaret ekibimizin çalıştığı markalar</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {markalar.map((m) => <span key={m} className="flex min-w-0 items-center justify-center rounded-2xl border border-white/[0.06] bg-[#0D1225] px-2 py-4 sm:px-4 sm:py-5 text-[13px] sm:text-lg font-extrabold tracking-[0.08em] sm:tracking-[0.18em] text-zinc-300">{m}</span>)}
          </div>
        </div>
      </section>

      <section id="analiz" className="scroll-mt-24 py-16 md:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3">Ücretsiz analiz</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Satış sisteminizi birlikte inceleyelim</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Birkaç bilgi bırakın; mağazanızı, reklamlarınızı ve teklifinizi inceleyip size uygun yolu ve paketi WhatsApp’tan iletelim.</p>
          </div>
          <EticaretAnalizFormu />
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-[#080D18]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3">SSS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sık Sorulan Sorular</h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {faqs.map((item) => (
              <details key={item.q} className="group bg-[#0D1225] border border-white/[0.06] rounded-2xl p-4 sm:p-6 hover:border-white/[0.12] transition-colors">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <h3 className="text-white font-semibold text-base">{item.q}</h3>
                  <span className="text-emerald-400 text-2xl leading-none group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <p className="text-zinc-400 text-sm leading-relaxed mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-3xl p-6 sm:p-10 md:p-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ürününüzü birlikte büyütelim</h2>
          <p className="text-zinc-400 text-lg mb-8">Mağazanızı ve reklamlarınızı ücretsiz inceleyelim, size uygun paketi önerelim.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CalendlyButton label="Ücretsiz E-ticaret Görüşmesi" variant="primary" />
            <Link href="/hizmetler/meta-reklam" className="text-zinc-400 hover:text-white text-sm font-medium inline-flex items-center gap-1.5">Instagram ve Facebook reklamları <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Service', name: 'E-ticaret: Shopify Mağaza ve Reklam Yönetimi', serviceType: 'E-commerce Marketing', description: 'Shopify mağaza kurulumu, dönüşüm optimizasyonu, ürün videosu, Instagram/Facebook ve Google reklamları, yurt dışına satış.', provider: { '@type': 'Organization', name: 'Ramses Dijital', url: 'https://ramsesdigital.com' }, areaServed: { '@type': 'Country', name: 'Türkiye' }, url: URL },
          { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: 'https://ramsesdigital.com' },
            { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: 'https://ramsesdigital.com/hizmetler' },
            { '@type': 'ListItem', position: 3, name: 'E-ticaret', item: URL },
          ] },
        ],
      })}} />
    </>
  )
}
