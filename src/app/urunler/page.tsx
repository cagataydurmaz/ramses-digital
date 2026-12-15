import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Boxes, Code2, FileText, Gavel, HardHat, MessageCircle, Mic, ShoppingBag, Video, Workflow } from 'lucide-react'
import KisaOzet from '@/components/KisaOzet'

const URL = 'https://ramsesdigital.com/urunler'
const TUTANAK_DEMO = 'https://ramses-tutanak.vercel.app'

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
      { '@type': 'SoftwareApplication', name: 'Tutanak', url: TUTANAK_DEMO },
      { '@type': 'SoftwareApplication', name: 'Kadraj', url: 'https://kadraj.studio', operatingSystem: 'macOS' },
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
        PsikoRapor psikologların danışana uyguladığı testleri otomatik puanlar; ÖnGörüşme müvekkilin sesli anlatımını avukat için düzenli bir dosyaya çevirir; Ramak fabrikalarda ramak kala bildirimlerini WhatsApp’tan toplayıp İSG uzmanına iletir; Tutanak toplantı kaydından özet, karar ve yapılacaklar listesi çıkarır; Kadraj ise Mac’te ekran kaydını kendiliğinden yakınlaşma ve altyazıyla düzenler. İşinize özel bir yazılım ya da otomasyon için de bizimle çalışabilirsiniz.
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

          <a
            href={TUTANAK_DEMO}
            target="_blank"
            rel="noopener"
            className="group mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-3xl p-5 md:p-8 transition-colors"
          >
            <div className="tema-koyu relative mx-auto w-[200px] md:w-full rounded-[1.8rem] bg-[#05070d] p-2 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <div aria-hidden="true" className="relative aspect-[9/16] rounded-[1.4rem] overflow-hidden bg-[#13284F] p-3.5 md:p-4 flex flex-col">
                <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#e9dcc6]">Tutanak · 31 dk</p>
                <p className="mt-1 text-white text-[15px] md:text-base font-bold leading-snug">Site Yenileme Toplantısı</p>
                <p className="mt-3 md:mt-4 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Kararlar</p>
                <ul className="mt-1.5 space-y-1 md:space-y-1.5 text-[12px] text-zinc-200">
                  <li>1. Site 10 Ocak’ta açılacak.</li>
                  <li>2. Yeni çekim yapılacak.</li>
                </ul>
                <p className="mt-3 md:mt-4 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Yapılacaklar</p>
                <ul className="mt-1.5 space-y-2 text-[12px] text-zinc-200">
                  {[['Ürün sayfalarını bitir', 'Burak · Cuma'], ['Çekim tarihini netleştir', 'Kerem'], ['Ocak bütçesini bildir', 'Selin · Haftaya']].map(([i, k], s) => (
                    <li key={i} className={`${s === 2 ? 'hidden md:flex' : 'flex'} items-start gap-2`}>
                      <span className="mt-0.5 w-3.5 h-3.5 shrink-0 rounded ring-1 ring-white/30" />
                      <span>{i}<span className="block text-[10px] text-blue-300">{k}</span></span>
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1f9d55] py-2 text-[11px] font-semibold text-white"><MessageCircle size={12} /> WhatsApp’tan gönder</span>
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3"><Mic size={14} /> Ekipler ve İSG kurulları için</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Tutanak</h2>
              <p className="text-zinc-400 leading-relaxed mb-5">
                Toplantıda telefonu masaya koyun ya da Zoom, Meet kaydını yükleyin. Birkaç dakikada özet, alınan kararlar, kim neyi ne zaman yapacak ve WhatsApp’a hazır takip mesajı gelir. İSG Kurulu modunda açık ramak kala kayıtları gündeme eklenir, kararlar kayıt numarasıyla kurul tutanağı taslağına yazılır.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {['Sesli kayıt veya dosya', 'Kararlar ve yapılacaklar', 'Toplantıya soru sorma', 'İSG Kurulu modu', 'Uygulama gerekmez'].map((e) => (
                  <span key={e} className="text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-full px-3 py-1">{e}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Deneme sürümünü açın <ArrowRight size={16} />
              </span>
            </div>
          </a>

          <a
            href="https://kadraj.studio"
            target="_blank"
            rel="noopener"
            className="group mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-center bg-[#0D1225] border border-white/[0.06] hover:border-blue-500/40 rounded-3xl p-5 md:p-8 transition-colors"
          >
            <div className="tema-koyu relative mx-auto w-full max-w-[320px] md:max-w-none rounded-2xl bg-[#05070d] p-2 ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <div aria-hidden="true" className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#7c3aed_0%,#2563eb_45%,#0b1220_100%)] p-3">
                <div className="absolute left-3 right-3 top-3 bottom-6 rounded-lg bg-white/90 shadow-lg overflow-hidden">
                  <div className="h-3 bg-zinc-200 flex items-center gap-1 px-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-400" /><span className="w-1.5 h-1.5 rounded-full bg-amber-400" /><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /></div>
                  <div className="p-2 space-y-1.5">
                    <div className="h-1.5 w-2/3 rounded bg-zinc-300" />
                    <div className="h-1.5 w-1/2 rounded bg-zinc-200" />
                    <div className="mt-2 h-6 w-1/3 rounded-md bg-blue-500/80 ring-2 ring-blue-300 scale-110 origin-left" />
                  </div>
                </div>
                <span className="absolute right-4 bottom-3 w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 to-rose-300 ring-2 ring-white" />
                <span className="absolute left-1/2 -translate-x-1/2 bottom-1.5 rounded bg-black/70 px-2 py-0.5 text-[9px] text-white">Her tıklama, <span className="text-amber-300">kadrajda</span>.</span>
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3"><Video size={14} /> Mac için ekran kaydı</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Kadraj</h2>
              <p className="text-zinc-400 leading-relaxed mb-5">
                Ekranı, kamerayı ve mikrofonu birlikte kaydeder. Tıkladığınız yere kendiliğinden yakınlaşır, imleci yumuşatır, sesi temizler, altyazı ekler. Ekrandaki anahtar ve e-postaları bulanıklaştırır; Final Cut, Resolve ve Premiere’e aktarır. Kayıtlar Mac’inizde kalır, sunucuya yüklenmez.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {['Otomatik yakınlaşma', 'Altyazı (SRT/VTT)', 'Secret Shield', 'Filigran yok', 'macOS 15+ · Apple silicon'].map((e) => (
                  <span key={e} className="text-xs bg-white/[0.04] border border-white/[0.08] text-zinc-300 rounded-full px-3 py-1">{e}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:gap-3 transition-all">
                Kadraj’ı indirin <ArrowRight size={16} />
              </span>
            </div>
          </a>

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
          <p className="text-zinc-400 mb-6">Ürün satan markalar için mağazadan reklama tüm işi tek ekip olarak yapıyoruz.</p>
          <Link href="/hizmetler/e-ticaret" className="eticaret-parla kart-kompakt group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 rounded-2xl bg-gradient-to-r from-[#065f46] via-[#059669] to-[#1d4ed8] ring-2 ring-[#34d399] hover:ring-[#FDE047] p-6 shadow-[0_25px_70px_-25px_rgba(5,150,105,0.75)] transition-shadow">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ffffff] text-[#059669]"><ShoppingBag size={26} /></span>
            <div className="flex-1">
              <p className="inline-flex rounded-full bg-[#FDE047] px-2.5 py-0.5 text-[#0F1B2D] text-xs font-extrabold uppercase tracking-wider mb-2">Yeni · E-ticaret</p>
              <h3 className="text-[#ffffff] font-bold text-xl mb-1">Mağazadan reklama e-ticaret</h3>
              <p className="text-[#ecfdf5] text-sm leading-relaxed">Shopify mağaza kurulumu, ürün videosu ve Reels çekimi, Instagram ve Facebook reklamları, Google Ads, SEO ve satış ölçümü: tek ekip, tek muhatap.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE047] px-5 py-2.5 text-[#0F1B2D] text-sm font-extrabold">E-ticaret hizmeti <ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </>
  )
}
