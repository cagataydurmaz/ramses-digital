'use client'

import { useEffect } from 'react'
import { trackEvent, trackLead } from '@/lib/tracking'
import { WHATSAPP_NO, talepBildir, waMesaj, waLink } from '@/lib/whatsapp'

// Sitedeki tüm WhatsApp, telefon ve e-posta bağlantılarını tek yerden ölçer.
export default function LeadTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a')
      let href = a?.getAttribute('href')
      if (!a || !href) return
      // Mevcut müşterinin destek mesajı (data-talep-degil) yeni talep değildir: Ads dönüşümü ve yedek bildirim yok, metne dokunulmaz.
      if (a.dataset.talepDegil !== undefined) {
        if (href.startsWith(`https://wa.me/${WHATSAPP_NO}`)) trackEvent('destek_whatsapp', { tur: a.dataset.talepDegil || 'destek' })
        return
      }
      // Sunucuda hazırlanan mesajlarda genel selam yerine ziyaretçinin bulunduğu sayfayı anan doğal selam kullanılır.
      if (href.startsWith(`https://wa.me/${WHATSAPP_NO}`)) {
        const eski = new URL(href).searchParams.get('text') || ''
        // Sunucuda "Merhaba, …" diye hazırlanan mesaja tıklamada bulunulan sayfa eklenir ("Merhaba, “X” sayfanızı gördüm, …").
        // Asıl metin data-wa-asil'de saklanır: kalıcı düğmede sayfa değişince önceki sayfanın adı kalmaz.
        // Zaten “…” ile bir sayfa/yazı anan mesajlara dokunulmaz.
        const asil = a.dataset.waAsil || eski
        if (asil.startsWith('Merhaba, ') && !asil.includes('“')) {
          a.dataset.waAsil = asil
          href = waLink(waMesaj(asil.slice('Merhaba, '.length)))
          a.setAttribute('href', href)
        }
      }
      // Yalnızca bizim numaramız talep sayılır (araçlarda ziyaretçinin kendi oluşturduğu linkler hariç).
      if (href.startsWith(`https://wa.me/${WHATSAPP_NO}`)) {
        trackLead('whatsapp')
        // Ziyaretçinin doldurduğu bilgiler içeren hazır mesajlar (teklif hesaplayıcı, Google önizleme vb.) yedek olarak iletilir.
        const metin = new URL(href).searchParams.get('text') || ''
        talepBildir(metin, 'WhatsApp bağlantısı')
      }
      else if (href.startsWith('tel:')) trackLead('telefon')
      else if (href.startsWith('mailto:')) trackEvent('eposta_tiklama')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
