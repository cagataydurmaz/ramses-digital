import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BrainCircuit, Clock, ScrollText, Workflow, Bot, BarChart3, Users, Mail, Globe, GraduationCap, HardHat, FileText, Gavel, MessageCircle } from 'lucide-react'
import KisaOzet from '@/components/KisaOzet'
import CalendlyButton from '@/components/CalendlyButton'
import KurucuKutusu from '@/components/KurucuKutusu'
import RelatedPages from '@/components/RelatedPages'
import OtomasyonTelefon from '@/components/telefon/OtomasyonTelefon'
import { waLink, waMesaj } from '@/lib/whatsapp'

// Dijital dönüşüm ve yapay zekâ danışmanlığı (9 Aralık 2026, kullanıcı onayı): otomasyon, yapay zekâ asistanı,
// raporlama ve atölyeyi tek sayfada toplar; ücretsiz test, hesaplayıcı ve kural şablonuna yönlendirir.
// Fiyat yok; rakamlı sonuç / garanti vaadi yok; ofis yalnız İzmit (Kocaeli'de yerinde, diğer illerde online).
const URL = 'https://ramsesdigital.com/hizmetler/dijital-donusum'
const BASLIK = 'Dijital Dönüşüm ve Yapay Zekâ Danışmanlığı | Ramses Dijital'
const ACIKLAMA = 'İşletmenizde elle yapılan işleri otomasyona, sık soruları yapay zekâ asistanına, dağınık verileri tek panoya taşıyoruz. Önce ücretsiz test ve zaman kaybı hesabı.'

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: URL },
  openGraph: { title: BASLIK, description: ACIKLAMA, url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

const baslangic = [
  { icon: BrainCircuit, t: 'Yapay Zekâ Hazırlık Testi', d: '10 soruda veri, süreç, müşteri iletişimi, ekip ve yönetim puanınızı görün.', href: '/araclar/yapay-zeka-hazirlik-testi', cta: 'Teste başla' },
  { icon: Clock, t: 'Zaman Kaybı Hesaplayıcı', d: 'Elle tekrarlanan işlerin size ayda kaç saate ve ne kadara mal olduğunu hesaplayın.', href: '/araclar/zaman-kaybi-hesaplayici', cta: 'Hesapla' },
  { icon: ScrollText, t: 'Kullanım Kuralları Şablonu', d: 'Ekibiniz için yapay zekâ kullanım kuralları taslağını birkaç tıkla oluşturun.', href: '/araclar/yapay-zeka-kullanim-kurallari', cta: 'Şablonu oluştur' },
]

const alanlar = [
  { icon: Workflow, t: 'Süreç otomasyonu', d: 'Programlar arası veri aktarımı, hatırlatmalar, onay akışları ve şablondan teklif hazırlama. Tekrarlanan işi bilgisayara devrediyoruz.', href: '/hizmetler/n8n-otomasyon' },
  { icon: Bot, t: 'Yapay zekâ asistanı', d: 'Sitede ve WhatsApp’ta sık sorulara cevap veren, talebi toplayıp ekibe ileten asistanlar.', href: '/hizmetler/n8n-otomasyon' },
  { icon: BarChart3, t: 'Veri ve raporlama', d: 'Satış, reklam ve operasyon verilerini tek panoda topluyoruz; haftalık rapor elle hazırlanmaz.', href: '/hizmetler/veri-analizi' },
  { icon: Users, t: 'Müşteri takibi', d: 'Gelen talepleri tek listede toplayan, takip hatırlatması yapan müşteri takip (CRM) düzeni.', href: '/hizmetler/n8n-otomasyon' },
  { icon: Mail, t: 'E-posta otomasyonu', d: 'Hoş geldin, hatırlatma ve tekrar satın alma e-postalarının kendiliğinden gitmesi.', href: '/hizmetler/eposta-otomasyon' },
  { icon: Globe, t: 'Web ve e-ticaret altyapısı', d: 'Talebi doğru yere ileten site, ödeme ve stokla konuşan e-ticaret mağazası.', href: '/hizmetler/web-tasarim' },
]

const adimlar = [
  { n: '01', t: 'Ücretsiz ön görüşme', d: 'Test ve hesaplayıcı sonuçlarınızla işletmenizin bugünkü düzenini konuşuyoruz.' },
  { n: '02', t: 'Süreç haritası', d: 'Hangi işin kimde, ne kadar sürede yapıldığını çıkarıyor; otomasyona uygun olanları ayırıyoruz.' },
  { n: '03', t: 'Önce tek küçük iş', d: 'En çok vakit alan tek işle başlıyoruz. Ekip yeni düzeni denerken iş aksamıyor.' },
  { n: '04', t: 'Ölç ve genişlet', d: 'Harcanan süreyi önce ve sonra karşılaştırıyor, işe yarayanı diğer süreçlere taşıyoruz.' },
]

const urunler = [
  { icon: HardHat, t: 'Ramak', d: 'Fabrikalarda ramak kala olaylarını WhatsApp’tan toplayıp İSG uzmanına ileten bildirim sistemi.', href: '/urunler/ramak' },
  { icon: FileText, t: 'PsikoRapor', d: 'Psikologların uyguladığı testleri otomatik puanlayan, rapor taslağı hazırlayan araç.', href: '/urunler/psikorapor' },
  { icon: Gavel, t: 'ÖnGörüşme', d: 'Müvekkilin sesli anlatımını avukat için düzenli bir ön görüşme dosyasına çeviren asistan.', href: '/urunler/ongorusme' },
]

const sss = [
  { q: 'Dijital dönüşüm küçük bir işletme için ne demek?', a: 'Büyük bir yazılım projesi demek değildir. Çoğu işletme için dijital dönüşüm; bilgilerin tek yerde toplanması, elle tekrarlanan işlerin otomatik yapılması ve müşteri sorularının kaçmadan cevaplanması demektir. İşe genellikle tek bir süreçle başlanır.' },
  { q: 'Nereden başlamalıyız?', a: 'Önce ücretsiz yapay zekâ hazırlık testini çözüp zaman kaybı hesaplayıcıyı doldurmanızı öneririz. İkisinin sonucu hangi işin önce ele alınması gerektiğini gösterir; ön görüşmede bu sonuçlar üzerinden konuşuruz.' },
  { q: 'Mevcut programlarımızı değiştirmemiz gerekir mi?', a: 'Çoğu zaman hayır. Kullandığınız programları (muhasebe, e-ticaret, tablo, e-posta) birbirine bağlayarak çalışırız. Bir programın ihtiyacı karşılamadığı durumda alternatifleri gerekçesiyle birlikte sunarız.' },
  { q: 'Verilerimizin güvenliği ve KVKK nasıl sağlanıyor?', a: 'Kişisel veri içeren akışlarda verinin nerede tutulacağı, kimlerin erişeceği ve ne kadar saklanacağı kurulumdan önce belirlenir. Gerekli durumlarda otomasyonlar kendi sunucunuzda çalıştırılabilir. Ekibiniz için yapay zekâ kullanım kuralları şablonumuzu da kullanabilirsiniz.' },
  { q: 'Yapay zekâ atölyesi nasıl yapılıyor?', a: 'Yarım günlük, uygulamalı bir çalışmadır. Güvenli kullanım kuralları, günlük işte kullanılabilecek pratik örnekler ve ekibin kendi işinden seçilen birkaç görev üzerinde uygulama yapılır. Kocaeli’de yerinde, diğer illerde online düzenlenir.' },
  { q: 'Fiyatlandırma nasıl?', a: 'Kapsam işletmeden işletmeye çok değiştiği için sabit paket yerine ön görüşme sonrası teklif veriyoruz. Ön görüşme ücretsizdir.' },
]

export default function DijitalDonusumPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', name: 'Dijital Dönüşüm ve Yapay Zekâ Danışmanlığı', serviceType: 'Dijital dönüşüm danışmanlığı', url: URL, description: ACIKLAMA, areaServed: 'TR', provider: { '@id': 'https://ramsesdigital.com/#organization' } },
      { '@type': 'FAQPage', mainEntity: sss.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
        { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: 'https://ramsesdigital.com/hizmetler' },
        { '@type': 'ListItem', position: 3, name: 'Dijital Dönüşüm', item: URL },
      ] },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="tema-koyu tema-hero relative pt-24 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(59,130,246,0.06)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div data-hero-bolunmus className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <BrainCircuit size={14} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Otomasyon · Yapay Zekâ · Veri</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Dijital Dönüşüm ve
              <br />
              <span className="gradient-text">Yapay Zekâ Danışmanlığı</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
              Elle tekrarlanan işleri otomasyona, sık soruları yapay zekâ asistanına, dağınık verileri tek panoya taşıyoruz. Büyük bir projeyle değil, en çok vakit alan tek işle başlıyoruz.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Link href="/araclar/yapay-zeka-hazirlik-testi" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg px-6 py-3 transition-colors">
                Ücretsiz hazırlık testi <ArrowRight size={16} />
              </Link>
              <CalendlyButton label="Ücretsiz Ön Görüşme" variant="secondary" />
            </div>
          </div>
          <div className="order-first lg:order-none mx-auto w-full max-w-[300px] lg:max-w-none">
            <OtomasyonTelefon />
          </div>
        </div>
      </section>

      <KisaOzet>
        Ramses Dijital, işletmelerde elle tekrarlanan işleri (veri girişi, hatırlatma, rapor, onay, aynı müşteri sorularına cevap) otomasyon ve yapay zekâ asistanlarıyla azaltır. Süreç ücretsiz hazırlık testi ve zaman kaybı hesabıyla başlar, en çok vakit alan tek işle devam eder; işe yarayan düzen diğer süreçlere taşınır.
      </KisaOzet>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Ücretsiz başlangıç</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Önce Durumunuzu Görün</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Üç ücretsiz araç; kayıt yok, tarayıcınızda çalışır.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
            {baslangic.map(({ icon: Icon, t, d, href, cta }) => (
              <Link key={href} href={href} className="kart-kompakt group bg-[#0D1225] border border-white/[0.14] hover:border-blue-500/40 rounded-2xl p-6 transition-colors">
                <span className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4"><Icon size={20} className="text-blue-400" /></span>
                <h3 className="text-white font-semibold text-lg mb-2">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">{d}</p>
                <span className="text-blue-400 text-sm font-medium inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">{cta} <ArrowRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Neler yapıyoruz</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Dönüşümün Altı Parçası</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Hepsine birden gerek yok; ihtiyacınız olan parçadan başlıyoruz.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {alanlar.map(({ icon: Icon, t, d, href }) => (
              <Link key={t} href={href} className="kart-kompakt group bg-[#0D1225] border border-white/[0.14] hover:border-blue-500/40 rounded-2xl p-6 transition-colors">
                <span className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4"><Icon size={20} className="text-blue-400" /></span>
                <h3 className="text-white font-semibold text-lg mb-2">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Nasıl çalışıyoruz</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Dört Adımda Dönüşüm</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {adimlar.map((a) => (
              <div key={a.n} className="kart-kompakt bg-[#0D1225] border border-white/[0.14] rounded-2xl p-6">
                <p className="text-blue-400 font-bold text-sm mb-2">{a.n}</p>
                <h3 className="text-white font-semibold mb-2">{a.t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="atolye" className="py-12 sm:py-16 px-6 scroll-mt-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border-2 border-blue-500/50 rounded-3xl p-6 sm:p-10">
          <div>
            <span className="inline-flex items-center gap-2 bg-blue-500/10 rounded-full px-3 py-1 mb-4 text-blue-400 text-xs font-semibold uppercase tracking-wider"><GraduationCap size={14} /> Ekip eğitimi</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Yarım Günlük Yapay Zekâ Atölyesi</h2>
            <p className="text-zinc-400 leading-relaxed mb-5">Ekibiniz yapay zekâyı kendi işinde, güvenle kullanmayı öğrensin. Kocaeli’de yerinde, diğer illerde online.</p>
            <a href={waLink(waMesaj('yapay zekâ atölyesi hakkında bilgi almak istiyorum.'))} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-5 py-3 transition-colors">
              <MessageCircle size={16} /> Atölye için yazın
            </a>
          </div>
          <ul className="space-y-3">
            {[
              'Güvenli kullanım: hangi bilgi girilir, hangisi girilmez (KVKK)',
              'Günlük işte pratik kullanım: e-posta, özet, teklif ve rapor taslağı',
              'Ekibinizin kendi işinden seçilen görevlerle uygulama',
              'Çıktı: şirketinize uygun kullanım kuralları taslağı',
            ].map((m) => (
              <li key={m} className="flex gap-3 text-zinc-300 text-sm leading-relaxed">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />{m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Kendi ürünlerimiz</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Bunu Kendimiz de Yapıyoruz</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Belirli mesleklerin tekrar eden işini kolaylaştıran kendi ürünlerimizi geliştirdik. Size kuracağımız düzen de aynı yaklaşımla hazırlanır.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
            {urunler.map(({ icon: Icon, t, d, href }) => (
              <Link key={href} href={href} className="kart-kompakt group bg-[#0D1225] border border-white/[0.14] hover:border-blue-500/40 rounded-2xl p-6 transition-colors">
                <span className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4"><Icon size={20} className="text-blue-400" /></span>
                <h3 className="text-white font-semibold text-lg mb-2">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">{d}</p>
                <span className="text-blue-400 text-sm font-medium inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">İncele <ArrowRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <KurucuKutusu yerel />

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {sss.map(({ q, a }) => (
              <details key={q} className="group bg-[#0D1225] border border-white/[0.14] rounded-xl p-5">
                <summary className="cursor-pointer list-none text-white font-semibold text-sm md:text-base flex justify-between gap-4">{q}<span className="text-blue-400 group-open:rotate-45 transition-transform">+</span></summary>
                <p className="text-zinc-400 text-sm leading-relaxed mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">En Çok Vakit Alan İşle Başlayalım</h2>
          <p className="text-zinc-400 mb-6">Ücretsiz ön görüşmede işletmenizin bugünkü düzenine birlikte bakalım. Ortalama 2 saat içinde dönüş yapıyoruz.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <CalendlyButton label="Ücretsiz Ön Görüşme" variant="primary" />
            <Link href="/araclar/zaman-kaybi-hesaplayici" className="inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-500 text-blue-400 rounded-lg px-6 py-3 text-sm font-medium transition-colors">
              Zaman kaybını hesapla <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <RelatedPages pages={[
        { label: 'İş Akışı Otomasyonu', href: '/hizmetler/n8n-otomasyon' },
        { label: 'Veri Analizi', href: '/hizmetler/veri-analizi' },
        { label: 'Ürünlerimiz', href: '/urunler' },
        { label: 'Ücretsiz Araçlar', href: '/araclar' },
      ]} />
    </>
  )
}
