import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'
import { whatsappBildir } from '@/lib/bildirim'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request: NextRequest) {
  try {
    const { businessType, businessSize, services, websiteUrl } = await request.json()
    void whatsappBildir('Teklif hesaplayıcı kullanıldı', [
      `İşletme: ${String(businessType || '-').slice(0, 60)}${businessSize ? ` (${String(businessSize).slice(0, 40)})` : ''}`,
      `Hizmetler: ${Array.isArray(services) ? services.join(', ').slice(0, 200) : '-'}`,
      websiteUrl ? `Site: ${String(websiteUrl).slice(0, 100)}` : 'Site: belirtilmedi',
    ])

    const servicesList = services.join(', ')
    const urlInfo = websiteUrl ? `Web sitesi: ${websiteUrl}` : 'Web sitesi belirtilmedi'
    const sizeInfo = businessSize ? `\n- İşletme Büyüklüğü: ${businessSize}` : ''

    const stream = client.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 800,
      messages: [
        {
          role: 'user',
          content: `Sen Ramses Dijital'in uzman dijital pazarlama danışmanısın. Aşağıdaki bilgilere göre müşteriye özel, KISA bir strateji önerisi hazırla.

Müşteri Bilgileri:
- İşletme Tipi: ${businessType}${sizeInfo}
- İstenen Hizmetler: ${servicesList}
- ${urlInfo}

Lütfen aşağıdaki formatta, KISA ve öz Türkçe bir öneri hazırla (toplam 120-150 kelimeyi geçme):

## Önerilen Paket

[Pakete bir isim ver (hizmetlerde Başlangıç/Profesyonel/Kurumsal Paket ya da E-Ticaret START, BUILD, SCALE, GLOBAL gibi bir paket adı yazıyorsa o adı kullan), tek cümlede neden uygun olduğunu açıkla]

## Beklenen Sonuçlar

[En fazla 3 madde, her biri tek satır, nitel ifadelerle (örn. "organik trafikte belirgin artış")]

## İlk Adım

[Tek cümlede en kritik aksiyon]

ÖNEMLİ KURALLAR:
- SEO seçildiyse önerinde Google Haritalar, Apple/Yandex/Bing haritaları ve yapay zekâ asistanlarında görünürlüğe de değin; teknik terim (pSEO, schema vb.) kullanma.
- Yanıtta HİÇBİR ŞEKİLDE fiyat, tutar, TL, ₺ veya sayısal yüzde/oran verme.
- Kesin fiyat ve paket detaylarının WhatsApp'ta netleştirileceğini son cümlede belirt.
- Emoji kullanma. Samimi, profesyonel ol ama laf kalabalığı yapma — direkt ve kısa yaz. Türkçe yaz.`,
        },
      ],
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              controller.enqueue(encoder.encode(event.delta.text))
            }
          }
          controller.close()
        } catch {
          controller.close()
        }
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('Quote API error:', error)
    return new Response('Bir hata oluştu.', { status: 500 })
  }
}
