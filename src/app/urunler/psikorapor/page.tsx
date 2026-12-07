import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, Download, ExternalLink, FileText, MessageCircle, BookOpen, Sparkles, Table2, ShieldCheck } from 'lucide-react'
import BilgiVideosu from '@/components/BilgiVideosu'
import HikayeVideoBolumu from '@/components/HikayeVideoBolumu'
import KisaOzet from '@/components/KisaOzet'
import KayanSerit from '@/components/KayanSerit'
import TelefonBolumu from '@/components/telefon/TelefonBolumu'
import PsikoRaporTelefon from '@/components/telefon/PsikoRaporTelefon'

const URL = 'https://ramsesdigital.com/urunler/psikorapor'
const DEMO = 'https://psikorapor.vercel.app/giris'
const WA = 'https://wa.me/905355601936?text=' + encodeURIComponent('Merhaba, “PsikoRapor” hakkında bilgi almak istiyorum.')

export const metadata: Metadata = {
  title: 'PsikoRapor: Psikologlar İçin Test Puanlama ve Rapor | Ramses',
  description:
    'PsikoRapor, MMPI başta olmak üzere 15 ölçeği otomatik puanlar; danışan testi doldurur, puanlanmış rapor psikoloğun e-postasına gelir. Ücretsiz demo.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'PsikoRapor — Psikologlar için test puanlama ve raporlama',
    description: 'Danışan testi doldurur, puanlanmış rapor e-postanıza gelir. MMPI başta olmak üzere 15 ölçek.',
    url: URL,
    images: ['https://ramsesdigital.com/video/bilgi/psikorapor-kapak.jpg'],
  },
}

const adimlar = [
  { n: '1', t: 'Danışan sitenizden girer', d: 'Sitenizdeki “Online Testler” sekmesinden ya da gönderdiğiniz bağlantıdan ulaşır. Uygulama indirmez.' },
  { n: '2', t: 'Kodla girip testi doldurur', d: 'Erişim kodunu siz verirsiniz; yalnızca yönlendirdiğiniz kişi girebilir. Soruları telefondan, kendi temposunda yanıtlar.' },
  { n: '3', t: 'Rapor e-postanıza gelir', d: 'Gönderildiği anda puanlar, profil grafiği, ölçek yorumları ve kısa bir ön değerlendirme e-postanızdadır.' },
]

const kesitler = [
  { src: 'rapor-mmpi-kod.webp', w: 1280, h: 776, t: 'Kod tipi ve öne çıkan ölçekler' },
  { src: 'rapor-mmpi-grafik.webp', w: 1280, h: 762, t: 'MMPI profil grafiği' },
  { src: 'rapor-mmpi-olcekler.webp', w: 1280, h: 1420, t: 'Klinik ölçekler: T ve ham puanlar' },
  { src: 'rapor-risk.webp', w: 1280, h: 608, t: 'Riskli madde uyarısı' },
  { src: 'rapor-ysq-harita.webp', w: 1280, h: 1190, t: 'Young şema haritası' },
  { src: 'rapor-ysq-profil.webp', w: 1280, h: 830, t: 'Şema profili' },
  { src: 'rapor-mmpi-ozet.webp', w: 1280, h: 372, t: 'Kısa ön değerlendirme' },
]

const olcekler = [
  'MMPI',
  'Young Şema Ölçeği (YSQ)',
  'Beck Depresyon Ölçeği',
  'Beck Anksiyete Envanteri',
  'PTSD / Travma (PCL-5)',
  'Dikkat Eksikliği (ASRS)',
  'OKB (OCI-R)',
  'Tükenmişlik (Maslach)',
  'Bağlanma Stili',
  'Narsisizm (NPI-16)',
  'Benlik Saygısı (Rosenberg)',
  'Algılanan Stres (PSS-10)',
  'Uykusuzluk Şiddet İndeksi (ISI)',
  'Bağımlılık Taraması (CAGE-AID)',
  'Çocuk Anksiyete Taraması (SCARED)',
]

const seffaflik = [
  { icon: Table2, k: 'Norm tabloları', t: 'MMPI T puanları norm tablolarından hesaplanır.', d: 'Dahlstrom ve Welsh, An MMPI Handbook (1960). Özgün MMPI normlarıdır; Türk uyarlaması normları değildir.' },
  { icon: BookOpen, k: 'Kaynak kitaplar', t: 'Ölçek ve kod tipi yorumları klinik kaynaklara dayanır.', d: 'Duckworth ve Anderson (1986); Graham (1987). Diğer ölçekler kendi standart puanlama anahtarlarıyla değerlendirilir.' },
  { icon: Sparkles, k: 'Yapay zekâ', t: 'Yalnızca hazır sonuçları özetler.', d: 'Puan hesaplamaz, tanı koymaz. Nihai klinik değerlendirme her zaman uzmana aittir.' },
]

const dahil = [
  ['Sitenize hazır kurulum', '“Online Testler” sekmesi sizin adınıza eklenir.'],
  ['Teknik bilgi gerekmez', 'Kurulum ve destek Ramses Dijital’den.'],
  ['Sonuçları yalnızca siz görürsünüz', 'Danışana puan veya yorum gösterilmez.'],
  ['Yanıtlar sistemde saklanmaz', 'Rapor doğrudan e-postanıza gider; ayrı bir veritabanı tutulmaz.'],
  ['Açık rıza onayı', 'Danışan teste başlamadan önce onay kutusunu işaretler.'],
  ['Riskli madde uyarısı', 'Kritik maddeler işaretlenirse e-posta başlığında belirtilir.'],
  ['Size özel erişim kodu', 'Yalnızca yönlendirdiğiniz danışan giriş yapabilir.'],
  ['Siteniz yoksa', 'Size özel bir test sayfası hazırlanır.'],
]

const sss = [
  { q: 'PsikoRapor tam olarak ne yapar?', a: 'Danışanın doldurduğu testi her ölçeğin standart anahtarıyla puanlar, MMPI’da norm tablosundan T puanlarını hesaplar ve puanlar, profil grafiği, ölçek yorumları ile kısa bir ön değerlendirmeden oluşan raporu psikoloğun e-postasına gönderir.' },
  { q: 'Yapay zekâ ne yapıyor, ne yapmıyor?', a: 'Puanları yapay zekâ hesaplamaz. MMPI ölçek ve kod tipi yorumları klinik kaynak kitaplardan gelir; diğer ölçeklerde düzey ölçeğin kendi kesme puanlarına göre belirlenir. Yapay zekâ bu hazır sonuçları birkaç cümlede özetler, tanı koymaz.' },
  { q: 'MMPI T puanları hangi normlara göre?', a: 'Dahlstrom ve Welsh’in An MMPI Handbook (1960) kitabındaki özgün MMPI norm tablolarına göre, K düzeltmesiyle. Bunlar Türk uyarlamasının normları değildir; rapor bu bilgiyle değerlendirilmelidir.' },
  { q: 'Danışanın yanıtları nerede saklanıyor?', a: 'Sistem yanıtları bir veritabanında tutmaz. Test gönderildiğinde rapor oluşturulur ve doğrudan sizin e-posta adresinize iletilir.' },
  { q: 'Kendi web sitem yoksa kullanabilir miyim?', a: 'Evet. Size özel bir test sayfası hazırlanır; bağlantısını danışanlarınıza siz gönderirsiniz.' },
  { q: 'Ücretlendirme nasıl?', a: 'Kurulum ve aylık kullanım ücretinden oluşur. Ofisinizin ihtiyacına göre bilgi vermek için WhatsApp’tan yazabilirsiniz.' },
]

function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'PsikoRapor',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web',
        url: URL,
        description: 'Psikologlar için test puanlama ve raporlama: MMPI başta olmak üzere 15 ölçek, puanlanmış rapor e-postayla.',
        publisher: { '@id': 'https://ramsesdigital.com/#organization' },
        image: 'https://ramsesdigital.com/video/bilgi/psikorapor-kapak.jpg',
      },
      {
        '@type': 'FAQPage',
        mainEntity: sss.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
          { '@type': 'ListItem', position: 2, name: 'Ürünlerimiz', item: 'https://ramsesdigital.com/urunler' },
          { '@type': 'ListItem', position: 3, name: 'PsikoRapor', item: URL },
        ],
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function PsikoRaporSayfasi() {
  return (
    <>
      <JsonLd />

      {/* Üst alan */}
      <section className="tema-koyu tema-hero relative pt-28 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(59,130,246,0.06)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div data-hero-bolunmus className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <nav className="hidden sm:flex items-center justify-center lg:justify-start gap-2 text-xs text-zinc-400 mb-5">
              <Link href="/" className="hover:text-zinc-200">Ana Sayfa</Link>
              <span>/</span>
              <Link href="/urunler" className="hover:text-zinc-200">Ürünlerimiz</Link>
              <span>/</span>
              <span className="text-zinc-300">PsikoRapor</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <FileText size={14} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Psikologlar için · Ramses Dijital ürünü</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
              PsikoRapor
              <br />
              <span className="gradient-text">Test puanlama ve raporlama</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
              Danışan testi doldurur, puanlanmış rapor e-postanıza gelir. MMPI başta olmak üzere 15 ölçek otomatik puanlanır; siz ilk seansa hazırlıklı girersiniz.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href={DEMO} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 transition-colors">
                Ücretsiz demoyu deneyin <ExternalLink size={16} />
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold px-6 py-3.5 transition-colors">
                <MessageCircle size={16} /> WhatsApp’tan bilgi alın
              </a>
            </div>
            <p className="text-zinc-500 text-sm mt-4">Demo bir dakika sürer: testi örnek yanıtlarla doldurursunuz, gerçek rapor e-postanıza gelir.</p>
          </div>
          <div className="order-first lg:order-none mx-auto w-full max-w-[300px] lg:max-w-none">
            <BilgiVideosu ad="psikorapor" baslik="PsikoRapor tanıtım videosu" />
            <p className="text-center text-zinc-500 text-xs mt-3">Tanıtım videosu · 65 sn</p>
          </div>
        </div>
      </section>

      <KisaOzet>
        PsikoRapor, psikologların danışana uyguladığı testleri otomatik puanlayan ve raporu e-postayla ileten bir web uygulamasıdır. Puanlama standart anahtarlar ve norm tablolarıyla yapılır; yapay zekâ yalnızca sonuçları özetler, tanı koymaz.
      </KisaOzet>

      <HikayeVideoBolumu ad="psikorapor-hikaye" videoAdi="PsikoRapor hikâye videosu" ust="Kısa hikâye" baslik="Saat 23.40’ta elle puanlamaya son" metin="Yüzlerce maddelik bir testte tek puanlama hatası bütün profili kaydırabilir. PsikoRapor’da danışan testi telefondan doldurur; puanlama, norm tablosu ve profil grafiği otomatik hazırlanır. Yapay zekâ tanı koymaz; son söz uzmanındır." />

      {/* Nasıl çalışır */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3 text-center">3 adımda</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Nasıl çalışır?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {adimlar.map((a) => (
              <div key={a.n} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 font-bold flex items-center justify-center mb-4">{a.n}</span>
                <h3 className="text-white font-semibold text-lg mb-2">{a.t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TelefonBolumu
        ust="Rapor e-postanıza gelir"
        baslik="Puanlama ve norm tablosu sizin yerinize"
        metin="Test gönderildiği anda rapor hazırdır. Elle puanlama, tabloya bakma ve rapor yazma için harcanan zaman danışanınıza kalır."
        maddeler={['Ölçek puanları ve profil grafiği', 'Ölçek ve kod tipi yorumları (kaynaklı)', 'Riskli madde işaretlenirse e-posta başlığında uyarı', 'Kısa ön değerlendirme; nihai klinik değerlendirme uzmana aittir']}
        ters
      >
        <PsikoRaporTelefon />
      </TelefonBolumu>

      {/* Raporda neler var */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 mb-8 text-center">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Raporda neler var?</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Psikoloğa gelen rapordan kesitler</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">Örnek yanıtlarla oluşturulmuş demo rapordan alınmıştır. Şeridi parmağınızla kaydırabilirsiniz.</p>
        </div>
        <KayanSerit sure={70} ariaLabel="PsikoRapor rapor kesitleri">
          {kesitler.map((k) => (
            <figure key={k.src} className="shrink-0 w-[280px] sm:w-[380px] mx-2.5">
              <div className="tema-koyu rounded-2xl bg-white p-2 ring-1 ring-white/10 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)]">
                <div className="relative h-[220px] sm:h-[280px] overflow-hidden rounded-xl bg-white">
                  <Image src={`/urunler/psikorapor/${k.src}`} alt={`PsikoRapor örnek rapor: ${k.t}`} width={k.w} height={k.h} sizes="(max-width: 640px) 280px, 380px" className="w-full h-auto" draggable={false} />
                </div>
              </div>
              <figcaption className="text-zinc-400 text-sm mt-3 text-center">{k.t}</figcaption>
            </figure>
          ))}
        </KayanSerit>
      </section>

      {/* Ölçekler */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">15 ölçek, otomatik puanlama</h2>
          <p className="text-zinc-400 mb-8">Her ölçek kendi standart puanlama anahtarıyla değerlendirilir.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {olcekler.map((o, i) => (
              <span key={o} className={`text-sm rounded-full px-3.5 py-1.5 border ${i === 0 ? 'bg-blue-600 border-blue-600 text-white font-semibold' : 'bg-white/[0.04] border-white/[0.08] text-zinc-300'}`}>{o}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Şeffaflık */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3 text-center">Kaynağı belli, şeffaf değerlendirme</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Her yorumun arkasında bir kaynak var</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {seffaflik.map(({ icon: Icon, k, t, d }) => (
              <div key={k} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4"><Icon size={18} /></span>
                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">{k}</p>
                <h3 className="text-white font-semibold mb-2">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pakete dahil */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Pakete dahil</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {dahil.slice(0, 6).map(([t, d]) => (
              <div key={t} className="kart-kompakt flex gap-3 bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5">
                <CheckCircle2 size={20} className="text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-semibold">{t}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <details className="mt-3 md:mt-4 group">
            <summary className="cursor-pointer text-blue-400 text-sm font-medium text-center list-none">Tümünü göster</summary>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-3">
              {dahil.slice(6).map(([t, d]) => (
                <div key={t} className="kart-kompakt flex gap-3 bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5">
                  <CheckCircle2 size={20} className="text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-white font-semibold">{t}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* SSS */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center">Sık sorulan sorular</h2>
          <div className="space-y-3">
            {sss.map((s) => (
              <details key={s.q} className="bg-[#0D1225] border border-white/[0.06] rounded-xl px-5 py-4">
                <summary className="cursor-pointer text-white font-medium">{s.q}</summary>
                <p className="text-zinc-400 text-sm leading-relaxed mt-3">{s.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Çağrı */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="tema-koyu max-w-5xl mx-auto rounded-3xl p-8 md:p-12 bg-[linear-gradient(150deg,#13284F_0%,#0F2143_60%,#1B2A6B_100%)] border border-white/10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-blue-300 text-sm font-medium tracking-wider uppercase mb-2 flex items-center gap-2"><ShieldCheck size={16} /> Ücretsiz demo</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Kendi e-postanızda deneyin</h2>
            <p className="text-zinc-300 leading-relaxed">Ofisinize özel kurulum ve sorularınız için bize yazın. Ortalama 2 saat içinde dönüş yapıyoruz.</p>
          </div>
          <div className="flex flex-col gap-3 min-w-[240px]">
            <a href={DEMO} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0F1B2D] font-semibold px-6 py-3.5 hover:bg-blue-50 transition-colors">
              Demoyu deneyin <ArrowRight size={16} />
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 text-white font-semibold px-6 py-3.5 hover:bg-white/10 transition-colors">
              <MessageCircle size={16} /> WhatsApp’tan yazın
            </a>
            <a href="/urunler/psikorapor/psikorapor-tanitim.pdf" download className="inline-flex items-center justify-center gap-2 text-blue-200 text-sm hover:text-white transition-colors">
              <Download size={15} /> Tanıtım dosyasını indirin (PDF)
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
