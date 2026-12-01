import { kanalVideolari, YENILEME_SN } from '@/lib/youtube'

// Kanalın videoları (RSS'ten), 6 saatte bir yenilenen statik yanıt. Şerit bileşeni ekrana yaklaşınca buradan okur.
export const revalidate = 21600

export async function GET() {
  const videolar = await kanalVideolari()
  return Response.json(videolar, { headers: { 'Cache-Control': `public, s-maxage=${YENILEME_SN}, stale-while-revalidate=86400` } })
}
