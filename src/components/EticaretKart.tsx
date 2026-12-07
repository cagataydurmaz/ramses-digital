import Link from 'next/link'
import { ShoppingBag, ArrowRight, Store, Clapperboard, Megaphone, Search } from 'lucide-react'

// Hizmet kartları arasında vurgulu, geniş e-ticaret kartı (8 Aralık 2026, kullanıcı: "daha vurgulu, dikkat çekici").
// Ramses × Systemdio ortak e-ticaret ekibi; ayrıntılar /hizmetler#e-ticaret bölümünde (EticaretOrtakBolumu).
export default function EticaretKart({ className = '' }: { className?: string }) {
  return (
    <Link href="/hizmetler#e-ticaret" prefetch={false} aria-label="E-ticaret hizmeti hakkında bilgi al"
      className={`eticaret-parla group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 rounded-3xl bg-gradient-to-r from-[#065f46] via-[#059669] to-[#1d4ed8] p-5 sm:p-8 shadow-[0_25px_70px_-25px_rgba(5,150,105,0.75)] ring-2 ring-[#34d399] hover:ring-[#FDE047] transition-shadow ${className}`}>
      <div className="flex items-center gap-3 md:block md:shrink-0">
        <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-[#ffffff] text-[#059669] shadow-lg"><ShoppingBag size={30} /></span>
        <span className="eticaret-nabiz md:hidden inline-flex rounded-full bg-[#FDE047] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F1B2D]">Yeni · E-ticaret</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="eticaret-nabiz hidden md:inline-flex rounded-full bg-[#FDE047] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F1B2D] mb-3">Yeni · E-ticaret</p>
        <h3 className="text-[#ffffff] font-extrabold text-2xl sm:text-3xl leading-tight mb-2">Ürün mü satıyorsunuz? <span className="text-[#FDE047]">Mağazadan reklama, tek ekip.</span></h3>
        <p className="text-[#ecfdf5] text-sm sm:text-base leading-relaxed">Shopify mağaza kurulumu, ürün videosu ve Reels çekimi, Instagram reklamları, Google Ads ve SEO: e-ticaretin tüm işi tek muhatapla.</p>
        <div className="hidden sm:flex flex-wrap gap-2 mt-4">
          {[[Store, 'Shopify mağaza'], [Clapperboard, 'Ürün videosu'], [Megaphone, 'Meta reklam'], [Search, 'Google Ads & SEO']].map(([I, t]) => {
            const Ikon = I as typeof Store
            return <span key={t as string} className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff26] border border-[#ffffff59] px-3 py-1 text-xs font-semibold text-[#ffffff]"><Ikon size={13} />{t as string}</span>
          })}
        </div>
      </div>
      <span className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDE047] px-6 py-3 text-sm font-extrabold text-[#0F1B2D] md:shrink-0 shadow-lg">İnceleyin <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
    </Link>
  )
}
