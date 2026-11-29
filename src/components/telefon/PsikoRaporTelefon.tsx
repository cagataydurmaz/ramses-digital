'use client'
import { Mail, ShieldCheck, Sparkles, FileText } from 'lucide-react'
import TelefonKasa from './TelefonKasa'
import { useSiraliAdim, BELIR_CSS } from './useSiraliAdim'

// PsikoRapor akışı (temsili, örnek veri): danışan testi gönderir → psikoloğun
// gelen kutusuna rapor düşer → rapor açılır, ölçek puanları dolar → özet ve uyarı satırı.
const OLCEKLER = [
  { k: 'Hs', t: 58 },
  { k: 'D', t: 71 },
  { k: 'Hy', t: 62 },
  { k: 'Pd', t: 55 },
  { k: 'Pa', t: 49 },
  { k: 'Pt', t: 68 },
  { k: 'Sc', t: 57 },
  { k: 'Ma', t: 46 },
  { k: 'Si', t: 64 },
]

export default function PsikoRaporTelefon() {
  const { ref, adim } = useSiraliAdim(4, 1300, 3200)
  const rapor = adim >= 2

  return (
    <div ref={ref}>
      <TelefonKasa alt="Temsili gösterim, örnek veri">
        {!rapor ? (
          <div className="absolute inset-0 bg-[#f6f8fc] text-zinc-900 pt-9 flex flex-col">
            <div className="px-4 pb-3 flex items-center justify-between">
              <p className="text-lg font-semibold">Gelen kutusu</p>
              <span className="w-8 h-8 rounded-full bg-[#6B1A2C] text-white text-sm font-semibold flex items-center justify-center">P</span>
            </div>
            <div className="flex-1 overflow-hidden px-2 space-y-1.5">
              {adim >= 1 && (
                <div key={`yeni-${adim}`} className="rounded-xl px-3 py-2.5 bg-white shadow-md ring-1 ring-rose-200 animate-[belir_.45s_ease-out]">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-rose-50 text-[#6B1A2C] flex items-center justify-center shrink-0"><Mail size={14} /></span>
                    <p className="text-[13px] font-semibold truncate">PsikoRapor</p>
                    <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                  </div>
                  <p className="text-[13px] mt-1 font-semibold truncate">MMPI raporu hazır · Danışan A. K.</p>
                  <p className="text-[11.5px] text-gray-500 truncate">Puanlar, profil grafiği ve ölçek yorumları ektedir…</p>
                </div>
              )}
              {[0, 1, 2, 3].slice(0, adim >= 1 ? 3 : 4).map((i) => (
                <div key={`bos-${i}`} className="rounded-xl px-3 py-3 bg-white/50 space-y-1.5">
                  <div className="h-2.5 w-24 rounded bg-zinc-200" />
                  <div className="h-2 w-40 rounded bg-zinc-200/80" />
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-zinc-500 pb-4">{adim === 0 ? 'Danışan testi gönderdi…' : 'Rapor e-postanıza geldi'}</p>
          </div>
        ) : (
          <div key="rapor" className="absolute inset-0 bg-white text-zinc-900 pt-9 flex flex-col animate-[belir_.4s_ease-out]">
            <div className="px-4 pb-3 border-b border-zinc-100">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#6B1A2C] flex items-center gap-1.5"><FileText size={12} /> PsikoRapor</p>
              <p className="text-base font-bold mt-0.5">MMPI Değerlendirme Raporu</p>
              <p className="text-[11px] text-zinc-500">Norm tablosu · K düzeltmeli T puanları</p>
            </div>
            <div className="px-4 pt-3 space-y-[7px]">
              {OLCEKLER.map((o, i) => (
                <div key={o.k} className="flex items-center gap-2">
                  <span className="w-6 text-[11px] font-semibold text-zinc-600">{o.k}</span>
                  <div className="relative flex-1 h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                    <div className="absolute inset-y-0 left-[65%] w-px bg-zinc-300" />
                    <div
                      className={`h-full rounded-full ${o.t >= 65 ? 'bg-[#6B1A2C]' : 'bg-blue-500'}`}
                      style={{ width: adim >= 3 ? `${o.t}%` : '0%', transition: `width .9s cubic-bezier(.2,.8,.2,1) ${i * 70}ms` }}
                    />
                  </div>
                  <span className="w-6 text-right text-[11px] tabular-nums text-zinc-600">{adim >= 3 ? o.t : ''}</span>
                </div>
              ))}
            </div>
            {adim >= 4 && (
              <div className="px-4 pt-4 space-y-2">
                <p className="flex items-start gap-2 rounded-lg bg-emerald-50 text-emerald-800 text-[11.5px] px-3 py-2 animate-[belir_.4s_ease-out]">
                  <ShieldCheck size={14} className="shrink-0 mt-px" /> Riskli madde işaretlenmedi
                </p>
                <p className="flex items-start gap-2 rounded-lg bg-amber-50 text-amber-900 text-[11.5px] px-3 py-2 animate-[belir_.5s_ease-out]">
                  <Sparkles size={14} className="shrink-0 mt-px" /> Kısa ön değerlendirme hazır. Tanı koymaz; nihai değerlendirme uzmana aittir.
                </p>
              </div>
            )}
          </div>
        )}
      </TelefonKasa>
      <style>{BELIR_CSS}</style>
    </div>
  )
}
