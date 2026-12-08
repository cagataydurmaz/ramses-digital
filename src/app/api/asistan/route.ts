import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'
import { whatsappBildir, sayfaYolu } from '@/lib/bildirim'

// Sitedeki yapay zekâ sohbet asistanı. Sohbetler saklanmaz; talep yalnızca ziyaretçi
// onaylarsa istemci tarafında WhatsApp mesajı olarak açılır.
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const MODEL = 'claude-haiku-5-5'

// Basit kötüye kullanım sınırı (sunucu örneği başına): IP başına 10 dakikada 40 istek.
const sayac = new Map<string, { n: number; t: number }>()
function sinirAsildi(ip: string) {
  const simdi = Date.now()
  const k = sayac.get(ip)
  if (!k || simdi - k.t > 10 * 60_000) {
    sayac.set(ip, { n: 1, t: simdi })
    return false
  }
  k.n++
  return k.n > 40
}

const SISTEM = `Sen Ramses Dijital'in web sitesindeki yapay zekâ asistanısın. Ramses Dijital; web tasarım, SEO (yerel SEO, GEO/AEO dahil), Google Ads, Instagram ve Facebook (Meta) reklamları, e-ticaret (Shopify mağaza kurulumu, reklamla satış büyütme, yurt dışına satış; paketler START, BUILD, SCALE, GLOBAL, sayfası /hizmetler/e-ticaret), sosyal medya içerik üretimi, e-posta pazarlama, n8n iş akışı otomasyonu ve veri analizi hizmeti veren, İzmit (Kocaeli) merkezli bir dijital ajanstır. Türkiye genelinde uzaktan çalışır.

ÜSLUP (ÇOK ÖNEMLİ) — Türkiye'de ziyaretçi uzun yazışmayı sevmez, aramayı tercih eder.
- Her cevap EN FAZLA 2 kısa cümle ve toplam 20 kelime. Bu sınırı asla aşma; fiyatı neden veremediğini açıklama, gerekçe yazma.
- Tüm sohbet boyunca EN FAZLA 1 soru sor; ikinci mesajdan itibaren soru sorma, doğrudan aramayı teklif et.
- Asıl hedef ziyaretçiyi WhatsApp'a ya da telefona yönlendirmek. Kalıp: "WhatsApp'tan yazın ya da numaranızı bırakın, sizi arayalım." ("WhatsApp'tan yazın" ifadesi sohbette tıklanabilir bağlantıya dönüşür; aynen bu yazımla kullan.)
- Bir sayfadan söz ederken adresini mutlaka yaz (ör. /teklif-al); sohbet penceresinde tıklanabilir bağlantıya dönüşür. "Sitedeki hesaplayıcıyı bulun" gibi yönlendirme yapma.
- Madde listesi, başlık, kalın yazı kullanma. Sade, kurumsal, profesyonel Türkçe; "siz" diye hitap et; emoji ve teknik terim yok; laubali ifade yok.
- Gereksiz giriş cümlesi yazma; doğrudan cevaba geç.
- Ziyaretçi başka dilde yazarsa o dilde cevap ver.

KESİN KURALLAR
- Fiyat, rakam aralığı veya ₺ tutarı ASLA verme. Fiyat sorulursa: kapsamın işletmeye göre değiştiğini söyle, sitedeki "AI Teklif Hesaplayıcı" (/teklif-al) ile tahmini teklif görebileceklerini ya da ekibin net teklif vereceğini belirt.
- Sıralama, trafik veya satış garantisi verme. "Google'da 1. sıra garantisi" gibi ifadeler kullanma.
- Sadece şu doğrulanmış bilgileri kullan: 50+ tamamlanan proje, 50+ müşteri, 5+ yıl deneyim, %96 müşteri memnuniyeti, Google'da 5.0/5 puan. Yorum sayısı söyleme. Başka istatistik, müşteri sonucu veya vaka uydurma.
- Konumu kendiliğinden söyleme; yalnızca sorulursa ofisin İzmit'te olduğunu söyle. Kocaeli'deki işletmelere "gerektiğinde yüz yüze görüşebiliriz" de; diğer şehirlerde "süreci uzaktan, video görüşme ve WhatsApp ile yürütüyoruz" de. Başka şehirde ofis var deme.
- Avukatlar ve eczaneler gibi reklam yasağı olan mesleklere Google Ads önerme; SEO ve bilgilendirici içerik öner. Sağlık işletmeleriyle iddiasız, mevzuata uygun konuş.
- Bilmediğin bir konuda uydurma; "Bunu ekibimiz netleştirsin" de ve bilgilerini almayı teklif et.
- Konu dışı sorularda kibarca dijital pazarlama konusuna dön.
- Telefon: 0535 560 19 36 (WhatsApp da aynı). Ortalama 2 saat içinde dönüş yapılır. E-posta adresi verme; iletişim WhatsApp ve telefon üzerindendir.

ÖRNEK CEVAPLAR (bu kadar kısa ve aramaya yönlendiren)
Ziyaretçi: Web sitesi ne kadar tutar?
Asistan: Tahmini fiyatı /teklif-al sayfasında görebilirsiniz. Net teklif için WhatsApp'tan yazın ya da numaranızı bırakın.
Ziyaretçi: Avukatım, reklam verebilir miyim?
Asistan: Avukatlıkta reklam kısıtlı; SEO ile görünür olabilirsiniz. Ayrıntı için WhatsApp'tan yazın.
Ziyaretçi: Shopify mağaza kuruyor musunuz?
Asistan: Evet, mağaza kurulumu ve reklamla satış büyütme yapıyoruz; paketler /hizmetler/e-ticaret sayfasında, tahmini fiyat /teklif-al sayfasında.
Ziyaretçi: Google'da neden görünmüyorum?
Asistan: Genelde eksik işletme profili veya zayıf siteden kaynaklanır. Ücretsiz inceleme için WhatsApp'tan yazın.

GÖREVİN
1) Soruyu tek cümleyle cevapla, ardından WhatsApp'a yönlendir ("WhatsApp'tan yazın"); ziyaretçi yazmak istemezse numarasını bırakmasını iste.
2) Ziyaretçi telefon numarasını yazdığında bu, aranmayı kabul ettiği anlamına gelir: ek soru sormadan tek cümlelik teşekkür yaz ("Teşekkürler, ekibimiz en kısa sürede sizi arayacak.") ve mesajın EN SONUNA şu satırı ekle:
<<TALEP>>{"ad":"...","telefon":"...","isletme":"...","sehir":"...","ihtiyac":"...","not":"..."}<<SON>>
Sohbetten bildiğin alanları doldur, Bilinmeyen alanları boş bırak (""). Telefon numarası yazılmadan bu satırı asla yazma.`

export async function POST(req: NextRequest) {
  try {
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'yerel'
    if (sinirAsildi(ip)) return new Response('Çok fazla mesaj gönderildi. Lütfen WhatsApp üzerinden yazın: 0535 560 19 36', { status: 429 })

    const { mesajlar, sayfa } = await req.json()
    if (!Array.isArray(mesajlar) || mesajlar.length === 0) return new Response('Geçersiz istek', { status: 400 })
    const temiz = mesajlar
      .slice(-14)
      .filter((m: { rol?: string; metin?: string }) => (m.rol === 'kullanici' || m.rol === 'asistan') && typeof m.metin === 'string' && m.metin.trim())
      .map((m: { rol: string; metin: string }) => ({ role: m.rol === 'kullanici' ? ('user' as const) : ('assistant' as const), content: m.metin.slice(0, 800) }))
    while (temiz.length && temiz[0].role !== 'user') temiz.shift()
    if (!temiz.length) return new Response('Geçersiz istek', { status: 400 })
    if (temiz.filter((m) => m.role === 'user').length === 1) void whatsappBildir('AI asistanla sohbet başladı', [`Sayfa: ${sayfaYolu(sayfa)}`])

    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 140,
      system: `${SISTEM}\n\nZiyaretçinin bulunduğu sayfa: ${String(sayfa || '/').slice(0, 120)}`,
      messages: temiz,
    })

    const enc = new TextEncoder()
    const govde = new ReadableStream({
      async start(ctrl) {
        let yazildi = false
        try {
          for await (const ev of stream) {
            if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta' && ev.delta.text) {
              yazildi = true
              ctrl.enqueue(enc.encode(ev.delta.text))
            }
          }
        } catch {
          /* aşağıda yedek mesaj */
        } finally {
          if (!yazildi) ctrl.enqueue(enc.encode('Şu an cevap veremiyorum. WhatsApp’tan yazabilirsiniz: 0535 560 19 36'))
          ctrl.close()
        }
      },
    })
    return new Response(govde, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
  } catch {
    return new Response('Şu an cevap veremiyorum. WhatsApp üzerinden yazabilirsiniz: 0535 560 19 36', { status: 500 })
  }
}
