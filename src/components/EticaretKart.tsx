import Link from 'next/link'
import { ShoppingBag, ArrowRight, Store, Clapperboard, Megaphone, Search } from 'lucide-react'

// Hizmet kartları arasında vurgulu, geniş e-ticaret kartı (8 Aralık 2026, kullanıcı: "hizmet kartlarında da e-ticareti vurgula").
// Ramses × Systemdio ortak e-ticaret ekibi; ayrıntılar /hizmetler#e-ticaret bölümünde (EticaretOrtakBolumu).
export default function EticaretKart({ className = '' }: { className?: string }) {
  return (
    <Link href="/hizmetler#e-ticaret" prefetch={false} aria-label="E-ticaret hizmeti hakkında bilgi al"
      className={`group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8 rounded-2xl border-2 border-[#10b981] bg-gradient-to-r from-[#ecfdf5] via-[#ffffff] to-[#eff6ff] p-5 sm:p-7 shadow-[0_20px_60px_-30px_rgba(16,185,129,0.5)] hover:border-[#059669] transition-colors ${className}`}>
      <div className="flex items-center gap-3 md:block md:shrink-0">
        <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#059669] text-[#ffffff]"><ShoppingBag size={26} /></span>
        <span className="md:hidden inline-flex rounded-full bg-[#059669] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffffff]">Yeni · E-ticaret</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="hidden md:inline-flex rounded-full bg-[#059669] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffffff] mb-2">Yeni · E-ticaret</p>
        <h3 className="text-[#0F1B2D] font-bold text-xl sm:text-2xl leading-snug mb-1">Ürün mü satıyorsunuz? <span className="text-[#059669]">Mağazadan reklama, tek ekip.</span></h3>
        <p className="text-[#475569] text-sm sm:text-base leading-relaxed">Shopify mağaza kurulumu, ürün videosu ve Reels çekimi, Instagram reklamları, Google Ads ve SEO: e-ticaretin tüm işi tek muhatapla.</p>
        <div className="hidden sm:flex flex-wrap gap-2 mt-3">
          {[[Store, 'Shopify mağaza'], [Clapperboard, 'Ürün videosu'], [Megaphone, 'Meta reklam'], [Search, 'Google Ads & SEO']].map(([I, t]) => {
            const Ikon = I as typeof Store
            return <span key={t as string} className="inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] border border-[#d1fae5] px-2.5 py-1 text-xs font-medium text-[#065f46]"><Ikon size={13} />{t as string}</span>
          })}
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] md:shrink-0">Detaylı bilgi <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
    </Link>
  )
}
