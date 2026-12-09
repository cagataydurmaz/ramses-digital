import type { Metadata } from 'next'
import Link from 'next/link'
import CalendlyButton from '@/components/CalendlyButton'
import EticaretOrtakBolumu from '@/components/EticaretOrtakBolumu'

export const metadata: Metadata = {
  title: 'Dijital Pazarlama Hizmetleri — Ramses Dijital',
  description:
    'SEO (Google ve yapay zekâ aramalarında görünürlük), Google Ads, sosyal medya içerik üretimi, web tasarımı, e-posta otomasyonu, n8n iş akışı ve veri analizi.',
  alternates: { canonical: 'https://ramsesdigital.com/hizmetler' },
  openGraph: {
    title: 'Dijital Pazarlama Hizmetleri | Ramses Dijital',
    description: 'SEO (Google ve yapay zekâ aramalarında görünürlük), Google Ads, sosyal medya içerik üretimi, web tasarımı, e-posta otomasyonu, n8n iş akışı ve veri analizi — tüm dijital büyüme araçları tek çatı altında.',
    url: 'https://ramsesdigital.com/hizmetler',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dijital Pazarlama Hizmetleri | Ramses Dijital',
    description: 'SEO, GEO, Google Ads, n8n otomasyon — tüm dijital büyüme araçları.',
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}
import {
  Sparkles,
  TrendingUp,
  Monitor,
  Mail,
  BarChart3,
  CheckCircle2,
  Workflow,
  ArrowRight,
  Share2, Megaphone, ChevronDown, BrainCircuit } from 'lucide-react'

const services = [
  {
    icon: Sparkles,
    title: 'SEO: Google ve Yapay Zekâ Aramalarında Görünürlük',
    tagline: 'Google\'da Üst Sıralar, Yapay Zekâda Görünürlük',
    desc: "Markanızı sadece Google'da değil; ChatGPT, Gemini ve Perplexity gibi yapay zeka motorlarının alıntılayabileceği güvenilir bir kaynak olması için çalışıyoruz. Veri odaklı içerik stratejileriyle yapay zekâ özetlerinde alıntılanma olasılığınızı artırmayı hedefliyoruz. Sonuç garanti edilmez.",
    features: [
      'ChatGPT Gibi Yapay Zekâ Araçlarında Görünürlük (GEO)',
      'Semantic Content Architecture',
      'Structured Data & Schema Markup (JSON-LD)',
      'EEAT Odaklı Otorite İnşası',
      'Niyet Odaklı (Intent-Based) Strateji',
      'AI Performans Analitiği',
    ],
    color: 'blue',
    href: '/hizmetler/seo',
  },
  {
    icon: TrendingUp,
    title: 'Google Ads & Performans Reklamları',
    tagline: 'YouTube, Remarketing, ROI Odaklı',
    desc: 'Veriye dayalı Google Ads kampanyalarıyla doğru kitleye ulaşıyor, bütçenizi en verimli şekilde kullanıyoruz. Search, Display, YouTube ve Remarketing kampanyalarıyla maksimum ROI elde ediyoruz.',
    features: [
      'Google Search Kampanyaları',
      'Google Display Network',
      'YouTube Reklamları',
      'Remarketing & Retargeting',
      'Shopping Kampanyaları',
      'Dönüşüm Takibi & Optimizasyon',
    ],
    color: 'violet',
    href: '/hizmetler/google-ads',
  },
  {
    icon: Megaphone,
    title: 'Instagram & Facebook Reklamları',
    tagline: 'Meta Ads Yönetimi · WhatsApp ve Form Reklamları',
    desc: 'Instagram ve Facebook reklamlarınızı kuruyor, içeriklerini hazırlıyor ve yönetiyoruz. Beğeni değil talep hedefliyoruz; reklamdan gelen her mesaj ve form ölçülür.',
    features: [
      'WhatsApp & DM Reklamları',
      'Form (Potansiyel Müşteri) Reklamları',
      'Yeniden Hedefleme',
      'Reels & Story Reklamları',
      'Pixel & Dönüşüm Ölçümü',
      'Aylık Şeffaf Rapor',
    ],
    color: 'pink',
    href: '/hizmetler/meta-reklam',
  },
  {
    icon: Share2,
    title: 'Sosyal Medya Yönetimi',
    tagline: 'Hesap Yönetimi, İçerik Üretimi & Paylaşım',
    desc: 'Sosyal medya hesaplarınızı baştan sona yönetiyoruz: içerik takvimi, post, story ve video üretimi, paylaşım, yorum ve mesaj takibi ve aylık rapor.',
    features: [
      'Feed Post Tasarımı',
      'Story & Reels İçerikleri',
      'Video İçerik Prodüksiyonu',
      'İçerik Takvimi & Planlama',
      'Marka Sesi & Görsel Kimlik',
      'Hesap Yönetimi & Paylaşım',
    ],
    color: 'pink',
    href: '/hizmetler/sosyal-medya',
  },
  {
    icon: Monitor,
    title: 'Web Tasarımı & Geliştirme',
    tagline: 'Modern, Hızlı, Mobil Uyumlu',
    desc: 'Kullanıcı deneyimini ön plana alan, hızlı yüklenen ve mobil uyumlu web siteleri tasarlıyoruz. Dönüşüm odaklı tasarımlarımızla ziyaretçileri müşteriye dönüştürüyoruz.',
    features: [
      'UI/UX Tasarım',
      'Next.js & React Geliştirme',
      'WordPress & WooCommerce',
      'Mobil Responsive Tasarım',
      'E-Ticaret Çözümleri',
      'Hız & Performans Optimizasyonu',
    ],
    color: 'emerald',
    href: '/hizmetler/web-tasarim',
  },
  {
    icon: Mail,
    title: 'E-Posta & Otomasyon Pazarlama',
    tagline: 'CRM Entegrasyonu, Otomatik Akışlar',
    desc: 'Kişiselleştirilmiş e-posta kampanyaları ve otomatik pazarlama akışlarıyla müşteri yaşam döngüsünüzü optimize ediyoruz. CRM entegrasyonlarıyla tüm süreçleri otomatikleştiriyoruz.',
    features: [
      'E-Posta Kampanya Tasarımı',
      'Otomasyon Akışları',
      'CRM Entegrasyonu',
      'Segmentasyon & Kişiselleştirme',
      'A/B Test & Optimizasyon',
      'Açılma & Tıklama Analizi',
    ],
    color: 'orange',
    href: '/hizmetler/eposta-otomasyon',
  },
  {
    icon: BrainCircuit,
    title: 'Dijital Dönüşüm & Yapay Zekâ Danışmanlığı',
    tagline: 'Otomasyon · Yapay Zekâ Asistanı · Veri · Ekip Atölyesi',
    desc: 'Elle tekrarlanan işleri otomasyona, sık soruları yapay zekâ asistanına, dağınık verileri tek panoya taşıyoruz. Ücretsiz hazırlık testi ve zaman kaybı hesabıyla başlıyor, en çok vakit alan tek işle ilerliyoruz.',
    features: [
      'Yapay Zekâ Hazırlık Testi (Ücretsiz)',
      'Süreç Haritası ve Otomasyon Planı',
      'Sitede ve WhatsApp’ta Yapay Zekâ Asistanı',
      'Tek Panoda Raporlama',
      'Yapay Zekâ Kullanım Kuralları',
      'Yarım Günlük Ekip Atölyesi',
    ],
    color: 'blue',
    href: '/hizmetler/dijital-donusum',
  },
  {
    icon: Workflow,
    title: 'n8n İş Akışı Otomasyonu',
    tagline: 'No-Code / Low-Code · AI Entegrasyonlu İş Akışları',
    desc: 'n8n ile CRM, e-posta, sosyal medya, muhasebe ve yapay zeka araçlarını birbirine bağlıyoruz. Tekrar eden manuel işleri tamamen otomatize ediyor; ekibinizin zamanını ve enerjisini asıl işe harcamasını sağlıyoruz.',
    features: [
      'CRM & Satış Pipeline Otomasyonu',
      'AI Destekli İçerik & Raporlama Akışları',
      'Webhook & API Entegrasyonları',
      'Talep Yakalama & Takip Otomasyonu',
      'Çoklu Platform Senkronizasyonu',
      'Self-Hosted & Güvenli Altyapı',
    ],
    color: 'fuchsia',
    href: '/hizmetler/n8n-otomasyon',
  },
  {
    icon: BarChart3,
    title: 'Veri Analizi & Stratejik Danışmanlık',
    tagline: 'Google Analytics, Data Studio',
    desc: 'Verilerinizi anlamlı içgörülere dönüştürüyor, büyüme fırsatlarını tespit ediyoruz. GA4 kurulumu, özel raporlar ve stratejik danışmanlıkla işletmenizi ileriye taşıyoruz.',
    features: [
      'GA4 Kurulum & Yapılandırma',
      'Özel Rapor Panosu Tasarımı',
      'Kullanıcı Davranış Analizi',
      'Dönüşüm Huni Optimizasyonu',
      'Rekabet Analizi',
      'Büyüme Stratejisi Danışmanlığı',
    ],
    color: 'cyan',
    href: '/hizmetler/veri-analizi',
  },
]

const colorMap: Record<string, { bg: string; border: string; icon: string; tag: string; dot: string }> = {
  blue: {
    bg: 'from-blue-500/5 to-transparent',
    border: 'border-blue-500/20 hover:border-blue-500/40',
    icon: 'bg-blue-500/10 text-blue-400',
    tag: 'bg-blue-500/10 text-blue-400',
    dot: 'bg-blue-400',
  },
  violet: {
    bg: 'from-violet-500/5 to-transparent',
    border: 'border-violet-500/20 hover:border-violet-500/40',
    icon: 'bg-violet-500/10 text-violet-400',
    tag: 'bg-violet-500/10 text-violet-400',
    dot: 'bg-violet-400',
  },
  pink: {
    bg: 'from-pink-500/5 to-transparent',
    border: 'border-pink-500/20 hover:border-pink-500/40',
    icon: 'bg-pink-500/10 text-pink-400',
    tag: 'bg-pink-500/10 text-pink-400',
    dot: 'bg-pink-400',
  },
  emerald: {
    bg: 'from-emerald-500/5 to-transparent',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
    icon: 'bg-emerald-500/10 text-emerald-400',
    tag: 'bg-emerald-500/10 text-emerald-400',
    dot: 'bg-emerald-400',
  },
  orange: {
    bg: 'from-orange-500/5 to-transparent',
    border: 'border-orange-500/20 hover:border-orange-500/40',
    icon: 'bg-orange-500/10 text-orange-400',
    tag: 'bg-orange-500/10 text-orange-400',
    dot: 'bg-orange-400',
  },
  cyan: {
    bg: 'from-cyan-500/5 to-transparent',
    border: 'border-cyan-500/20 hover:border-cyan-500/40',
    icon: 'bg-cyan-500/10 text-cyan-400',
    tag: 'bg-cyan-500/10 text-cyan-400',
    dot: 'bg-cyan-400',
  },
  fuchsia: {
    bg: 'from-fuchsia-500/5 to-transparent',
    border: 'border-fuchsia-500/20 hover:border-fuchsia-500/40',
    icon: 'bg-fuchsia-500/10 text-fuchsia-400',
    tag: 'bg-fuchsia-500/10 text-fuchsia-400',
    dot: 'bg-fuchsia-400',
  },
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="tema-koyu tema-hero relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.144)_0%,rgba(59,130,246,0.048)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
            Hizmetlerimiz
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Dijital Büyüme İçin
            <br />
            <span className="gradient-text">Kapsamlı Çözümler</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            SEO, Google Ads, n8n otomasyon ve web tasarımında performans odaklı çözümler.
          </p>
        </div>
      </section>

      <EticaretOrtakBolumu />

      {/* Services */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
          {services.map((service) => {
            const Icon = service.icon
            const colors = colorMap[service.color]
            return (
              <div
                key={service.title}
                className={`bg-[#0D1225] border ${colors.border} rounded-2xl p-5 md:p-8 transition-all duration-300`}
              >
                <div className="grid md:grid-cols-2 gap-4 md:gap-10 items-center">
                  <div>
                    {/* Mobilde ikon, etiket ve başlık yan yana; kart kısa */}
                    <div className="flex items-center gap-3 md:block">
                      <div className={`w-10 h-10 md:w-11 md:h-11 shrink-0 ${colors.icon} rounded-xl flex items-center justify-center md:mb-4`}>
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-zinc-400 text-[11px] md:text-xs font-medium uppercase tracking-wider mb-0.5 md:mb-2">
                          {service.tagline}
                        </p>
                        <h2 className="text-lg md:text-2xl font-bold text-white md:mb-3 leading-snug">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-zinc-400 text-sm md:text-[15px] leading-relaxed mt-3 md:mt-0 line-clamp-3 md:line-clamp-none">{service.desc}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-4 md:mt-5">
                      <CalendlyButton label="Teklif Al" variant="link" />
                      {service.href && (
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          Detayları İncele
                          <ArrowRight size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className={`${colors.tag.split(' ')[1]} mt-0.5 shrink-0`} />
                        <span className="text-zinc-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  {/* Mobilde kapsam listesi kapalı menüde */}
                  <details className="group md:hidden -mt-1">
                    <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer inline-flex items-center gap-1.5 text-sm text-zinc-300">
                      Neler dahil? <span className="text-zinc-500">({service.features.length})</span>
                      <ChevronDown size={15} className="group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="mt-3 grid gap-2">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2 size={14} className={`${colors.tag.split(' ')[1]} mt-0.5 shrink-0`} />
                          <span className="text-zinc-400 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Definitions / Glossary — GEO/AEO Optimized */}
      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
              Kavramlar
            </p>
            <h2 className="text-4xl font-bold text-white mb-4">Dijital Pazarlama Sözlüğü</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Hizmetlerimizde sıkça geçen terimlerin kısa ve net açıklamaları.
            </p>
          </div>
          <div className="space-y-5">
            {definitions.map((item) => {
              const c = colorMap[item.color]
              return (
                <div key={item.term} className={`bg-[#0D1225] border-l-2 border-y border-r border-white/[0.06] ${c.border.split(' ')[0]} rounded-2xl p-6`}>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full mr-2 ${c.dot}`} />
                    {item.term} nedir?
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.definition}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
              Sık Sorulan Sorular
            </p>
            <h2 className="text-4xl font-bold text-white mb-4">Aklınızdaki Sorular</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Hizmetlerimiz, süreçler ve fiyatlandırma hakkında en çok sorulan soruların cevapları.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((item, i) => (
              <details
                key={i}
                className="group kart-canli bg-[#0D1225] border border-white/[0.06] rounded-2xl p-6"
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

      {/* Şehirler — iç link */}
      <section className="py-16 px-6 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-5">Hizmet Verdiğimiz Şehirler</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'İstanbul', href: '/istanbul-dijital-pazarlama' },
              { label: 'Ankara', href: '/ankara-dijital-pazarlama' },
              { label: 'İzmir', href: '/izmir-dijital-pazarlama' },
              { label: 'Bursa', href: '/bursa-dijital-pazarlama' },
              { label: 'Antalya', href: '/antalya-dijital-pazarlama' },
              { label: 'Kocaeli', href: '/kocaeli-dijital-pazarlama' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href} prefetch={false}
                className="inline-flex items-center gap-1.5 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-blue-500/30 text-zinc-400 hover:text-white text-sm rounded-full px-4 py-2 transition-all"
              >
                {label} <ArrowRight size={12} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#080D18]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Hangi Hizmet Size Uygun?
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Ücretsiz danışmanlık seansımızda işletmenize özel strateji geliştirelim.
          </p>
          <CalendlyButton label="Ücretsiz Danışmanlık Al" variant="primary" />
        </div>
      </section>

      {/* FAQ Schema — GEO/AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      {/* Service Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: {
                '@type': 'Service',
                name: s.title,
                description: s.desc,
                provider: {
                  '@type': 'Organization',
                  name: 'Ramses Dijital',
                  url: 'https://ramsesdigital.com',
                },
                areaServed: ['Kocaeli', 'İstanbul', 'Türkiye'],
              },
            })),
          }),
        }}
      />
    </>
  )
}

const definitions = [
  {
    term: 'SEO (Arama Motoru Optimizasyonu)',
    definition:
      'SEO, web sitenizin Google, Bing gibi arama motorlarında daha üst sıralarda çıkmasını sağlayan teknik ve içerik optimizasyon sürecidir. Anahtar kelime araştırması, teknik düzenlemeler, içerik üretimi ve backlink stratejilerini içerir.',
    color: 'blue',
  },
  {
    term: 'GEO (Generative Engine Optimization)',
    definition:
      'GEO, ChatGPT, Gemini ve Perplexity gibi yapay zeka destekli arama motorlarında markanızın güvenilir bir kaynak olarak gösterilme olasılığını artırmaya yönelik çalışmadır. Yapılandırılmış veri, EEAT prensipleri ve semantik içerik mimarisi temelinde çalışır.',
    color: 'blue',
  },
  {
    term: 'AEO (Answer Engine Optimization)',
    definition:
      'AEO, kullanıcıların doğrudan yanıt aradığı sorularda (sesli arama, öne çıkan snippet\'lar) markanızın cevap kaynağı olarak görünmesini sağlar. Soru-cevap formatı, FAQ schema ve net tanımlar AEO\'nun temelidir.',
    color: 'blue',
  },
  {
    term: 'Google Ads',
    definition:
      'Google Ads, Google\'ın arama sonuçlarında, YouTube\'da ve Display Network\'te ücretli reklam vermenizi sağlayan platformdur. Tıklama başı ödeme (CPC) modeliyle çalışır ve doğru kurgulandığında yüksek ROI getirebilir.',
    color: 'violet',
  },
  {
    term: 'n8n İş Akışı Otomasyonu',
    definition:
      'n8n, kod yazmadan veya minimum kodla farklı uygulamaları (CRM, e-posta, sosyal medya, AI araçları) birbirine bağlayıp tekrarlanan iş akışlarını otomatize etmenizi sağlayan açık kaynak bir platformdur.',
    color: 'fuchsia',
  },
  {
    term: 'ROAS (Reklam Harcamasının Geri Dönüşü)',
    definition:
      'ROAS, reklam harcaması başına elde edilen gelirdir. Formülü: Gelir / Reklam Harcaması. 4x ROAS, harcadığınız reklam bütçesinin 4 katı gelir getirdiği anlamına gelir.',
    color: 'violet',
  },
]

const faqs = [
  {
    q: 'SEO çalışması ne kadar sürede sonuç verir?',
    a: 'Genellikle ilk anlamlı sonuçları 3-6 ay içinde görüyoruz. Rekabetçi sektörlerde bu süre 6-12 aya çıkabilir. Teknik düzeltmeler ve içerik üretimi ilk haftalardan itibaren etki etmeye başlar; ancak Google\'ın yeni siteyi tanıması ve sıralamaları stabilize etmesi zaman alır.',
  },
  {
    q: 'Google Ads bütçem ne kadar olmalı?',
    a: 'B2B ve nişe özel sektörler ile e-ticaret ve geniş kitleli işletmeler için farklı seviyelerde başlangıç bütçesi öneriyoruz. Optimal bütçe sektör, ürün marjı ve hedef kitleye göre değişir — ücretsiz danışmanlıkta netleştiriyoruz.',
  },
  {
    q: 'Hizmetlerinizden hangisi benim için uygun?',
    a: 'Hızlı sonuç istiyorsanız Google Ads, uzun vadeli organik büyüme için SEO/GEO, otomasyon ve operasyonel verimlilik için n8n otomasyon önerilir. Ücretsiz danışmanlık seansımızda işletmenize özel önceliklendirme yapıyoruz.',
  },
  {
    q: 'Sözleşme süresi ne kadar?',
    a: 'Taahhüt yok; hizmetler aylık sürer ve istediğiniz ay bırakabilirsiniz. SEO\'da sonuç zaman aldığı için 1-2 aylık çalışma önerilmez; aylık çalışmayı bıraksanız bile 3 ayda bir bakım öneriyoruz. Google Ads de aylık esnek ilerler.',
  },
  {
    q: 'Kocaeli dışından çalışıyor musunuz?',
    a: 'Evet, tüm Türkiye ve uluslararası pazarda online çalışıyoruz. Kocaeli kökenli olmakla birlikte İstanbul, Ankara, İzmir başta olmak üzere her şehirden müşteri kabul ediyoruz. Görüşmeleri Google Meet veya Zoom üzerinden yapıyoruz.',
  },
  {
    q: 'Raporlama nasıl yapılıyor?',
    a: 'Aylık detaylı performans raporu + canlı rapor panosu erişimi sağlıyoruz. Google Analytics, Search Console ve özel rapor panosu\'larımızdan tüm KPI\'ları (trafik, dönüşüm, ROAS, organik sıralamalar) gerçek zamanlı görebilirsiniz.',
  },
  {
    q: 'GEO ve AEO neden önemli?',
    a: 'GEO, bu yeni platformlarda görünme olasılığınızı artırmayı hedefler. AEO ise sesli arama ve "öne çıkan yanıt" kutucuklarında markanızı ön plana çıkarır.',
  },
  {
    q: 'n8n otomasyonu ile ne tür süreçler otomatize edilebilir?',
    a: 'Lead yakalama → CRM\'e kayıt → otomatik e-posta, sosyal medya paylaşım otomasyonu, fatura/sipariş senkronizasyonu, müşteri destek bildirimleri, rapor oluşturma ve AI destekli içerik akışları gibi 200+ farklı senaryo otomatize edilebilir.',
  },
]
