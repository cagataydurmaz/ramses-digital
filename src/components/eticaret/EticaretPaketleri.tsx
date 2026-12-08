'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, MessageCircle, Clock } from 'lucide-react'
import { trackLead } from '@/lib/tracking'
import { waMesaj, whatsappAc } from '@/lib/whatsapp'

// E-ticaret paketleri (8 Aralık 2026, kullanıcı kararı: tek marka Ramses). Fiyat yazılmaz (site kuralı);
// her kartta "Bu paketin fiyatını öğrenin" → WhatsApp'a paket adıyla hazır mesaj.
type Paket = { ad: string; etiket: string; ozet: string; sure: string; dahil: string[]; haric?: string[]; one?: boolean }
type Grup = { id: string; ad: string; aciklama: string; paketler: Paket[] }

const SCALE_DAHIL = ['Mevcut mağaza, rakip ve pazar analizi', 'Ürün sayfası ve dönüşüm (CRO) düzenlemesi', 'Fiyat ve teklif kurgusu', 'Instagram ve Facebook reklam stratejisi ve kurulumu', '3 başlangıç reklam kreatifi (video/görsel)', 'Reklam testleri, yönetimi ve optimizasyonu', 'Performans takibi ve raporlama']
const GLOBAL_DAHIL = ['Hedef ülke ve pazar araştırması', 'Ülkeye göre konumlandırma ve fiyatlama', 'Shopify’da çok dilli, çok para birimli mağaza yapısı', 'Uluslararası ödeme ve kargo kurulumu', 'Yurt dışı müşteriye göre dönüşüm (CRO) düzenlemesi', 'Instagram ve Facebook reklam kurulumu, 3 başlangıç kreatifi', 'Reklam testleri ve yönetimi']

const GRUPLAR: Grup[] = [
  { id: 'start', ad: 'START', aciklama: 'Satışa başlamadan önce doğru yol haritası', paketler: [
    { ad: 'START', etiket: 'Strateji', ozet: 'Ürününüz, pazarınız ve rakipleriniz incelenir; 30 günlük net bir yol haritası çıkar.', sure: 'Tek seferlik · 30 günlük plan',
      dahil: ['Ön analiz formu', 'Pazar ve rakip araştırması', 'Ürün ve iş modeli değerlendirmesi', 'Fiyat, teklif ve konumlandırma önerisi', 'Satış kanalı ve bütçe planı', '30 günlük yol haritası (15–25 sayfa rapor)', '45–60 dakikalık birebir görüşme', '7 gün soru-cevap takibi'],
      haric: ['Mağaza kurulumu', 'Reklam yönetimi', 'Kreatif üretimi'] },
  ] },
  { id: 'build', ad: 'BUILD', aciklama: 'Satışa hazır, mobil öncelikli Shopify mağazası', paketler: [
    { ad: 'BUILD', etiket: 'Mağaza kurulumu', ozet: 'Markanıza uygun, telefonda hızlı ve satış odaklı Shopify mağazası; ödeme ve kargo dahil hazır teslim.', sure: 'Tek seferlik',
      dahil: ['Marka görsel dili', 'Shopify mağaza kurulumu ve mobil tasarım', 'Ürün sayfaları ve satış sayfası yapısı', 'Fiyat ve paket yapısı', 'Dönüşüm (CRO) düzenlemeleri', 'Alan adı, ödeme ve kargo kurulumu', 'WhatsApp ve temel entegrasyonlar', 'Site görselleri ve temel ürün kreatifleri'],
      haric: ['Reklam yönetimi', 'Sürekli kreatif üretimi', 'Sürekli optimizasyon'] },
  ] },
  { id: 'scale', ad: 'SCALE', aciklama: 'Satan bir ürünü reklamla büyütmek', paketler: [
    { ad: 'SCALE Setup', etiket: 'Tek proje', ozet: 'Bir ürün için satış sistemi kurulur ve reklamlar başlatılır. Satış başına ücret yok.', sure: 'Tek proje · 1 ürün', dahil: SCALE_DAHIL, haric: ['Sonraki aylarda yeni kreatif üretimi', 'Teklif testleri', 'Ürün sayfası geliştirmeleri'] },
    { ad: 'SCALE Pro', etiket: 'En kapsamlı', ozet: 'Kurulumun üstüne 6 ay boyunca reklam yönetimi, yeni kreatifler ve sürekli iyileştirme. Satış başına ücret yok.', sure: '6 ay · aylık', one: true,
      dahil: [...SCALE_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Teklif testleri ve ürün sayfası geliştirmeleri', '6 ay takip ve raporlama'] },
    { ad: 'SCALE Grow', etiket: 'Satışa ortak model', ozet: 'Pro ile aynı kapsam; daha düşük aylık ücret + gerçekleşen satış başına küçük bir pay.', sure: '6 ay · aylık + satış başı pay',
      dahil: [...SCALE_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Teklif testleri ve ürün sayfası geliştirmeleri', '6 ay takip ve raporlama'] },
  ] },
  { id: 'global', ad: 'GLOBAL', aciklama: 'Ürününüzü yurt dışına satmak', paketler: [
    { ad: 'GLOBAL Setup', etiket: 'Tek proje', ozet: 'Hedef ülkeye göre mağaza, ödeme, kargo ve reklam altyapısı kurulur. Satış başına ücret yok.', sure: 'Tek proje', dahil: GLOBAL_DAHIL, haric: ['Sonraki aylarda yeni kreatif ve ülke testleri'] },
    { ad: 'GLOBAL Pro', etiket: 'En kapsamlı', ozet: 'Kurulumun üstüne 6 ay reklam yönetimi, ülke ve kreatif testleri, sürekli iyileştirme.', sure: '6 ay · aylık', one: true,
      dahil: [...GLOBAL_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Ülke ve kreatif testleri', 'Sürekli dönüşüm iyileştirmesi', '6 ay takip ve raporlama'] },
    { ad: 'GLOBAL Grow', etiket: 'Satışa ortak model', ozet: 'Pro ile aynı kapsam; daha düşük aylık ücret + gerçekleşen satış başına küçük bir pay.', sure: '6 ay · aylık + satış başı pay',
      dahil: [...GLOBAL_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Ülke ve kreatif testleri', 'Sürekli dönüşüm iyileştirmesi', '6 ay takip ve raporlama'] },
  ] },
]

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
