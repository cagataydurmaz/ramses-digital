import type { Metadata } from 'next'
import Link from 'next/link'
import { AlarmClock, ArrowRight, CalendarDays, CircleHelp, ExternalLink, FileQuestion, FileText, Gavel, Lock, MessageCircle, Mic, ScrollText, ShieldCheck, UserRound, Scale } from 'lucide-react'
import BilgiVideosu from '@/components/BilgiVideosu'
import HikayeVideoBolumu from '@/components/HikayeVideoBolumu'
import KisaOzet from '@/components/KisaOzet'
import TelefonBolumu from '@/components/telefon/TelefonBolumu'
import OnGorusmeTelefon from '@/components/telefon/OnGorusmeTelefon'

const URL = 'https://ramsesdigital.com/urunler/ongorusme'
const DEMO = 'https://ongorusme.vercel.app'
const WA = 'https://wa.me/905355601936?text=' + encodeURIComponent('Merhaba, “ÖnGörüşme” hakkında bilgi almak istiyorum.')

export const metadata: Metadata = {
  title: 'ÖnGörüşme: Avukatlar İçin Sesli Ön Görüşme | Ramses',
  description:
    'Müvekkil derdini bağlantıdan sesli anlatır; avukata özet, tarih sırası, süre uyarıları, sorulacaklar ve istenecek belgelerle düzenli bir dosya gelir. Ücretsiz demo.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'ÖnGörüşme: Müvekkil anlatır, dosya size gelir',
    description: 'Avukatlar için sesli ön görüşme. Müvekkil uygulama indirmeden anlatır; size düzenli bir dosya gelir.',
    url: URL,
    images: ['https://ramsesdigital.com/video/bilgi/ongorusme-kapak.jpg'],
  },
}

const adimlar = [
  { icon: UserRound, kim: 'Siz', t: 'Bağlantıyı gönderirsiniz', d: 'Konuyu seçip WhatsApp’tan müvekkile iletirsiniz.' },
  { icon: Mic, kim: 'Müvekkil', t: 'Sesli anlatır', d: 'Uygulama indirmeden, kendi cümleleriyle anlatır.' },
  { icon: CircleHelp, kim: 'Sistem', t: 'Eksikleri sorar', d: 'Önemli bir bilgi eksikse en fazla 3 kısa soru sorar.' },
  { icon: FileText, kim: 'Siz', t: 'Dosyayı alırsınız', d: 'Özet, süreler, sorulacaklar ve belgeler hazır gelir.' },
]

const icerik = [
  { icon: ScrollText, t: 'Kısa özet', d: 'Olay birkaç cümlede ve değerlendirilecek başlıklar.' },
  { icon: CalendarDays, t: 'Tarih sırası', d: 'Dağınık anlatım, eskiden yeniye sıralı olaylar.' },
  { icon: AlarmClock, t: 'Süre uyarıları', d: 'İşe iade, zamanaşımı, itiraz süreleri; kalan gün sayısıyla.' },
  { icon: CircleHelp, t: 'Sorulmamış konular', d: 'Müvekkilin söylemediği kritik bilgiler, önem sırasıyla.' },
  { icon: FileQuestion, t: 'İstenecek belgeler', d: 'Hangisi müvekkilde var, hangisi istenmeli.' },
  { icon: FileText, t: 'Tam yazı dökümü', d: 'Anlatımın tamamı, istediğinizde açıp okuyabilirsiniz.' },
]

const guven = [
  { icon: Lock, t: 'Ses kaydı saklanmaz', d: 'Ses yalnızca yazıya çevrilir, ardından silinir.' },
  { icon: Scale, t: 'Hukuki görüş vermez', d: 'Bilgiyi düzenler; nihai hukuki değerlendirme avukata aittir.' },
  { icon: ShieldCheck, t: 'Yalnızca sizin müvekkiliniz', d: 'Herkese açık sayfa yoktur; bağlantıyı siz gönderirsiniz.' },
]

const sss = [
  { q: 'ÖnGörüşme tam olarak ne yapar?', a: 'Müvekkil, avukatın gönderdiği bağlantıdan derdini sesli anlatır. Sistem anlatımı yazıya çevirir, eksik kalan önemli bilgileri en fazla üç kısa soruyla sorar ve avukata özet, tarih sırası, süre uyarıları, sorulacak konular ve istenecek belgelerden oluşan düzenli bir dosya hazırlar.' },
  { q: 'Hangi hukuk alanlarında kullanılır?', a: 'İş hukuku için ayrıntılı bir paket vardır: işe iade ve zamanaşımı süreleri hesaplanır, alana özel eksik bilgiler sorulur. Kira, aile, tüketici, borç-alacak ve ceza gibi diğer konularda genel modla çalışır; özet, tarih sırası, sorulacaklar ve belgeler yine hazırlanır.' },
  { q: 'Yapay zekâ hukuki görüş veriyor mu?', a: 'Hayır. Müvekkile görüş veya başarı tahmini sunmaz. Avukat için bilgiyi düzenler. Süreler belirli kurallarla tahmini olarak hesaplanır ve teyit edilmesi gerektiği dosyada belirtilir.' },
  { q: 'Ses kaydı ve kişisel veriler ne oluyor?', a: 'Ses kaydı saklanmaz; yalnızca yazıya çevrilir. Büronuza kurulumda aydınlatma metni, müvekkil onayı ve saklama süresi birlikte belirlenir.' },
  { q: 'Müvekkilin uygulama indirmesi gerekiyor mu?', a: 'Hayır. Bağlantı telefonun tarayıcısında açılır. Sesli anlatmak istemeyen müvekkil yazarak da anlatabilir.' },
  { q: 'Ücretlendirme nasıl?', a: 'Kurulum ve aylık kullanım ücretinden oluşur. Büronuzun ihtiyacına göre bilgi vermek için WhatsApp’tan yazabilirsiniz.' },
]

function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'ÖnGörüşme',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: URL,
        description: 'Avukatlar için sesli ön görüşme: müvekkil bağlantıdan anlatır, avukata özet, tarih sırası, süre uyarıları, sorulacaklar ve belgelerle dosya gelir.',
        publisher: { '@id': 'https://ramsesdigital.com/#organization' },
        image: 'https://ramsesdigital.com/video/bilgi/ongorusme-kapak.jpg',
      },
      { '@type': 'FAQPage', mainEntity: sss.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://ramsesdigital.com' },
          { '@type': 'ListItem', position: 2, name: 'Ürünlerimiz', item: 'https://ramsesdigital.com/urunler' },
          { '@type': 'ListItem', position: 3, name: 'ÖnGörüşme', item: URL },
        ],
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default function OnGorusmeSayfasi() {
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
              <span className="text-zinc-300">ÖnGörüşme</span>
            </nav>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
              <Gavel size={14} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Avukatlar için · Ramses Dijital ürünü</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
              ÖnGörüşme
              <br />
              <span className="gradient-text">Müvekkil anlatır, dosya size gelir</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8">
              Müvekkil derdini bağlantıdan sesli anlatır. Size özet, tarih sırası, süre uyarıları, sorulacaklar ve istenecek belgelerle düzenli bir dosya gelir.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href={DEMO} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 transition-colors">
                Ücretsiz demoyu deneyin <ExternalLink size={16} />
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white font-semibold px-6 py-3.5 transition-colors">
                <MessageCircle size={16} /> WhatsApp’tan bilgi alın
              </a>
            </div>
            <p className="text-zinc-500 text-sm mt-4">Demoda örnek bir hikâyeyi sesli anlatırsınız; avukata gidecek dosya bir dakikada ekranınızda açılır.</p>
          </div>
          <div className="order-first lg:order-none mx-auto w-full max-w-[300px] lg:max-w-none">
            <BilgiVideosu ad="ongorusme" baslik="ÖnGörüşme tanıtım videosu" />
            <p className="text-center text-zinc-500 text-xs mt-3">Tanıtım videosu · 33 sn</p>
          </div>
        </div>
      </section>

      <KisaOzet>
        ÖnGörüşme, müvekkilin derdini avukatın gönderdiği bağlantıdan sesli anlattığı ve avukata düzenli bir ön görüşme dosyası hazırlayan bir web uygulamasıdır. Hukuki görüş vermez; bilgiyi düzenler; nihai hukuki değerlendirme avukata aittir.
      </KisaOzet>

      <HikayeVideoBolumu ad="ongorusme-hikaye" videoAdi="ÖnGörüşme hikâye videosu" ust="Kısa hikâye" baslik="40 dakikalık telefon yerine hazır bir dosya" metin="Müvekkil tarihleri karıştırır, not kâğıdı oklarla dolar. ÖnGörüşme’de müvekkil derdini bağlantıdan sesli anlatır; sabah masanızda özet, tarih sırası ve süre uyarılarıyla dosya olur. Değerlendirme her zaman avukatındır." />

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
        ust="Müvekkilden size"
        baslik="Telefonda anlatılanlar düzenli bir dosyaya dönüşür"
        metin="Müvekkil aklına geldiği sırayla anlatır; sıralamayı ve eksik kontrolünü sistem yapar. Siz ilk görüşmeye olayı bilerek girersiniz."
        maddeler={['Uygulama indirmeden, telefonun tarayıcısında', 'Eksik bilgi için en fazla 3 kısa soru', 'Süre uyarıları kalan gün sayısıyla', 'Tam yazı dökümü dosyanın sonunda']}
        ters
      >
        <OnGorusmeTelefon />
      </TelefonBolumu>

      {/* Dosyada neler var */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Dosyada neler var?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {icerik.map(({ icon: Icon, t, d }) => (
              <div key={t} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-3"><Icon size={18} /></span>
                <h3 className="text-white font-semibold mb-1">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-6">
            <a href={`${DEMO}/dosya/ornek`} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-blue-400 font-medium">
              Örnek dosyayı açın <ArrowRight size={15} />
            </a>
          </p>
        </div>
      </section>

      {/* Güven */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10 text-center">Kontrol her zaman sizde</h2>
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
        </div>
      </section>

      {/* Çağrı */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="tema-koyu max-w-5xl mx-auto rounded-3xl p-8 md:p-12 bg-[linear-gradient(150deg,#13284F_0%,#0F2143_60%,#1B2A6B_100%)] border border-white/10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="text-blue-300 text-sm font-medium tracking-wider uppercase mb-2 flex items-center gap-2"><ShieldCheck size={16} /> Ücretsiz demo</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Bir dakikada kendiniz deneyin</h2>
            <p className="text-zinc-300 leading-relaxed">Büronuza özel kurulum ve sorularınız için bize yazın. Ortalama 2 saat içinde dönüş yapıyoruz.</p>
          </div>
          <div className="flex flex-col gap-3 min-w-[240px]">
            <a href={DEMO} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0F1B2D] font-semibold px-6 py-3.5 hover:bg-blue-50 transition-colors">
              Demoyu deneyin <ArrowRight size={16} />
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 text-white font-semibold px-6 py-3.5 hover:bg-white/10 transition-colors">
              <MessageCircle size={16} /> WhatsApp’tan yazın
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
