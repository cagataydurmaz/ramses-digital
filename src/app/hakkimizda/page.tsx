import type { Metadata } from 'next'
import Image from 'next/image'
import CalendlyButton from '@/components/CalendlyButton'
import { Target, Zap, Heart, Shield, Users, Award, Globe, Code2, Linkedin, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hakkımızda – Mühendislik Temelli Dijital Ajans | Ramses',
  description:
    'Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı kimdir? 2019\'dan bu yana SEO, Google Ads, web tasarımı ve dijital pazarlama alanında işletmelere gerçek…',
  alternates: { canonical: 'https://ramsesdigital.com/hakkimizda' },
  openGraph: {
    title: 'Hakkımızda | Ramses Dijital',
    description: 'Performans odaklı dijital pazarlama ajansı. Ekibimiz, değerlerimiz ve başarı hikayemiz.',
    url: 'https://ramsesdigital.com/hakkimizda',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hakkımızda | Ramses Dijital',
    description: 'Mühendislik temelli dijital pazarlama ajansı. 2019\'dan beri ölçülebilir sonuçlar.',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

const values = [
  {
    icon: Code2,
    title: 'Mühendislik Temelli',
    desc: 'Mühendis kökenli bir kurucu tarafından yönetilen ajans olarak her kararı veriyle, her stratejiyi teknik disiplinle alıyoruz. Tahmin yok, analiz var.',
  },
  {
    icon: Target,
    title: 'Sonuç Odaklılık',
    desc: 'Her strateji, ölçülebilir ve anlamlı sonuçlar doğurmalıdır. Gösteriş metrikleri değil, gerçek büyüme peşindeyiz.',
  },
  {
    icon: Zap,
    title: 'Hız & Çeviklik',
    desc: 'Dijital dünya hızla değişiyor. Trendlere hızlı adapte olarak müşterilerimize rekabet avantajı sağlıyoruz.',
  },
  {
    icon: Heart,
    title: 'Gerçek Ortaklık',
    desc: 'Müşterilerimizi sadece birer hesap olarak değil, uzun vadeli iş ortakları olarak görüyoruz.',
  },
  {
    icon: Shield,
    title: 'Şeffaflık',
    desc: 'Her adımda açık iletişim. Ne yaptığımızı, neden yaptığımızı ve nasıl sonuç aldığımızı her zaman paylaşıyoruz.',
  },
]


const milestones = [
  { year: '2019', title: 'Kuruluş', desc: 'Çağatay Durmaz, dijital pazarlamayı mühendislik disipliniyle yürüten Ramses Dijital’i kurdu.' },
  { year: 'Bugün', title: '50+ Proje', desc: '50+ tamamlanan proje, 50+ müşteri ve %96 müşteri memnuniyeti.' },
  { year: '2026', title: 'Yapay Zekâ ve Otomasyon', desc: 'SEO, Google Ads ve web tasarımın yanına yapay zekâ asistanı ve iş akışı otomasyonu eklendi; merkez İzmit.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="tema-koyu tema-hero relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.144)_0%,rgba(59,130,246,0.048)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
            Hakkımızda
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Dijital Başarıya
            <br />
            <span className="gradient-text">Giden Yol</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Mühendislik disiplini ile dijital pazarlamayı birleştiren, veri odaklı ve şeffaf raporlayan bir ekip.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-5">
              <p className="text-blue-500 text-sm font-medium tracking-wider uppercase">
                Hikayemiz
              </p>
              <h2 className="text-4xl font-bold text-white">
                Markalar İçin Değer Yaratıyoruz
              </h2>
              <p className="text-zinc-400 leading-relaxed">
                Ramses Dijital, elektrik-elektronik mühendisi Çağatay Durmaz tarafından kuruldu. Dijital
                pazarlamanın sezgiye değil, mühendislik disiplinine dayanması gerektiğine inanıyoruz.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                2019 yılında İstanbul&apos;da başladığımız yolculuğumuzda bugün 50&apos;den
                fazla projeyi başarıyla tamamladık.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                KOBİ&apos;lerden büyük ölçekli şirketlere, startup&apos;lardan köklü markalara kadar
                geniş bir yelpazede hizmet veriyoruz.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, label: '50+ Mutlu Müşteri', value: 'Global & Yerel' },
                { icon: Award, label: '50+ Tamamlanan Proje', value: 'Her Sektörden' },
                { icon: Globe, label: '5+ Yıl Deneyim', value: 'Sürekli Gelişim' },
                { icon: Target, label: '%96 Memnuniyet', value: 'Gerçek Sonuçlar' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5">
                    <Icon size={20} className="text-blue-400 mb-3" />
                    <p className="text-white font-bold text-sm">{item.label}</p>
                    <p className="text-zinc-600 text-xs mt-0.5">{item.value}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Kurucu */}
      <section aria-labelledby="kurucu" className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[280px_1fr] gap-10 items-center">
          <div className="relative mx-auto w-60 h-60 md:w-[270px] md:h-[270px]">
            <div className="absolute -inset-10 bg-[radial-gradient(circle,rgba(59,130,246,0.25),transparent_65%)] pointer-events-none" aria-hidden />
            <div className="absolute -inset-[5px] rounded-full bg-[conic-gradient(from_210deg,#3b82f6,#8b5cf6,#d946ef,#3b82f6)] animate-[spin_12s_linear_infinite] motion-reduce:animate-none" aria-hidden />
            <div className="absolute -inset-[1px] rounded-full bg-[#0A0F1E]" aria-hidden />
            <Image src="/ekip/cagatay-durmaz-2026b-kare.webp" alt="Çağatay Durmaz, Ramses Dijital kurucusu" width={720} height={720} className="relative w-full h-full rounded-full object-cover p-1.5" />
            <span className="absolute bottom-4 right-4 w-5 h-5 rounded-full bg-emerald-500 ring-4 ring-[#0A0F1E]" aria-hidden />
          </div>
          <div>
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Kurucu</p>
            <h2 id="kurucu" className="text-3xl md:text-4xl font-bold text-white mb-1">Çağatay Durmaz</h2>
            <p className="text-zinc-500 mb-5">Kurucu · Elektrik-Elektronik Mühendisi</p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              Ramses Dijital’i 2019 yılında, işletmelerin Google’da, haritalarda ve yapay zekâ aramalarındaki
              görünürlüğünü ölçülebilir bir hizmete dönüştürmek amacıyla kurdum. Mühendislik eğitimimin kazandırdığı
              bakış açısıyla her kararı veriye dayandırıyoruz; hangi sayfanın ve hangi reklamın müşteri kazandırdığını
              ölçmeden yatırım önermiyoruz.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-6">
              SEO, reklam yönetimi, web tasarımı ve yazılım alanlarında uzman ekibimizle her projeyi planlı ve
              şeffaf bir süreçle yürütüyoruz. Kocaeli’deki işletmelerle yüz yüze, diğer şehirlerdeki işletmelerle
              görüntülü görüşme ve WhatsApp üzerinden çalışıyoruz.
            </p>
            <CalendlyButton label="Tanışalım" variant="primary" />
          </div>
        </div>
      </section>

      {/* Ekip */}
      <section aria-labelledby="ekip" className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Ekibimiz</p>
            <h2 id="ekip" className="text-3xl md:text-4xl font-bold text-white">Sizinle Çalışan Ekip</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
              <div className="relative shrink-0 w-24 h-24 md:w-28 md:h-28">
                <div className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_210deg,#3b82f6,#8b5cf6,#d946ef,#3b82f6)]" aria-hidden />
                <div className="absolute -inset-[1px] rounded-full bg-[#0A0F1E]" aria-hidden />
                <Image src="/ekip/batuhan-ozbalaban-kare.webp" alt="Batuhan Özbalaban, Ramses Dijital proje ve satış yöneticisi" width={240} height={240} className="relative w-full h-full rounded-full object-cover p-1" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white text-lg font-semibold">Batuhan Özbalaban</h3>
                <p className="text-blue-400 text-sm font-medium mb-2">Proje ve Satış Yöneticisi</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  İşletmelerle ilk görüşmeden teklif ve proje planına kadar süreci yürütür. Metalurji ve Malzeme
                  Mühendisi; otomotiv sektöründe proje ve satış mühendisliği deneyimine sahiptir.
                </p>
                <a href="https://www.linkedin.com/in/batuhan-%C3%B6zbalaban-694189209/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-blue-400 transition-colors">
                  <Linkedin size={14} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>
            <div className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
              <div className="relative shrink-0 w-24 h-24 md:w-28 md:h-28">
                <div className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_210deg,#3b82f6,#8b5cf6,#d946ef,#3b82f6)]" aria-hidden />
                <div className="absolute -inset-[1px] rounded-full bg-[#0A0F1E]" aria-hidden />
                <Image src="/ekip/hakan-ay-kare.webp" alt="Hakan Ay, Ramses Dijital kurumsal satış ve iş geliştirme uzmanı" width={240} height={240} className="relative w-full h-full rounded-full object-cover p-1" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white text-lg font-semibold">Hakan Ay</h3>
                <p className="text-blue-400 text-sm font-medium mb-2">Kurumsal Satış ve İş Geliştirme Uzmanı</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  Kurumsal müşterilerle iş birliklerini ve yeni iş fırsatlarını yürütür. Çevre Mühendisi; B2B
                  satış, bayi yönetimi ve müşteri operasyonlarında deneyime sahiptir.
                </p>
                <a href="https://www.linkedin.com/in/hakan-ay/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-blue-400 transition-colors">
                  <Linkedin size={14} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>
            <div className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
              <div className="relative shrink-0 w-24 h-24 md:w-28 md:h-28">
                <div className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_210deg,#3b82f6,#8b5cf6,#d946ef,#3b82f6)]" aria-hidden />
                <div className="absolute -inset-[1px] rounded-full bg-[#0A0F1E]" aria-hidden />
                <Image src="/ekip/atalay-durmaz-kare.webp" alt="Atalay Durmaz, Ramses Dijital yazılım ve yapay zekâ geliştirici" width={240} height={240} className="relative w-full h-full rounded-full object-cover p-1" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white text-lg font-semibold">Atalay Durmaz</h3>
                <p className="text-blue-400 text-sm font-medium mb-2">Yazılım ve Yapay Zekâ Geliştirici</p>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  Web siteleri, e-ticaret altyapıları ve yapay zekâ entegrasyonlarını geliştirir. Bilgisayar
                  Mühendisliği öğrencisi; Next.js ve yapay zekâ ile uçtan uca bir e-ticaret platformu kurdu.
                </p>
                <a href="https://www.linkedin.com/in/atalay-durmaz-7b9514211/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-blue-400 transition-colors">
                  <Linkedin size={14} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>
            <div className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 sm:gap-5">
              <div className="shrink-0 w-24 h-24 md:w-28 md:h-28 rounded-full bg-blue-500/10 ring-1 ring-blue-500/30 flex items-center justify-center">
                <Sparkles size={34} className="text-blue-400" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white text-lg font-semibold">Uzman Ekibimiz</h3>
                <p className="text-blue-400 text-sm font-medium mb-2">SEO · Reklam · Tasarım · Yazılım</p>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Her projede SEO, Google ve Meta reklamları, web tasarımı ve yazılım alanlarında çalışan
                  uzmanlarımız birlikte yer alır; işi planlar, uygular ve her ay raporlar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
              Değerlerimiz
            </p>
            <h2 className="text-4xl font-bold text-white">
              Neden Ramses Dijital?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="kart-kompakt bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6 h-full">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{value.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{value.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
              Yolculuğumuz
            </p>
            <h2 className="text-4xl font-bold text-white">Büyüme Hikayemiz</h2>
          </div>
          <div className="relative">
            <div className="absolute left-[60px] top-0 bottom-0 w-px bg-white/[0.06] hidden md:block" />
            <div className="space-y-6">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="w-[60px] shrink-0 text-right">
                    <span className="text-blue-400 font-bold text-sm">{m.year}</span>
                  </div>
                  <div className="hidden md:flex items-center justify-center mt-0.5">
                    <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-[#0A0F1E] relative z-10" />
                  </div>
                  <div className="bg-[#0D1225] border border-white/[0.06] rounded-xl p-5 flex-1">
                    <h3 className="text-white font-semibold mb-1">{m.title}</h3>
                    <p className="text-zinc-400 text-sm">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* About FAQ — GEO/AEO */}
      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
              Hakkımızda Sorular
            </p>
            <h2 className="text-4xl font-bold text-white mb-4">Bizi Tanıyın</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Ramses Dijital hakkında en çok merak edilen konular.
            </p>
          </div>
          <div className="space-y-4">
            {aboutFaqs.map((item, i) => (
              <details
                key={i}
                className="group bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6 hover:border-white/[0.12] transition-colors"
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
                  <h3 className="text-white font-semibold text-base">{item.q}</h3>
                  <span className="text-blue-400 text-2xl leading-none group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <p className="text-zinc-400 text-sm leading-relaxed mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Birlikte Çalışalım
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Markanızı dijitalde büyütmek için güçlü bir ekiple tanışmaya hazır mısınız?
          </p>
          <CalendlyButton label="İletişime Geç" variant="primary" />
        </div>
      </section>

      {/* FAQ Schema — GEO/AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: aboutFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      {/* AboutPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Hakkımızda — Ramses Dijital',
            url: 'https://ramsesdigital.com/hakkimizda',
            mainEntity: {
              '@type': 'Organization',
              name: 'Ramses Dijital',
              foundingDate: '2019',
              description:
                'Performans odaklı dijital pazarlama ajansı. Mühendislik temelli yaklaşımla SEO, Google Ads ve n8n otomasyon hizmetleri sunuyoruz.',
              url: 'https://ramsesdigital.com',
              founder: { '@type': 'Person', name: 'Çağatay Durmaz', jobTitle: 'Kurucu' },
              employee: [
                {
                  '@type': 'Person',
                  name: 'Batuhan Özbalaban',
                  jobTitle: 'Proje ve Satış Yöneticisi',
                  image: 'https://ramsesdigital.com/ekip/batuhan-ozbalaban-kare.webp',
                  sameAs: ['https://www.linkedin.com/in/batuhan-%C3%B6zbalaban-694189209/'],
                },
                {
                  '@type': 'Person',
                  name: 'Hakan Ay',
                  jobTitle: 'Kurumsal Satış ve İş Geliştirme Uzmanı',
                  image: 'https://ramsesdigital.com/ekip/hakan-ay-kare.webp',
                  sameAs: ['https://www.linkedin.com/in/hakan-ay/'],
                },
                {
                  '@type': 'Person',
                  name: 'Atalay Durmaz',
                  jobTitle: 'Yazılım ve Yapay Zekâ Geliştirici',
                  image: 'https://ramsesdigital.com/ekip/atalay-durmaz-kare.webp',
                  sameAs: ['https://www.linkedin.com/in/atalay-durmaz-7b9514211/'],
                },
              ],
            },
          }),
        }}
      />
    </>
  )
}

const aboutFaqs = [
  {
    q: 'Ramses Dijital ne zaman kuruldu?',
    a: 'Ramses Dijital, 2019 yılında mühendis kökenli kurucu Çağatay Durmaz tarafından kuruldu. Kuruluşumuzdan bu yana 50+ proje tamamladık ve dijital pazarlamayı mühendislik disiplinine dayandıran çözümler üretiyoruz.',
  },
  {
    q: 'Nerede konumlanıyorsunuz?',
    a: 'Kocaeli kökenliyiz. İstanbul, Ankara, İzmir başta olmak üzere Türkiye genelinde ve uluslararası pazarda online olarak hizmet veriyoruz.',
  },
  {
    q: 'Ramses Dijital\'i diğer ajanslardan ayıran ne?',
    a: 'Mühendislik kökenli bir ekip olarak her stratejiyi veri ve teknik disiplinle kuruyoruz. Gösteriş metrikleri yerine ölçülebilir sonuçlara (ROAS, organik trafik artışı, lead kalitesi) odaklanırız. Şeffaf raporlama ve canlı rapor panosu erişimi standardımızdır.',
  },
  {
    q: 'Hangi sektörlerde uzmanlığınız var?',
    a: 'E-ticaret, B2B SaaS, fintech, turizm/konaklama, eğitim ve profesyonel hizmetler sektörlerinde derin deneyime sahibiz. Sektörel know-how, kampanyalarımızın hız ve verimliliğini artırıyor.',
  },
  {
    q: 'Bir projeye başlamak için süreç nasıl ilerliyor?',
    a: 'İlk adım: 30 dakikalık ücretsiz danışmanlık. Ardından mevcut durum analizi ve özel strateji teklifi sunarız. Onay sonrası kick-off toplantısı yapar, 2 hafta içinde uygulamaya geçeriz. İlk ay test ve optimizasyon, sonraki aylar büyüme odaklıdır.',
  },
]
