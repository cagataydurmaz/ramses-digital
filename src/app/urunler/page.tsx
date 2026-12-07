import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Boxes, Code2, FileText, Gavel, HardHat, ShoppingBag, Workflow } from 'lucide-react'
import KisaOzet from '@/components/KisaOzet'

const URL = 'https://ramsesdigital.com/urunler'

export const metadata: Metadata = {
  title: 'Ürünlerimiz: Hazır Yazılım Çözümleri | Ramses Dijital',
  description:
    'Ramses Dijital’in geliştirdiği hazır yazılım ürünleri: psikologlar için PsikoRapor, avukatlar için sesli ön görüşme ÖnGörüşme, fabrikalar için ramak kala bildirim sistemi Ramak.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Ürünlerimiz — Ramses Dijital',
    description: 'Ramses Dijital’in geliştirdiği hazır yazılım ürünleri: PsikoRapor, ÖnGörüşme ve size özel çözümler.',
    url: URL,
    images: ['https://ramsesdigital.com/og-image.png'],
  },
}

const ozel = [
  { icon: Code2, t: 'Size özel yazılım', d: 'İşinize özel panel, randevu, teklif veya raporlama sistemleri.', href: '/yazilim-ajansi' },
  { icon: Workflow, t: 'İş akışı otomasyonu', d: 'Formdan gelen talebi, e-postayı ve tabloları birbirine bağlayan n8n akışları.', href: '/hizmetler/n8n-otomasyon' },
]

export default function UrunlerSayfasi() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Ürünlerimiz',
    url: URL,
    publisher: { '@id': 'https://ramsesdigital.com/#organization' },
    hasPart: [
      { '@type': 'SoftwareApplication', name: 'PsikoRapor', url: 'https://ramsesdigital.com/urunler/psikorapor' },
      { '@type': 'SoftwareApplication', name: 'ÖnGörüşme', url: 'https://ramsesdigital.com/urunler/ongorusme' },
      { '@type': 'SoftwareApplication', name: 'Ramak', url: 'https://ramsesdigital.com/urunler/ramak' },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="tema-koyu tema-hero relative pt-28 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(59,130,246,0.06)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <Boxes size={14} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Ramses Dijital ürünleri</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
            Ürünlerimiz
            <br />
            <span className="gradient-text">Hazır yazılım çözümleri</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Ajans işlerimizin yanında, belirli bir mesleğin tekrar eden işini kolaylaştıran ürünler geliştiriyoruz. Kurulum ve destek bizden.
          </p>
        </div>
      </section>

      <KisaOzet>
        PsikoRapor psikologların danışana uyguladığı testleri otomatik puanlar; ÖnGörüşme müvekkilin sesli anlatımını avukat için düzenli bir dosyaya çevirir; Ramak ise fabrikalarda ramak kala bildirimlerini WhatsApp’tan toplayıp İSG uzmanına iletir. İşinize özel bir yazılım ya da otomasyon için de bizimle çalışabilirsiniz.
      </KisaOzet>

      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/urunler/psikorapor"
            className="group grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-3xl p-5 md:p-8 transition-colors"
          >
            <div className="tema-koyu relative mx-auto w-[200px] md:w-full rounded-[1.8rem] bg-[#05070d] p-2 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[9/16] rounded-[1.4rem] overflow-hidden">
                <Image src="/video/bilgi/psikorapor-kapak.jpg" alt="PsikoRapor tanıtım görseli" fill sizes="(max-width: 768px) 200px, 260px" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3"><FileText size={14} /> Psikologlar için</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">PsikoRapor</h2>
              <p className="text-zinc-400 leading-relaxed mb-5">
                Danışan testi doldurur, puanlanmış rapor psikoloğun e-postasına gelir. MMPI başta olmak üzere 15 ölçek; norm tablosu, profil grafiği, kaynaklı yorumlar ve riskli madde uyarısı. Yapay zekâ yalnızca sonuçları özetler, tanı koymaz.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {['MMPI', 'Young Şema', 'Beck', 'PCL-5', 'ASRS', '+10 ölçek'].map((e) => (
                  <span key={e} className="text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-full px-3 py-1">{e}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Ürünü inceleyin, videoyu izleyin <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          <Link
            href="/urunler/ongorusme"
            className="group mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-3xl p-5 md:p-8 transition-colors"
          >
            <div className="tema-koyu relative mx-auto w-[200px] md:w-full rounded-[1.8rem] bg-[#05070d] p-2 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[9/16] rounded-[1.4rem] overflow-hidden">
                <Image src="/video/bilgi/ongorusme-kapak.jpg" alt="ÖnGörüşme tanıtım görseli" fill sizes="(max-width: 768px) 200px, 260px" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3"><Gavel size={14} /> Avukatlar için</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">ÖnGörüşme</h2>
              <p className="text-zinc-400 leading-relaxed mb-5">
                Müvekkil derdini bağlantıdan sesli anlatır; eksik bilgiler kısa sorularla tamamlanır. Avukata özet, tarih sırası, süre uyarıları, sorulacaklar ve istenecek belgelerle düzenli bir dosya gelir. Hukuki görüş vermez.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {['Sesli anlatım', 'Kısa sorular', 'Süre uyarıları', 'İş hukuku paketi', 'Uygulama gerekmez'].map((e) => (
                  <span key={e} className="text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-full px-3 py-1">{e}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Ürünü inceleyin, videoyu izleyin <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          <Link
            href="/urunler/ramak"
            className="group mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-3xl p-5 md:p-8 transition-colors"
          >
            <div className="tema-koyu relative mx-auto w-[200px] md:w-full rounded-[1.8rem] bg-[#05070d] p-2 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[9/16] rounded-[1.4rem] overflow-hidden">
                <Image src="/video/bilgi/ramak-kapak.jpg" alt="Ramak tanıtım görseli" fill sizes="(max-width: 768px) 200px, 260px" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3"><HardHat size={14} /> Fabrikalar ve OSGB’ler için</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Ramak</h2>
              <p className="text-zinc-400 leading-relaxed mb-5">
                Çalışan tehlikeyi ya da “az kalsın” olan olayı WhatsApp’tan fotoğrafla bildirir; kayıt İSG uzmanının paneline düşer, kapatılınca çalışana haber gider, ay sonunda rapor hazırdır. Sağlık şikâyetleri yalnızca işyeri hekimine gider.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {['WhatsApp ile bildirim', 'İSG uzmanı paneli', 'Hekime özel kayıt', 'Aylık rapor', 'Uygulama gerekmez'].map((e) => (
                  <span key={e} className="text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-full px-3 py-1">{e}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Ürünü inceleyin, demoyu deneyin <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {ozel.map(({ icon: Icon, t, d, href }) => (
              <Link key={t} href={href} className="kart-kompakt group bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-2xl p-6 transition-colors">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-4"><Icon size={18} /></span>
                <h3 className="text-white font-semibold text-lg mb-1.5">{t}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">{d}</p>
                <span className="inline-flex items-center gap-1.5 text-blue-400 text-sm font-medium">Detaylar <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">E-ticaret ekibimiz</h2>
          <p className="text-zinc-400 mb-6">Ürün satan markalar için mağazadan reklama tüm işi Systemdio ile birlikte, tek ekip olarak yapıyoruz.</p>
          <Link href="/hizmetler#e-ticaret" className="eticaret-parla kart-kompakt group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 rounded-2xl bg-gradient-to-r from-[#065f46] via-[#059669] to-[#1d4ed8] ring-2 ring-[#34d399] hover:ring-[#FDE047] p-6 shadow-[0_25px_70px_-25px_rgba(5,150,105,0.75)] transition-shadow">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ffffff] text-[#059669]"><ShoppingBag size={26} /></span>
            <div className="flex-1">
              <p className="eticaret-nabiz inline-flex rounded-full bg-[#FDE047] px-2.5 py-0.5 text-[#0F1B2D] text-xs font-extrabold uppercase tracking-wider mb-2">Yeni · E-ticaret</p>
              <h3 className="text-[#ffffff] font-bold text-xl mb-1">Ramses × Systemdio</h3>
              <p className="text-[#ecfdf5] text-sm leading-relaxed">Shopify mağaza kurulumu, ürün videosu ve Reels çekimi, Instagram ve Facebook reklamları, Google Ads, SEO ve satış ölçümü: tek ekip, tek muhatap.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE047] px-5 py-2.5 text-[#0F1B2D] text-sm font-extrabold">E-ticaret hizmeti <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </>
  )
}
