import Link from 'next/link'
import { ArrowRight, Scale, Stethoscope, Brain, PawPrint, Calculator, ShoppingCart, Coffee, Briefcase, Hospital, Smile, Sparkles, Home, Car, MessageCircle, Star, Wallet, FileSearch, BrainCircuit, Clock, ScrollText } from 'lucide-react'
import { sektorler } from '@/lib/sektorler'
import { araclar } from '@/lib/araclar'

// Ana sayfa: Sektörler + Ücretsiz Araçlar bölümleri (hizmetlerin altında).
// Veri sektorler.ts ve araclar.ts'den gelir; yeni kayıt eklenince burası da güncellenir.
const sektorIkon: Record<string, typeof Briefcase> = {
  'avukat-hukuk-burolari': Scale,
  'dis-hekimleri-klinikler': Stethoscope,
  'psikolog-terapistler': Brain,
  'veteriner-klinikleri': PawPrint,
  'mali-musavirler': Calculator,
  'e-ticaret': ShoppingCart,
  'restoran-kafe': Coffee,
  'ozel-hastane-poliklinik': Hospital,
  'agiz-dis-sagligi-merkezleri': Smile,
  'guzellik-merkezleri': Sparkles,
  'emlak-ofisleri': Home,
  'oto-servis': Car,
}
// Sektöre özel renk tonu (ikon kutusu + hover çerçevesi)
const renk: Record<string, string> = {
  'avukat-hukuk-burolari': 'bg-amber-500/10 text-amber-400 group-hover:border-amber-500/40',
  'dis-hekimleri-klinikler': 'bg-cyan-500/10 text-cyan-400 group-hover:border-cyan-500/40',
  'psikolog-terapistler': 'bg-violet-500/10 text-violet-400 group-hover:border-violet-500/40',
  'veteriner-klinikleri': 'bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-500/40',
  'mali-musavirler': 'bg-blue-500/10 text-blue-400 group-hover:border-blue-500/40',
  'e-ticaret': 'bg-pink-500/10 text-pink-400 group-hover:border-pink-500/40',
  'restoran-kafe': 'bg-orange-500/10 text-orange-400 group-hover:border-orange-500/40',
  'ozel-hastane-poliklinik': 'bg-sky-500/10 text-sky-400 group-hover:border-sky-500/40',
  'agiz-dis-sagligi-merkezleri': 'bg-teal-500/10 text-teal-400 group-hover:border-teal-500/40',
  'guzellik-merkezleri': 'bg-fuchsia-500/10 text-fuchsia-400 group-hover:border-fuchsia-500/40',
  'emlak-ofisleri': 'bg-lime-500/10 text-lime-400 group-hover:border-lime-500/40',
  'oto-servis': 'bg-red-500/10 text-red-400 group-hover:border-red-500/40',
}
const ayrac = <div aria-hidden className="max-w-5xl mx-auto h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

const aracIkon: Record<string, typeof Briefcase> = {
  'whatsapp-link-olusturucu': MessageCircle,
  'google-yorum-linki': Star,
  'google-ads-butce-hesaplayici': Wallet,
  'meta-baslik-kontrol': FileSearch,
  'yapay-zeka-hazirlik-testi': BrainCircuit,
  'zaman-kaybi-hesaplayici': Clock,
  'yapay-zeka-kullanim-kurallari': ScrollText,
}
// Ana sayfada: ilk "yeni" araç üstte geniş kart, altında 4 araç (tablet 2x2, masaüstü yan yana).
// Meta başlık kontrolü yalnız /araclar'da (anaSayfa: false).
const yeniArac = araclar.find((a) => a.yeni)
const digerAraclar = araclar.filter((a) => a !== yeniArac && a.anaSayfa !== false).slice(0, 4)
const yeniRozet = (
  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDE047] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0F1B2D]">
    <Star size={11} className="fill-[#0F1B2D] text-[#0F1B2D]" /> Yeni
  </span>
)

export default function AnaSayfaSektorAraclar() {
  return (
    <>
      {ayrac}
      <section aria-labelledby="sektorler-baslik" className="py-12 sm:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Sektörler</p>
            <h2 id="sektorler-baslik" className="text-3xl sm:text-4xl font-bold text-white mb-4">Sektörünüze Özel Dijital Pazarlama</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Her sektörün kuralları ve müşteri arama alışkanlıkları farklı. Sizinkine uygun planı görün.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {sektorler.map((s) => {
              const Icon = sektorIkon[s.slug] ?? Briefcase
              const [bg, text, hb] = (renk[s.slug] ?? 'bg-blue-500/10 text-blue-400 group-hover:border-blue-500/40').split(' ')
              return (
                <Link key={s.slug} href={`/sektorler/${s.slug}`} prefetch={false} className="group flex items-center gap-3 bg-[#0D1225] border border-white/[0.14] hover:-translate-y-0.5 hover:bg-[#10162c] rounded-xl p-4 transition-all duration-200">
                  <span className={`w-9 h-9 shrink-0 rounded-lg border border-transparent ${bg} ${hb} flex items-center justify-center transition-colors`}>
                    <Icon size={17} className={text} />
                  </span>
                  <span className="text-white text-sm font-medium leading-snug">{s.kisaAd}</span>
                </Link>
              )
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/sektorler" prefetch={false} className="group inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-500 text-blue-400 hover:text-blue-300 text-sm font-medium rounded-full px-6 py-3 transition-all">
              Tüm sektörleri görüntüle <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {ayrac}
      <section aria-labelledby="araclar-baslik" className="py-12 sm:py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">Ücretsiz Araçlar</p>
            <h2 id="araclar-baslik" className="text-3xl sm:text-4xl font-bold text-white mb-4">Hemen Kullanabileceğiniz Ücretsiz Araçlar</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Üyelik yok, veri kaydı yok. Tarayıcınızda çalışır, saniyeler içinde sonuç verir.</p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {yeniArac && (
              <Link href={`/araclar/${yeniArac.slug}`} prefetch={false}
                className="group md:col-span-2 lg:col-span-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 bg-[#0D1225] border-2 border-blue-500/60 hover:border-blue-500 shadow-[0_18px_50px_-18px_rgba(37,99,235,0.45)] hover:-translate-y-1 rounded-2xl p-4 sm:p-7 transition-all duration-300">
                <span className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-blue-500/10 items-center justify-center">
                  <BrainCircuit size={28} className="text-blue-400" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">{yeniRozet}<span className="text-zinc-500 text-xs">2 dakika · 10 soru</span></div>
                  <h3 className="text-white font-bold text-lg sm:text-xl mb-1">{yeniArac.ad}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{yeniArac.kisa}</p>
                </div>
                <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 group-hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 transition-colors">
                  Teste başla <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            )}
            {digerAraclar.map((a) => {
              const Icon = aracIkon[a.slug] ?? FileSearch
              return (
                <Link key={a.slug} href={`/araclar/${a.slug}`} prefetch={false} className="group relative h-full flex flex-col bg-[#0D1225] border border-white/[0.14] hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(59,130,246,0.35)] rounded-2xl p-4 sm:p-6 transition-all duration-300">
                  {a.yeni && <span className="absolute top-2 right-2 sm:top-4 sm:right-4">{yeniRozet}</span>}
                  {/* Mobilde ikon ve başlık yan yana, kart kısa; geniş ekranda dikey düzen */}
                  <div className="flex items-center gap-3 md:block">
                    <span className="w-10 h-10 md:w-11 md:h-11 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center md:mb-5">
                      <Icon size={20} className="text-blue-400" />
                    </span>
                    <h3 className={`text-white font-semibold text-base md:mb-2 flex-1 ${a.yeni ? 'pr-16 md:pr-0' : ''}`}>{a.ad}</h3>
                    <ArrowRight size={16} className="text-blue-400 shrink-0 md:hidden" />
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed mt-2 md:mt-0 md:mb-4 line-clamp-2 md:line-clamp-none flex-1">{a.kisa}</p>
                  <span className="hidden md:inline-flex text-blue-400 text-sm font-medium items-center gap-1.5 group-hover:gap-2.5 transition-all">Aracı kullan <ArrowRight size={13} /></span>
                </Link>
              )
            })}
          </div>
          <div className="text-center mt-8">
            <Link href="/araclar" prefetch={false} className="group inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-500 text-blue-400 hover:text-blue-300 text-sm font-medium rounded-full px-6 py-3 transition-all">
              Tüm araçları görüntüle <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
      {ayrac}
    </>
  )
}
