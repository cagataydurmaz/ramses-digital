'use client'
import { CheckCheck, ShieldCheck } from 'lucide-react'
import TelefonKasa from './TelefonKasa'
import { useSiraliAdim, BELIR_CSS } from './useSiraliAdim'

// Ramak akışı (temsili, örnek veri): çalışan fotoğraf atar → bot 3 soru → kayıt no → "çözüldü" mesajı.
function Balon({ ben, children, gecikme = 0 }: { ben?: boolean; children: React.ReactNode; gecikme?: number }) {
  return (
    <div className={`flex ${ben ? 'justify-end' : 'justify-start'}`} style={{ animation: `belir .35s ease-out ${gecikme}s both` }}>
      <div className={`max-w-[84%] rounded-xl px-2.5 py-1.5 text-[12px] leading-snug shadow-sm text-[#111b21] ${ben ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-[#ffffff]'}`}>{children}</div>
    </div>
  )
}

export default function RamakTelefon() {
  const { ref, adim } = useSiraliAdim(4, 1700, 3200)

  return (
    <div ref={ref}>
      <TelefonKasa alt="Temsili gösterim, örnek veri">
        <div className="absolute inset-0 flex flex-col bg-[#efeae2]">
          <div className="flex items-center gap-2 bg-[#ffffff] px-3 pb-2 pt-8 shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-[#ffffff]"><ShieldCheck size={14} /></span>
            <div>
              <p className="text-[12.5px] font-semibold leading-tight text-[#111b21]">Ramak · Örnek Metal</p>
              <p className="text-[10px] text-[#667781]">İSG bildirim hattı</p>
            </div>
          </div>
          <div className="flex-1 space-y-2 overflow-hidden px-2.5 py-3">
            <Balon ben>
              <div className="mb-1 h-24 w-40 rounded-md" style={{ background: 'linear-gradient(160deg,#6b7280 0%,#374151 55%,#1f2937 100%)' }}>
                <div className="relative left-[18%] top-[52%] h-[30%] w-[58%] rounded-[50%] bg-[#0b0f14]/70 ring-2 ring-[#f6c343]/30" />
              </div>
              Pres 3’ün önünde yağ birikmiş, az kalsın kayıyordum.
              <span className="mt-0.5 flex justify-end"><CheckCheck size={12} className="text-[#53bdeb]" /></span>
            </Balon>
            {adim >= 1 && <Balon>Teşekkürler 🙏 Hangi bölümdesiniz?<span className="mt-1 block rounded-md bg-[#f0fdf4] px-2 py-1 text-center font-semibold text-[#00a884]">Pres hattı</span></Balon>}
            {adim >= 2 && <Balon>Kimse yaralandı mı?<span className="mt-1 block rounded-md bg-[#f0fdf4] px-2 py-1 text-center font-semibold text-[#00a884]">Hayır, kimse yaralanmadı</span></Balon>}
            {adim >= 3 && <Balon>Kaydınız alındı ✅ <b>No: RK-0142</b><br />İSG uzmanına iletildi.</Balon>}
            {adim >= 4 && (
              <Balon>
                <span className="font-semibold text-[#166534]">✅ RK-0142 çözüldü.</span>
                <br />Yağ temizlendi, sızdıran hortum değiştirildi. Teşekkürler!
              </Balon>
            )}
          </div>
        </div>
      </TelefonKasa>
      <style>{BELIR_CSS}</style>
    </div>
  )
}
