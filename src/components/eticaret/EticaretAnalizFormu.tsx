'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { trackLead } from '@/lib/tracking'
import { waMesaj, whatsappAc } from '@/lib/whatsapp'

// Ücretsiz e-ticaret analizi formu: bilgiler WhatsApp'ta hazır mesaj olarak açılır (site kuralı: formlar WhatsApp'a gider).
const KANALLAR = ['Instagram', 'Shopify', 'Trendyol', 'Shopier', 'Etsy', 'Diğer', 'Henüz satış yapmıyorum']
const BUTCE = ['40.000 TL altı', '40.000 – 80.000 TL', '80.000 – 160.000 TL', '160.000 TL ve üzeri', 'Henüz netleştirmedim']
const alan = 'w-full bg-[#111827] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/60 text-sm'
const etiket = 'text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2 block'

export default function EticaretAnalizFormu() {
  const [f, setF] = useState({ ad: '', tel: '', urun: '', siparis: '', reklam: '', sorun: '', butce: '', hesap: '' })
  const [kanal, setKanal] = useState<string[]>([])
  const [dokundu, setDokundu] = useState(false)
  const g = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value })
  const gecerli = f.ad.trim() && f.tel.trim() && f.urun.trim()

  const gonder = () => {
    setDokundu(true)
    if (!gecerli) return
    const metin = waMesaj('ücretsiz e-ticaret analizi istiyorum:', [
      `Ad: ${f.ad}`, `Telefon: ${f.tel}`, `Ürün: ${f.urun}`,
      kanal.length > 0 && `Satış kanalları: ${kanal.join(', ')}`,
      f.siparis && `Aylık sipariş: ${f.siparis}`, f.reklam && `Reklam durumu: ${f.reklam}`,
      f.sorun && `Çözmek istediğim: ${f.sorun}`, f.butce && `Aylık bütçe: ${f.butce}`, f.hesap && `Site / Instagram: ${f.hesap}`,
    ])
    trackLead('whatsapp_form')
    whatsappAc(metin, 'E-ticaret analizi')
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-500/25 bg-[#0D1225] p-5 sm:p-8 md:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={etiket}>Ad Soyad *</label><input className={alan} value={f.ad} onChange={g('ad')} placeholder="Adınız Soyadınız" />{dokundu && !f.ad.trim() && <p className="mt-1 text-xs text-red-400">Gerekli</p>}</div>
        <div><label className={etiket}>Telefon / WhatsApp *</label><input type="tel" className={alan} value={f.tel} onChange={g('tel')} placeholder="+90 5xx xxx xx xx" />{dokundu && !f.tel.trim() && <p className="mt-1 text-xs text-red-400">Gerekli</p>}</div>
      </div>
      <div className="mt-4"><label className={etiket}>Ne satıyorsunuz? *</label><input className={alan} value={f.urun} onChange={g('urun')} placeholder="Örn. el yapımı takı, kozmetik, ev tekstili" />{dokundu && !f.urun.trim() && <p className="mt-1 text-xs text-red-400">Gerekli</p>}</div>
      <div className="mt-4">
        <label className={etiket}>Nerede satıyorsunuz?</label>
        <div className="flex flex-wrap gap-2">
          {KANALLAR.map((k) => {
            const s = kanal.includes(k)
            return <button key={k} type="button" onClick={() => setKanal(s ? kanal.filter((x) => x !== k) : [...kanal, k])}
              className={`rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${s ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300' : 'border-white/[0.1] text-zinc-400 hover:border-white/25'}`}>{k}</button>
          })}
        </div>
      </div>
      <details className="mt-4 group">
        <summary className="cursor-pointer text-sm font-semibold text-emerald-400">Daha iyi analiz için birkaç bilgi daha (isteğe bağlı)</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label className={etiket}>Aylık sipariş sayısı</label><input className={alan} value={f.siparis} onChange={g('siparis')} placeholder="Örn. 30" /></div>
          <div><label className={etiket}>Reklam veriyor musunuz?</label><select className={alan} value={f.reklam} onChange={g('reklam')}><option value="">Seçin</option><option>Evet, düzenli</option><option>Ara sıra</option><option>Hayır</option></select></div>
          <div><label className={etiket}>Aylık yatırım bütçesi</label><select className={alan} value={f.butce} onChange={g('butce')}><option value="">Seçin</option>{BUTCE.map((b) => <option key={b}>{b}</option>)}</select></div>
          <div><label className={etiket}>Site ya da Instagram</label><input className={alan} value={f.hesap} onChange={g('hesap')} placeholder="ornek.com ya da @hesap" /></div>
          <div className="sm:col-span-2"><label className={etiket}>Çözmek istediğiniz sorun</label><textarea rows={3} className={alan} value={f.sorun} onChange={g('sorun')} placeholder="Örn. reklam veriyorum ama satış gelmiyor" /></div>
        </div>
      </details>
      <button type="button" onClick={gonder} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FDE047] px-6 py-4 text-base font-extrabold text-[#0F1B2D] hover:bg-[#facc15]">
        <Send size={17} /> Ücretsiz analizimi başlat
      </button>
      <p className="mt-3 text-center text-xs text-zinc-500">Analiz ücretsizdir, satın alma zorunluluğu yoktur. Ortalama 2 saat içinde dönüş yapıyoruz.</p>
    </div>
  )
}
