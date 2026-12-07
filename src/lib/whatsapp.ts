// Tüm WhatsApp mesajları sade (1 Aralık 2026, kullanıcı onayı): tek doğal cümle, hangi sayfadan yazıldığı dahil.
// Ziyaretçinin doldurduğu bilgiler varsa altında "• Ad: …" maddeleri (yedek e-posta bildirimi ve /api/talep bunları okur).
// Kalın başlık (*…*) kullanılmaz: mesaj form çıktısı gibi değil, insanın yazdığı gibi görünsün.
export const WHATSAPP_NO = '905355601936'

// Sunucuda hazırlanan genel bağlantıların metni; LeadTracker tıklamada bunu bulunulan sayfayı anan cümleye çevirir.
export const WA_GENEL = 'Merhaba, bilgi almak istiyorum.'
export const WA_GENEL_EN = 'Hello, I would like to get information about your services.'

// Sayfa başlığından kısa ad: "Beşiktaş SEO Ajansı – Ücretsiz Site Analizi | Ramses Dijital" → "Beşiktaş SEO Ajansı"
function sayfaAdi() {
  if (typeof document === 'undefined') return ''
  return document.title.split(' | ')[0].split(' – ')[0].split(' — ')[0].trim()
}

// Sayfanın konusu: "Beşiktaş SEO Ajansı" → "Beşiktaş SEO"; blogda yazı başlığı tırnak içinde.
// Ana sayfa, iletişim ve başlığı olmayan sayfalarda boş döner.
const KONU_EKLERI = /\s+(Ajansı|Ajansları|Hizmeti|Hizmetleri|Firması|Firmaları|Şirketi|Uzmanı)$/i
export function waKonu() {
  if (typeof window === 'undefined') return ''
  const yol = window.location.pathname
  const ad = sayfaAdi()
  if (!ad || yol === '/' || yol === '/iletisim' || ad.startsWith('Ramses')) return ''
  if (yol.startsWith('/blog/')) return `“${ad}”`
  return ad.replace(KONU_EKLERI, '').trim()
}

// "Merhaba," / "Merhaba, “Beşiktaş SEO Ajansı” sayfanızı gördüm," / "Merhaba, “…” yazınızı okudum,"
export function waSelam() {
  if (typeof window === 'undefined') return 'Merhaba,'
  const yol = window.location.pathname
  const ad = sayfaAdi()
  if (!ad || yol === '/' || yol === '/iletisim' || ad.startsWith('Ramses')) return 'Merhaba,'
  if (yol.startsWith('/blog/')) return `Merhaba, “${ad}” yazınızı okudum,`
  return `Merhaba, “${ad}” sayfanızı gördüm,`
}

// cumle küçük harfle başlar: waMesaj('ücretsiz ön görüşme yapmak istiyorum.') → "Merhaba, “…” sayfanızı gördüm, ücretsiz ön görüşme yapmak istiyorum."
// Genel "bilgi almak istiyorum." mesajı (7 Aralık 2026, kullanıcı kararı) sayfanın konusunu söyler:
// "Merhaba, Beşiktaş SEO konusunda bilgi almak istiyorum." / ana sayfada "Merhaba, hizmetleriniz hakkında bilgi almak istiyorum."
export function waMesaj(cumle: string, maddeler: (string | null | false | undefined)[] = []) {
  const dolu = maddeler.filter(Boolean)
  if (!dolu.length && cumle.trim() === 'bilgi almak istiyorum.') {
    const konu = waKonu()
    return konu ? `Merhaba, ${konu} konusunda bilgi almak istiyorum.` : 'Merhaba, hizmetleriniz hakkında bilgi almak istiyorum.'
  }
  // Madde yoksa sondaki ':' nokta olur (ör. boş formda "…görünmek istiyorum.")
  const ilk = `${waSelam()} ${dolu.length ? cumle : cumle.replace(/:$/, '.')}`
  return [ilk, ...dolu.map((m) => `• ${m}`)].join('\n')
}

export function waLink(metin: string) {
  return `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(metin)}`
}

// Yedek bildirim: ziyaretçi WhatsApp'ta "gönder"e basmasa da bilgiler işletme sahibine e-postayla ulaşır.
// Yalnızca ziyaretçinin doldurduğu bilgileri içeren (maddeli) mesajlar için gönderilir.
export function talepBildir(metin: string, kaynak: string) {
  if (typeof window === 'undefined' || !metin.includes('• ')) return
  const govde = JSON.stringify({ metin, kaynak, sayfa: window.location.pathname })
  try {
    if (navigator.sendBeacon?.('/api/talep', new Blob([govde], { type: 'text/plain' }))) return
  } catch {}
  fetch('/api/talep', { method: 'POST', body: govde, keepalive: true }).catch(() => {})
}

// WhatsApp'ı hazır mesajla açar ve yedek bildirimi gönderir.
export function whatsappAc(metin: string, kaynak: string) {
  talepBildir(metin, kaynak)
  window.open(waLink(metin), '_blank')
}
