import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, BellRing, Building2, Camera, CheckCheck, CheckCircle2, ClipboardCheck, ClipboardList, Factory, FileBarChart,
  HardHat, HeartPulse, ListChecks, Lock, MessageCircle, Repeat, ShieldCheck, Warehouse, XCircle,
} from 'lucide-react'
import BilgiVideosu from '@/components/BilgiVideosu'
import HikayeVideoBolumu from '@/components/HikayeVideoBolumu'
import KisaOzet from '@/components/KisaOzet'
import TelefonBolumu from '@/components/telefon/TelefonBolumu'
import RamakTelefon from '@/components/telefon/RamakTelefon'

const URL = 'https://ramsesdigital.com/urunler/ramak'
const DEMO = '/urunler/ramak/demo'
const WA = 'https://wa.me/905355601936?text=' + encodeURIComponent('Merhaba, “Ramak” ramak kala bildirim sistemi hakkında bilgi almak istiyorum.')

export const metadata: Metadata = {
  title: 'Ramak: WhatsApp ile Ramak Kala Bildirimi | Ramses',
  description:
    'Çalışan tehlikeyi WhatsApp’tan fotoğrafla bildirir; İSG uzmanına anında düşer, kapatılınca çalışana haber gider, aylık rapor hazır gelir. Fabrikalar ve OSGB’ler için. Ücretsiz demo.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Ramak: Az kalsın olan her olay kayda geçsin',
    description: 'Fabrikalar ve OSGB’ler için WhatsApp tabanlı ramak kala bildirim ve takip sistemi.',
    url: URL,
    images: ['https://ramsesdigital.com/video/bilgi/ramak-kapak.jpg'],
  },
}

const adimlar = [
  { icon: Camera, kim: 'Çalışan', t: 'Fotoğrafı gönderir', d: 'Gördüğü tehlikeyi fabrikanın WhatsApp hattına atar. Uygulama indirmez.' },
  { icon: ListChecks, kim: 'Ramak', t: '3 kısa soru sorar', d: 'Bölüm, tehlike türü ve yaralanan olup olmadığı; dokunarak seçilir.' },
  { icon: ClipboardList, kim: 'İSG uzmanı', t: 'Kaydı yönetir', d: 'Risk seviyesine karar verir, sorumlu atar, düzeltmeyi takip eder.' },
  { icon: CheckCheck, kim: 'Çalışan', t: '“Çözüldü” mesajı alır', d: 'Bildirdiğinin işe yaradığını görür; bir sonrakini çekinmeden bildirir.' },
]

const panel = [
  { icon: BellRing, t: 'Anında uyarı', d: 'Yüksek riskli ya da yaralanmalı bildirim uzmana ve amire hemen iletilir.' },
  { icon: ClipboardCheck, t: 'Takip ve kapatma', d: 'Sorumlu, düzeltici faaliyet ve düzeltme fotoğrafı tek kayıtta.' },
  { icon: Repeat, t: 'Risk değerlendirmesi hatırlatması', d: 'Her ramak kaladan sonra “risk değerlendirmesini gözden geçirin” görevi açılır.' },
  { icon: HeartPulse, t: 'Hekime özel sağlık bildirimi', d: 'Baş dönmesi gibi şikâyetler yalnızca işyeri hekimine gider.' },
  { icon: FileBarChart, t: 'Aylık rapor', d: 'Bölüme ve türe göre sayılar, kapanma süresi; PDF olarak hazır.' },
  { icon: Repeat, t: 'Tekrar eden riskler', d: 'Aynı yerde tekrar eden tehlikeler ayrıca listelenir.' },
]

const yapar = [
  'Çalışanın bildirimini fotoğraf, yer ve saatle kayda geçirir',
  'İSG uzmanını ve sorumluyu uyarır, kapatmayı takip eder',
  'Ramak kala sonrası risk değerlendirmesi için hatırlatma açar',
  'İSG kurulu ve denetim için düzenli kayıt ve aylık rapor çıkarır',
]
const yapmaz = [
  'İSG uzmanının ve işyeri hekiminin incelemesinin yerine geçmez',
  'Onaylı defterin ve risk değerlendirmesinin yerine geçmez',
  'İş kazasında SGK bildirimini kendisi yapmaz; işverene hatırlatır',
  'Yapay zekâ ile karar vermez; risk seviyesine uzman karar verir',
]

const kimler = [
  { icon: Factory, t: 'Fabrikalar', d: 'Organize sanayi bölgelerindeki üretim tesisleri; vardiyalı, kalabalık sahalar.' },
  { icon: Building2, t: 'OSGB’ler', d: 'Hizmet verdiğiniz işyerlerine kendi hizmetinizin parçası olarak sunabilirsiniz.' },
  { icon: Warehouse, t: 'Depo, lojistik ve şantiye', d: 'Forklift, yükseklik ve trafik risklerinin yoğun olduğu alanlar.' },
]

const guven = [
  { icon: Lock, t: 'Sağlık bilgisi yalnızca hekimde', d: 'Sağlık şikâyetlerinin içeriğini amir ve işveren görmez; raporda yalnızca sayı olarak yer alır.' },
  { icon: ShieldCheck, t: 'Fabrikanın kendi hattı', d: 'WhatsApp hattı fabrikanın kendi işletme hesabıdır; veriler fabrikaya aittir.' },
  { icon: ClipboardCheck, t: 'KVKK belgeleri kurulumla', d: 'Aydınlatma metni, veri işleme sözleşmesi ve saklama süreleri kurulumda birlikte hazırlanır.' },
]

const sss = [
  { q: 'Ramak tam olarak ne yapar?', a: 'Çalışan, işyerinde gördüğü tehlikeyi ya da “az kalsın” olan bir olayı fabrikanın WhatsApp hattına fotoğrafla bildirir. Ramak üç kısa soruyla bölümü, tehlike türünü ve yaralanan olup olmadığını sorar, kaydı İSG uzmanının paneline düşürür. Uzman kaydı kapatınca çalışana “çözüldü” mesajı gider; ay sonunda rapor hazır olur.' },
  { q: 'Ramak kala kaydı tutmak zorunlu mu?', a: '6331 sayılı İş Sağlığı ve Güvenliği Kanunu’nun 14. maddesi, işverenden zarar verme potansiyeli olan olayları incelemesini ve raporlamasını ister. Ramak kala olayın tanımı ve risk değerlendirmesiyle ilişkisi Risk Değerlendirmesi Yönetmeliği’nde yer alır. Ramak bu kayıtları düzenli tutmaya yardım eder; yasal yükümlülük ve son değerlendirme işverene ve İSG profesyonellerine aittir.' },
  { q: 'Onaylı defterin veya İSG-KATİP’in yerine geçer mi?', a: 'Hayır. Onaylı defter, uzman ve hekim incelemesi, risk değerlendirmesi ve İSG-KATİP işlemleri aynen devam eder. Ramak bunlara düzenli bir kayıt ve rapor sağlar.' },
  { q: 'Çalışanın uygulama indirmesi gerekiyor mu?', a: 'Hayır. Bildirim, çalışanların zaten kullandığı WhatsApp üzerinden yapılır. Menüden dokunarak ilerlendiği için eğitim gerekmez.' },
  { q: 'Bildirim yapan kişinin adı görünür mü?', a: 'WhatsApp’ta telefon numarası kişisel veri sayıldığı için bu kanal tamamen isimsiz değildir. Panelde bildirenin kimliğini kimlerin göreceği kurulumda belirlenir; tamamen isimsiz bildirim isteyen işyerleri için ayrıca QR kodlu bir form kurulabilir.' },
  { q: 'Yaralanma olursa ne olur?', a: 'Çalışan “yaralanan var” derse Ramak önce ilk yardım ve 112 uyarısı verir, uzmana ve amire acil bildirim gönderir. İş kazası söz konusuysa SGK bildirimi 3 iş günü içinde işveren tarafından yapılır; Ramak bunu panelde hatırlatır, kendisi göndermez.' },
  { q: 'Ücretlendirme nasıl?', a: 'Kurulum ve aylık kullanım ücretinden oluşur; işyeri sayısına ve ihtiyaca göre belirlenir. Bilgi için WhatsApp’tan yazabilirsiniz.' },
]

function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Ramak',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, WhatsApp',
        url: URL,
        description: 'Fabrikalar ve OSGB’ler için WhatsApp tabanlı ramak kala bildirim ve takip sistemi: çalışan fotoğrafla bildirir, İSG uzmanı panelden kapatır, aylık rapor hazırlanır.',
        publisher: { '@id': 'https://ramsesdigital.com/#organization' },
        image: 'https://ramsesdigital.com/video/bilgi/ramak-kapak.jpg',
      },
      { '@type': 'FAQPage', mainEntity: sss.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
          { '@type': 'ListItem', position: 2, name: 'Ürünlerimiz', item: 'https://ramsesdigital.com/urunler' },
          { '@type': 'ListItem', position: 3, name: 'Ramak', item: URL },
        ],
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function RamakSayfasi() {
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
              <span className="text-zinc-300">Ramak</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <HardHat size={14} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Fabrikalar ve OSGB’ler için · Ramses Dijital ürünü</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Ramak
              <br />
              <span className="gradient-text">Az kalsın olan her olay kayda geçsin</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
              Çalışan tehlikeyi WhatsApp’tan fotoğrafla bildirir. Kayıt İSG uzmanına anında düşer; kapatılınca çalışana “çözüldü” mesajı gider, ay sonunda rapor hazırdır.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href={DEMO} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 transition-colors">
                Ücretsiz demoyu deneyin <ArrowRight size={16} />
              </Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold px-6 py-3.5 transition-colors">
                <MessageCircle size={16} /> WhatsApp’tan bilgi alın
              </a>
            </div>
            <p className="text-zinc-500 text-sm mt-4">Demoda çalışan olarak bildirim gönderir, İSG uzmanı olarak kaydı kapatırsınız; bir dakika sürer.</p>
          </div>
          <div className="order-first lg:order-none mx-auto w-full max-w-[300px] lg:max-w-none">
            <BilgiVideosu ad="ramak" baslik="Ramak tanıtım videosu" />
            <p className="text-center text-zinc-500 text-xs mt-3">Tanıtım videosu</p>
          </div>
        </div>
      </section>

      <KisaOzet>
        Ramak, fabrikalarda çalışanların tehlikeli durumları ve “az kalsın” olayları WhatsApp’tan fotoğrafla bildirdiği, İSG uzmanının bu kayıtları panelden takip edip kapattığı bir ramak kala bildirim sistemidir. Uzmanın, hekimin ve onaylı defterin yerine geçmez; onlara düzenli kayıt ve rapor sağlar.
      </KisaOzet>

      <HikayeVideoBolumu ad="ramak-hikaye" videoAdi="Ramak hikâye videosu" ust="Kısa hikâye" baslik="Mehmet usta o gün tek bir fotoğraf atsaydı…" metin="Her sabah aynı yağ lekesinin üstünden atlanır, kimse yazmaz. Ramak’la aynı anda bir fotoğrafla kayda geçer; uzman sorumlu atar, iki gün sonra çalışana “çözüldü” mesajı gider." />

      {/* Nasıl çalışır */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3 text-center">4 adımda</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Nasıl çalışır?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {adimlar.map(({ icon: Icon, kim, t, d }, i) => (
              <div key={t} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4"><Icon size={18} /></span>
                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">{i + 1} · {kim}</p>
                <h3 className="text-white font-semibold text-lg mb-1.5">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TelefonBolumu
        ust="Sahadan panele"
        baslik="Çalışan bildirir, uzman kapatır, kimse unutmaz"
        metin="Kâğıt formlar doldurulmuyor, sözlü söylenenler unutuluyor. Ramak’ta her bildirim numaralı bir kayıt olur ve kapanana kadar takip edilir."
        maddeler={['Çalışanların zaten kullandığı WhatsApp’tan', 'Dokunarak seçilen 3 kısa soru', 'Kapanınca çalışana otomatik “çözüldü” mesajı', 'Sağlık şikâyetleri yalnızca işyeri hekimine']}
        ters
      >
        <RamakTelefon />
      </TelefonBolumu>

      {/* Panelde neler var */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Panelde neler var?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {panel.map(({ icon: Icon, t, d }) => (
              <div key={t} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-3"><Icon size={18} /></span>
                <h3 className="text-white font-semibold mb-1">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-6">
            <Link href={DEMO} className="inline-flex items-center gap-1.5 text-blue-400 font-medium">
              Paneli demoda açın <ArrowRight size={15} />
            </Link>
          </p>
        </div>
      </section>

      {/* Yapar / yapmaz */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Neyi yapar, neyi yapmaz?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
            <div className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Ramak yapar</h3>
              <ul className="space-y-3">
                {yapar.map((m) => (
                  <li key={m} className="flex gap-2.5 text-zinc-300 text-sm leading-relaxed"><CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />{m}</li>
                ))}
              </ul>
            </div>
            <div className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
              <h3 className="text-white font-semibold text-lg mb-4">Yerine geçmez</h3>
              <ul className="space-y-3">
                {yapmaz.map((m) => (
                  <li key={m} className="flex gap-2.5 text-zinc-300 text-sm leading-relaxed"><XCircle size={18} className="text-rose-400 shrink-0 mt-0.5" />{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Kimler için */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Kimler için?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {kimler.map(({ icon: Icon, t, d }) => (
              <div key={t} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4"><Icon size={18} /></span>
                <h3 className="text-white font-semibold mb-1.5">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Güven */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Gizlilik ve KVKK</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {guven.map(({ icon: Icon, t, d }) => (
              <div key={t} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4"><Icon size={18} /></span>
                <h3 className="text-white font-semibold mb-1.5">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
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
          <p className="text-zinc-500 text-xs text-center mt-5">Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır; işyerinize özgü yükümlülükler için İSG uzmanınıza danışın.</p>
        </div>
      </section>

      {/* Çağrı */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="tema-koyu max-w-5xl mx-auto rounded-3xl p-8 md:p-12 bg-[linear-gradient(150deg,#13284F_0%,#0F2143_60%,#1B2A6B_100%)] border border-white/10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-blue-300 text-sm font-medium tracking-wider uppercase mb-2 flex items-center gap-2"><ShieldCheck size={16} /> Ücretsiz demo</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Bir dakikada kendiniz deneyin</h2>
            <p className="text-zinc-300 leading-relaxed">Fabrikanıza veya OSGB’nize özel kurulum için bize yazın; Kocaeli’de yüz yüze de görüşebiliriz. Ortalama 2 saat içinde dönüş yapıyoruz.</p>
          </div>
          <div className="flex flex-col gap-3 min-w-[240px]">
            <Link href={DEMO} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0F1B2D] font-semibold px-6 py-3.5 hover:bg-blue-50 transition-colors">
              Demoyu deneyin <ArrowRight size={16} />
            </Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 text-white font-semibold px-6 py-3.5 hover:bg-white/10 transition-colors">
              <MessageCircle size={16} /> WhatsApp’tan yazın
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
