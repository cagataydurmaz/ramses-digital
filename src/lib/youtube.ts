// Ramses Dijital YouTube kanalının (@RamsesDijital) videoları — kanalın herkese açık RSS akışından okunur.
// Yeni yüklenen her video sitede kendiliğinden görünür (6 saatte bir yenilenir); video dosyası sitede barındırılmaz,
// oynatma YouTube'dan (çerezsiz alan adı) yapılır, kareler i.ytimg.com'dan gelir. Kullanıcı kararı 1 Aralık 2026.
export const YT_KANAL_ID = 'UC7z5VGf4UfRq3cnKveJgSLA'
export const YT_KANAL_URL = 'https://www.youtube.com/@RamsesDijital'
export const YENILEME_SN = 3600

// Sitedeki kısa video kartı (lib/reels.ts): kancalı kapak + oynatma bilgisi
export type KisaVideo = {
  anahtar: string
  baslik: string
  kapak: string
  yt?: string // YouTube'da herkese açıksa: sitede oynar
  ig?: string // Instagram Reels kısa kodu
  konular: string[]
  tarih: string
}
// Oynatıcıya giden en küçük bilgi
export type Oynatilan = { id: string; baslik: string; shorts: boolean }

export type KanalVideo = {
  id: string
  baslik: string
  tarih: string // ISO
  shorts: boolean
  konular: string[]
}

// Başlıktaki kelimelere göre konu etiketi (sektör sayfaları ve /videolar süzgeci için)
const KONULAR: [string, RegExp][] = [
  ['guzellik', /güzellik|salon|cilt|lazer|epilasyon|manikür|kuaför/i],
  ['dis', /diş|klinik|hasta|zirkonyum|implant/i],
  ['sac-ekimi', /saç ekim/i],
  ['emlak', /emlak|gayrimenkul|ilan/i],
  ['seo', /seo|google'?da|search console|arama|başlı/i],
  ['google-ads', /reklam|google ads|sponsorlu|bütçe/i],
  ['harita', /harita|işletme profili|yorum/i],
  ['web', /web sitesi|site|sayfa/i],
  ['sosyal', /instagram|sosyal medya|reels|whatsapp/i],
  ['yapay-zeka', /yapay zek|chatgpt|gemini/i],
]
export const KONU_ADLARI: Record<string, string> = {
  guzellik: 'Güzellik merkezi',
  dis: 'Diş kliniği',
  'sac-ekimi': 'Saç ekimi',
  emlak: 'Emlak',
  seo: 'SEO',
  'google-ads': 'Reklam',
  harita: 'Google Haritalar',
  web: 'Web sitesi',
  sosyal: 'Sosyal medya',
  'yapay-zeka': 'Yapay zekâ',
}

const coz = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, '’').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')

export async function kanalVideolari(): Promise<KanalVideo[]> {
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT_KANAL_ID}`, { next: { revalidate: YENILEME_SN } })
    if (!r.ok) return []
    const xml = await r.text()
    return xml
      .split('<entry>')
      .slice(1)
      .map((g) => {
        const id = g.match(/<yt:videoId>([^<]+)/)?.[1] ?? ''
        const ham = coz(g.match(/<title>([^<]+)/)?.[1] ?? '')
        const baslik = ham.replace(/#shorts/gi, '').replace(/\s{2,}/g, ' ').trim()
        const shorts = /\/shorts\//.test(g) || /#shorts/i.test(ham)
        return {
          id,
          baslik,
          tarih: g.match(/<published>([^<]+)/)?.[1] ?? '',
          shorts,
          konular: KONULAR.filter(([, re]) => re.test(baslik)).map(([k]) => k),
        }
      })
      .filter((v) => v.id)
  } catch {
    return []
  }
}

// Dikey kareler: YouTube her Shorts için videonun %25, %50 ve %75'inden birer dikey kare verir (oar1–3).
export const shortsKaresi = (id: string, n: 1 | 2 | 3 = 2) => `https://i.ytimg.com/vi/${id}/oar${n}.jpg`
export const yatayKapak = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
