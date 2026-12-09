'use client'
import { useRef, useState } from 'react'
import Link from 'next/link'
import { trackEvent } from '@/lib/tracking'
import { waLink, waMesaj } from '@/lib/whatsapp'

// Elle tekrarlanan işlerin zaman ve maliyet hesabı. Tamamen tarayıcıda çalışır, hiçbir şey kaydedilmez.
// Yüzdelik "tasarruf" vaadi yok: yalnızca kullanıcının girdiği saatler ve maliyetle hesap yapılır.
const HAFTA_AY = 52 / 12 // ayda ortalama 4,33 hafta
const TAM_ZAMANLI_AY = 45 * HAFTA_AY // haftada 45 saat çalışan birinin aylık saati (~195)

const ISLER = [
  { id: 'veri', ad: 'Excel’e veya programa elle veri girmek', cozum: 'Formlar ve programlar arasındaki veri aktarımı otomatik yapılabilir.' },
  { id: 'mesaj', ad: 'Müşterilere aynı soruların cevabını yazmak', cozum: 'Sık sorulara WhatsApp’ta ve sitede otomatik cevap verilebilir.' },
  { id: 'hatirlatma', ad: 'Randevu, ödeme ve teslim hatırlatmaları', cozum: 'Hatırlatmalar zamanı gelince kendiliğinden gönderilebilir.' },
  { id: 'teklif', ad: 'Teklif, fatura veya sözleşme hazırlamak', cozum: 'Şablondan otomatik taslak çıkar; siz yalnızca kontrol edersiniz.' },
  { id: 'rapor', ad: 'Haftalık / aylık rapor hazırlamak', cozum: 'Veriler tek panoda toplanır, rapor kendiliğinden hazırlanır.' },
  { id: 'onay', ad: 'Onay istemek ve takip etmek', cozum: 'Onaylar tek tıkla verilir; kimin ne zaman onayladığı kayıtlı kalır.' },
  { id: 'belge', ad: 'Belge ve dosya aramak', cozum: 'Belgeler tek yerde toplanır, aranınca hemen bulunur.' },
]

const fmt = (n: number, d = 0) => n.toLocaleString('tr-TR', { maximumFractionDigits: d, minimumFractionDigits: d })
const sayi = (s: string) => { const n = parseFloat(s.replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0 }

export default function ZamanKaybiAraci() {
  const [saat, setSaat] = useState<Record<string, string>>({})
  const [maliyet, setMaliyet] = useState('')
  const izlendi = useRef(false)
  const izle = () => { if (!izlendi.current) { izlendi.current = true; trackEvent('arac_kullanildi', { arac: 'zaman-kaybi-hesaplayici' }) } }

  const satirlar = ISLER.map((i) => ({ ...i, h: Math.min(sayi(saat[i.id] ?? ''), 500) }))
  const haftalik = satirlar.reduce((s, i) => s + i.h, 0)
  const aylik = haftalik * HAFTA_AY
  const yillik = haftalik * 52
  const aylikMaliyet = sayi(maliyet)
  const saatlik = aylikMaliyet / TAM_ZAMANLI_AY
  const kisi = aylik / TAM_ZAMANLI_AY
  const enCok = satirlar.filter((i) => i.h > 0).sort((a, b) => b.h - a.h).slice(0, 3)
  const girdi = 'w-full bg-[#080D18] border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500'

  const mesaj = waMesaj('hesaplamayı yaptım, otomasyonla neleri azaltabileceğimizi konuşmak istiyorum:', [
    `Elle yapılan işler: haftada ${fmt(haftalik, 1)} saat (ayda yaklaşık ${fmt(aylik)} saat)`,
    enCok[0] && `En çok vakit alan: ${enCok.map((i) => i.ad).join(', ')}`,
  ])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold mb-1">1. Ekip olarak haftada kaç saat?</h2>
        <p className="text-zinc-500 text-xs mb-4">Her iş için ekibin toplam haftalık saatini tahmin edin (ör. 2 kişi günde yarım saat = haftada 5 saat). Yapmadığınız işleri boş bırakın.</p>
        <div className="space-y-2.5">
          {ISLER.map((i) => (
            <div key={i.id} className="flex items-center gap-3">
              <label htmlFor={`z-${i.id}`} className="flex-1 text-zinc-300 text-sm leading-snug">{i.ad}</label>
              <div className="relative w-28 shrink-0">
                <input id={`z-${i.id}`} inputMode="decimal" placeholder="0" value={saat[i.id] ?? ''}
                  onChange={(e) => { setSaat({ ...saat, [i.id]: e.target.value }); izle() }} className={`${girdi} pr-14 text-right`} />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 text-xs pointer-events-none">saat</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-white text-lg font-bold mb-1">2. Bir çalışanın aylık maliyeti (isteğe bağlı)</h2>
        <p className="text-zinc-500 text-xs mb-3">Maaş, SGK ve yan haklar dahil toplam. Girmezseniz yalnızca saat hesaplanır.</p>
        <div className="relative max-w-xs">
          <input id="z-maliyet" aria-label="Bir çalışanın aylık toplam maliyeti (₺)" inputMode="decimal" placeholder="kendi rakamınız" value={maliyet}
            onChange={(e) => { setMaliyet(e.target.value); izle() }} className={`${girdi} pr-10`} />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none">₺</span>
        </div>
      </div>

      <div aria-live="polite">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { l: 'Haftada', v: haftalik ? `${fmt(haftalik, 1)} saat` : '—' },
            { l: 'Ayda', v: haftalik ? `${fmt(aylik)} saat` : '—' },
            { l: 'Yılda', v: haftalik ? `${fmt(yillik)} saat` : '—' },
            { l: 'Tam zamanlı karşılığı', v: haftalik ? `${fmt(kisi, 1)} kişi` : '—' },
          ].map(({ l, v }) => (
            <div key={l} className="text-center bg-white/[0.03] border border-white/[0.06] rounded-xl p-4">
              <p className="text-xl sm:text-2xl font-bold text-white mb-1">{v}</p>
              <p className="text-zinc-500 text-xs">{l}</p>
            </div>
          ))}
        </div>
        {haftalik > 0 && aylikMaliyet > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="text-center rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
              <p className="text-xl sm:text-2xl font-bold text-amber-300 mb-1">₺{fmt(aylik * saatlik)}</p>
              <p className="text-zinc-500 text-xs">Aylık maliyeti</p>
            </div>
            <div className="text-center rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
              <p className="text-xl sm:text-2xl font-bold text-amber-300 mb-1">₺{fmt(yillik * saatlik)}</p>
              <p className="text-zinc-500 text-xs">Yıllık maliyeti</p>
            </div>
          </div>
        )}
      </div>

      {enCok.length > 0 && (
        <div className="rounded-xl border border-blue-500/25 bg-blue-500/[0.06] px-5 py-4">
          <h3 className="text-white font-semibold mb-3">Otomasyona ilk adaylar</h3>
          <ol className="space-y-2.5">
            {enCok.map((i, n) => (
              <li key={i.id} className="text-sm leading-relaxed">
                <span className="text-white font-medium">{n + 1}. {i.ad}</span> <span className="text-zinc-500">· haftada {fmt(i.h, 1)} saat</span>
                <span className="block text-zinc-400">{i.cozum}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {haftalik > 0 && (
        <div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={waLink(mesaj)} target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-5 py-3 transition-colors">
              Sonucu WhatsApp’tan gönder
            </a>
            <Link href="/araclar/yapay-zeka-hazirlik-testi" className="inline-flex items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:text-white px-5 py-3 text-sm">
              Yapay zekâ hazırlık testini çöz
            </Link>
          </div>
          <p className="text-zinc-500 text-xs mt-3">Ortalama 2 saat içinde dönüş yapıyoruz.</p>
        </div>
      )}

      <p className="text-zinc-500 text-xs">Hesap: ay = 4,33 hafta; tam zamanlı çalışan = haftada 45 saat (ayda ~195 saat); saatlik maliyet = aylık maliyet ÷ 195. Sonuç sizin tahminlerinize dayanır; otomasyonla ne kadarının azalacağı işe göre değişir.</p>
    </div>
  )
}
