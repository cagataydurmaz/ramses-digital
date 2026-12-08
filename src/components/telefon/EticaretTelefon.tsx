'use client'
import { ShoppingBag, Star, Truck, CheckCircle2 } from 'lucide-react'
import TelefonKasa from './TelefonKasa'
import { useSiraliAdim, BELIR_CSS } from './useSiraliAdim'

// E-ticaret mağazası (temsili, örnek veri): ürün sayfası → sepete ekle → sipariş bildirimleri.
const Bildirim = ({ metin, alt }: { metin: string; alt: string }) => (
  <div className="flex items-center gap-2 rounded-xl bg-[#ffffff] px-3 py-2 shadow-lg ring-1 ring-black/5" style={{ animation: 'belir .35s ease-out both' }}>
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#059669] text-[#ffffff]"><ShoppingBag size={13} /></span>
    <div className="min-w-0">
      <p className="text-[11.5px] font-semibold leading-tight text-[#0F1B2D]">{metin}</p>
      <p className="text-[10px] text-[#64748b]">{alt}</p>
    </div>
  </div>
)

export default function EticaretTelefon() {
  const { ref, adim } = useSiraliAdim(4, 1500, 3200)
  return (
    <div ref={ref}>
      <TelefonKasa alt="Temsili gösterim, örnek veri">
        <div className="absolute inset-0 flex flex-col bg-[#f8fafc]">
          <div className="flex items-center justify-between bg-[#ffffff] px-4 pb-2 pt-8 shadow-sm">
            <p className="text-[13px] font-extrabold tracking-wide text-[#0F1B2D]">ÖRNEK BUTİK</p>
            <span className="relative"><ShoppingBag size={18} className="text-[#0F1B2D]" />{adim >= 1 && <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#047857] text-[9px] font-bold text-[#ffffff]">1</span>}</span>
          </div>
          <div className="mx-3 mt-3 h-44 rounded-2xl" style={{ background: 'linear-gradient(150deg,#fde68a 0%,#f59e0b 45%,#b45309 100%)' }}>
            <div className="relative left-[30%] top-[18%] h-[64%] w-[40%] rounded-[45%] bg-[#ffffff]/80 shadow-inner" />
          </div>
          <div className="px-4 pt-3">
            <p className="text-[14px] font-semibold text-[#0F1B2D]">El yapımı seramik kupa</p>
            <p className="flex items-center gap-1 text-[11px] text-[#64748b]"><Star size={11} className="fill-[#f59e0b] text-[#f59e0b]" />4,9 · 128 değerlendirme</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-[#047857]"><Truck size={12} />Bugün kargoda</p>
            <div className={`mt-3 w-full rounded-xl py-2.5 text-center text-[13px] font-bold text-[#ffffff] transition-colors ${adim >= 1 ? 'bg-[#047857]' : 'bg-[#0F1B2D]'}`}>
              {adim >= 1 ? <span className="inline-flex items-center gap-1.5"><CheckCircle2 size={14} />Sepete eklendi</span> : 'Sepete ekle'}
            </div>
          </div>
          <div className="mt-auto space-y-2 px-3 pb-4">
            {adim >= 2 && <Bildirim metin="Yeni sipariş · Instagram reklamı" alt="Kupa ×2 · İzmir" />}
            {adim >= 3 && <Bildirim metin="Yeni sipariş · Google Alışveriş" alt="Kupa ×1 · Ankara" />}
            {adim >= 4 && <Bildirim metin="Yeni sipariş · Tekrar gelen müşteri" alt="Kupa seti · İstanbul" />}
          </div>
        </div>
      </TelefonKasa>
      <style>{BELIR_CSS}</style>
    </div>
  )
}
