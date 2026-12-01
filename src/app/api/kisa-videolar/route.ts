import { kisaVideolar } from '@/lib/reels'
import { YENILEME_SN } from '@/lib/youtube'

// Yayımlanmış Reels'ler (kancalı kapak + YouTube'da açıksa kimliği), saatte bir yenilenir. Şerit ekrana yaklaşınca okur.
export const revalidate = 3600

export async function GET() {
  const videolar = await kisaVideolar()
  return Response.json(videolar, { headers: { 'Cache-Control': `public, max-age=0, s-maxage=${YENILEME_SN}, stale-while-revalidate=86400` } })
}
