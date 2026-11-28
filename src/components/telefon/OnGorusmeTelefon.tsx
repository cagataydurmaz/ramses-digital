'use client'
import { AlarmClock, CircleHelp, FileText, Mail, Mic } from 'lucide-react'
import TelefonKasa from './TelefonKasa'
import { useSiraliAdim, BELIR_CSS } from './useSiraliAdim'

// ÖnGörüşme akışı (temsili, örnek veri):
// 0 müvekkil sesli anlatır → 1 kısa soru → 2 avukatın gelen kutusuna dosya düşer → 3 dosya açılır.
const DALGA_CSS = `@keyframes og-dalga{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}@keyframes og-nabiz{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.8);opacity:0}}`

function Ust({ etiket }: { etiket: string }) {
  return (
    <div className="bg-[#16264a] text-white pt-9 pb-3 px-4 flex items-center gap-2.5">
      <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-serif text-sm">Ö</span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-tight font-serif">Örnek Hukuk Bürosu</p>
        <p className="text-[10.5px] text-white/60">{etiket}</p>
      </div>
    </div>
  )
}

function Dalga() {
  return (
    <div className="flex items-center justify-center gap-[3px] h-9">
      {Array.from({ length: 22 }).map((_, i) => (
        <span key={i} className="w-[3px] h-9 rounded-full bg-red-500" style={{ animation: `og-dalga ${0.6 + (i % 5) * 0.12}s ease-in-out ${(i % 7) * 0.07}s infinite` }} />
      ))}
    </div>
  )
}

export default function OnGorusmeTelefon() {
  const { ref, adim } = useSiraliAdim(3, 2600, 3800)

  return (
    <div ref={ref}>
      <TelefonKasa alt="Temsili gösterim, örnek veri">
        {adim === 0 && (
          <div key="kayit" className="absolute inset-0 bg-[#f6f4ef] text-zinc-900 flex flex-col animate-[belir_.4s_ease-out]">
            <Ust etiket="Ön görüşme · müvekkil ekranı" />
            <div className="bg-red-600 text-white text-[11px] font-bold text-center py-1 tracking-wide">● KAYITTA · 01:24</div>
            <p className="text-center font-serif text-lg text-[#16264a] mt-5">Sizi dinliyoruz</p>
            <div className="relative mx-auto mt-4 w-20 h-20">
              <span className="absolute inset-0 rounded-full bg-red-500/30" style={{ animation: 'og-nabiz 1.6s ease-out infinite' }} />
              <span className="absolute inset-0 rounded-full bg-red-600 flex items-center justify-center">
                <span className="w-6 h-6 rounded bg-white" />
              </span>
            </div>
            <div className="mt-5"><Dalga /></div>
            <p className="text-center text-red-700 font-semibold text-sm mt-2">● Kaydediliyor</p>
            <div className="mx-4 mt-auto mb-5 rounded-xl bg-white ring-1 ring-[#e4dfd4] p-3 text-[11.5px] text-zinc-600 space-y-1">
              <p className="font-semibold text-[#a8834e] text-[10px] tracking-wider">ANLATIRKEN ŞUNLARA DEĞİNİN</p>
              <p>✓ Ne oldu, ne zaman oldu?</p>
              <p>✓ Maaşınız ne kadardı?</p>
              <p>✓ Elinizde hangi belgeler var?</p>
            </div>
          </div>
        )}

        {adim === 1 && (
          <div key="soru" className="absolute inset-0 bg-[#f6f4ef] text-zinc-900 flex flex-col animate-[belir_.4s_ease-out]">
            <Ust etiket="Ön görüşme · kısa soru" />
            <div className="px-5 pt-5">
              <div className="flex justify-between text-[11px] text-zinc-500">
                <span>Kısa soru 1 / 3</span>
                <span className="flex gap-1"><i className="w-5 h-1 rounded bg-[#16264a]" /><i className="w-5 h-1 rounded bg-[#e4dfd4]" /><i className="w-5 h-1 rounded bg-[#e4dfd4]" /></span>
              </div>
              <p className="font-serif text-xl leading-snug text-[#16264a] mt-4">Fesih bildirimi size ne zaman ulaştı?</p>
              <div className="flex justify-center mt-8">
                <span className="w-16 h-16 rounded-full bg-[#16264a] text-white flex items-center justify-center"><Mic size={26} /></span>
              </div>
              <p className="mt-6 ml-auto max-w-[200px] rounded-2xl bg-white ring-1 ring-[#e4dfd4] px-3 py-2 text-[13px] animate-[belir_.5s_ease-out_.8s_both]">“12 Kasım’da, sözlü olarak söylendi.”</p>
            </div>
          </div>
        )}

        {adim === 2 && (
          <div key="eposta" className="absolute inset-0 bg-[#f6f8fc] text-zinc-900 pt-9 flex flex-col animate-[belir_.4s_ease-out]">
            <div className="px-4 pb-3 flex items-center justify-between">
              <p className="text-lg font-semibold">Gelen kutusu</p>
              <span className="w-8 h-8 rounded-full bg-[#16264a] text-white text-sm font-semibold flex items-center justify-center">Av</span>
            </div>
            <div className="px-2 space-y-1.5">
              <div className="rounded-xl px-3 py-2.5 bg-white shadow-md ring-1 ring-[#e9dcc6] animate-[belir_.45s_ease-out]">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#e9dcc6] text-[#16264a] flex items-center justify-center shrink-0"><Mail size={14} /></span>
                  <p className="text-[13px] font-semibold truncate">ÖnGörüşme</p>
                  <span className="ml-auto w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                </div>
                <p className="text-[13px] mt-1 font-semibold truncate">Yeni dosya · Sözlü fesih, ödenmeyen ücret</p>
                <p className="text-[11.5px] text-gray-500 truncate">Acil · İşe iade süresi işliyor · 7 soru, 6 belge</p>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-xl px-3 py-3 bg-white/50 space-y-1.5">
                  <div className="h-2.5 w-24 rounded bg-zinc-200" />
                  <div className="h-2 w-40 rounded bg-zinc-200/80" />
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-zinc-500 mt-auto pb-4">Dosya e-postanıza geldi</p>
          </div>
        )}

        {adim === 3 && (
          <div key="dosya" className="absolute inset-0 bg-white text-zinc-900 pt-9 flex flex-col animate-[belir_.4s_ease-out]">
            <div className="px-4 pb-3 border-b border-zinc-100">
              <p className="text-[10.5px] font-semibold tracking-wider uppercase text-[#a8834e] flex items-center gap-1.5"><FileText size={12} /> Ön görüşme dosyası</p>
              <p className="text-[15px] font-bold mt-0.5 font-serif text-[#16264a]">Sözlü fesih ve ödenmeyen iki aylık ücret</p>
              <div className="flex gap-1.5 mt-1.5 text-[10.5px]">
                <span className="rounded-full bg-red-600 text-white px-2 py-0.5 font-semibold">Acil</span>
                <span className="rounded-full bg-[#16264a]/10 text-[#16264a] px-2 py-0.5">İş hukuku</span>
              </div>
            </div>
            <div className="px-3 pt-3 space-y-2.5">
              <div className="rounded-xl bg-red-50 ring-1 ring-red-200 p-2.5 animate-[belir_.4s_ease-out]">
                <div className="flex justify-between items-center gap-2">
                  <p className="text-[12px] font-semibold flex items-center gap-1"><AlarmClock size={13} className="text-red-600" /> İşe iade: arabulucu</p>
                  <span className="rounded-full bg-red-600 text-white text-[10px] px-2 py-0.5 font-semibold">16 gün kaldı</span>
                </div>
                <p className="text-[10.5px] text-zinc-600 mt-0.5">Tahmini · İş K. m. 20/1</p>
              </div>
              <div className="rounded-xl ring-1 ring-zinc-200 p-2.5 animate-[belir_.4s_ease-out_.25s_both]">
                <p className="text-[12px] font-semibold flex items-center gap-1 text-[#16264a]"><CircleHelp size={13} className="text-[#a8834e]" /> Müvekkile sorulacaklar</p>
                <ol className="mt-1.5 space-y-1 text-[11.5px] text-zinc-700 list-decimal pl-4">
                  <li>Brüt ücret ve bankaya yatan tutar?</li>
                  <li>Yemek, yol, prim gibi ek ödemeler?</li>
                  <li>SGK işten çıkış kodu nedir?</li>
                </ol>
              </div>
              <div className="rounded-xl ring-1 ring-zinc-200 p-2.5 animate-[belir_.4s_ease-out_.5s_both]">
                <p className="text-[12px] font-semibold text-[#16264a]">İstenecek belgeler</p>
                <p className="text-[11.5px] text-zinc-600 mt-1">Bordrolar · Banka dökümü · SGK hizmet dökümü · WhatsApp yazışmaları</p>
              </div>
            </div>
          </div>
        )}
      </TelefonKasa>
      <style>{BELIR_CSS + DALGA_CSS}</style>
    </div>
  )
}
