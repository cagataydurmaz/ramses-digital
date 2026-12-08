'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, MessageCircle, Clock } from 'lucide-react'
import { trackLead } from '@/lib/tracking'
import { waMesaj, whatsappAc } from '@/lib/whatsapp'
import { ETICARET_GRUPLARI as GRUPLAR } from '@/lib/eticaretPaketleri'

// Paket listesi src/lib/eticaretPaketleri.ts'te (teklif hesaplayıcı da kullanır). Fiyat yazılmaz (site kuralı);
// her kartta "Bu paketin fiyatını öğrenin" → WhatsApp'a paket adıyla hazır mesaj.

function fiyatSor(paket: string) {
  trackLead('whatsapp_form')
  whatsappAc(waMesaj(`e-ticaret için ${paket} paketinin fiyatını öğrenmek istiyorum.`), 'E-ticaret paketi')
}

export default function EticaretPaketleri() {
  const [secili, setSecili] = useState('scale')
  const grup = GRUPLAR.find((g) => g.id === secili)!
  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-1.5 sm:gap-2" role="tablist">
        {GRUPLAR.map((g) => (
          <button key={g.id} type="button" role="tab" aria-selected={g.id === secili} onClick={() => setSecili(g.id)}
            className={`rounded-full border px-3 sm:px-5 py-2 sm:py-2.5 text-[13px] sm:text-sm font-bold transition-colors ${g.id === secili ? 'border-[#047857] bg-[#047857] text-[#ffffff]' : 'border-white/15 text-zinc-300 hover:border-[#047857]'}`}>
            {g.ad}
          </button>
        ))}
      </div>
      <p className="-mt-4 mb-8 text-center text-sm font-semibold text-[#047857]">{grup.aciklama}</p>
      <div className={`grid gap-4 md:gap-5 ${grup.paketler.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-2xl mx-auto'}`}>
        {grup.paketler.map((p) => (
          <div key={p.ad} className={`relative flex flex-col rounded-2xl border p-4 sm:p-6 ${p.one ? 'border-[#059669] ring-2 ring-[#34d399]/40 bg-[#0D1225]' : 'border-white/[0.08] bg-[#0D1225]'}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
              <h3 className="text-lg sm:text-xl font-extrabold text-white">{p.ad}</h3>
              <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${p.one ? 'bg-[#FDE047] text-[#0F1B2D]' : 'bg-[#d1fae5] text-[#065f46]'}`}>{p.etiket}</span>
            </div>
            <p className="mb-3 text-sm leading-relaxed text-zinc-400">{p.ozet}</p>
            <p className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]"><Clock size={13} />{p.sure}</p>
            <ul className="mb-2 space-y-2">
              {p.dahil.slice(0, 6).map((d) => <li key={d} className="flex items-start gap-2 text-sm text-zinc-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />{d}</li>)}
            </ul>
            {p.dahil.length > 6 && (
              <details className="mb-4 group">
                <summary className="cursor-pointer list-none text-sm font-semibold text-[#047857] group-open:hidden">+ {p.dahil.length - 6} kalem daha</summary>
                <ul className="space-y-2">
                  {p.dahil.slice(6).map((d) => <li key={d} className="flex items-start gap-2 text-sm text-zinc-300"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />{d}</li>)}
                </ul>
              </details>
            )}
            {p.haric && (
              <ul className="mb-5 space-y-1.5 border-t border-white/[0.06] pt-3">
                {p.haric.map((d) => <li key={d} className="flex items-start gap-2 text-xs text-zinc-500"><XCircle size={13} className="mt-0.5 shrink-0" />{d} dahil değil</li>)}
              </ul>
            )}
            <button type="button" onClick={() => fiyatSor(p.ad)}
              className={`mt-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors ${p.one ? 'bg-[#FDE047] text-[#0F1B2D] hover:bg-[#facc15]' : 'bg-[#047857] text-[#ffffff] hover:bg-[#065f46]'}`}>
              <MessageCircle size={16} /> Bu paketin fiyatını öğrenin
            </button>
          </div>
        ))}
      </div>
      {(secili === 'scale' || secili === 'global') && (
        <p className="mt-5 text-center text-sm text-zinc-400">Birden fazla ürün mü var? Her ek ürün için 3 başlangıç kreatifi dahil ek ürün seçeneği eklenebilir.</p>
      )}
      <p className="mt-2 text-center text-xs text-zinc-500">Reklam bütçesi paketlere dahil değildir; doğrudan reklam platformuna, sizin kartınızdan ödenir.</p>
    </div>
  )
}
