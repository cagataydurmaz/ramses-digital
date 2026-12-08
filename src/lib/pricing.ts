// Güncel piyasa ortalaması fiyat aralıkları — İşletme büyüklüğü × hizmet.
// Kesin teklif değildir, teklif-al aracında tahmini aralık göstermek için kullanılır.
export type BusinessSize = 'kucuk' | 'orta' | 'buyuk'

export interface PriceRange {
  min: number
  max: number
  unit: 'aylık' | 'tek seferlik' | '3 ayda bir'
  note?: string
}

// Büyüklükten bağımsız sabit fiyat (e-ticaret paketleri).
const sabit = (r: PriceRange): Record<BusinessSize, PriceRange> => ({ kucuk: r, orta: r, buyuk: r })

// serviceOptions id'leri (teklif-al/page.tsx) ile eşleşir.
export const pricing: Record<string, Record<BusinessSize, PriceRange>> = {
  // ─── SEO ve Harita Görünürlüğü (3 Aralık 2026, kullanıcı onaylı yeni model) ───
  // Önce bir kerelik KURULUM ('SEO Kurulum'), ardından isteğe bağlı TAKİP: her ay ('SEO') ya da
  // 3 ayda bir ('SEO 3 Ay'). Site bakımı da istenirse 'SEO + Site Bakım' / 'SEO + Site Bakım 3 Ay'.
  // Gerekçe (kullanıcı): "artık herkes site yapabiliyor, SEO'nun önemi arttı" — site ucuz, SEO değerli.
  // Piyasa (3 Aralık 2026): İstanbul KOBİ aylık SEO 15–40 bin ₺/ay; bizimki bunun altında.
  'SEO Kurulum': {
    kucuk: { min: 30000, max: 30000, unit: 'tek seferlik', note: 'Google, Apple, Yandex ve Bing haritaları + teknik SEO + yapay zekâ + ölçüm; 4 bölgeye kadar bölgesel görünürlük dahil' },
    orta: { min: 45000, max: 60000, unit: 'tek seferlik', note: 'Google, Apple, Yandex ve Bing haritaları + teknik SEO + yapay zekâ + ölçüm; 4 bölgeye kadar bölgesel görünürlük dahil' },
    buyuk: { min: 70000, max: 100000, unit: 'tek seferlik', note: 'Google, Apple, Yandex ve Bing haritaları + teknik SEO + yapay zekâ + ölçüm; 4 bölgeye kadar bölgesel görünürlük dahil' },
  },
  'SEO': {
    kucuk: { min: 10000, max: 10000, unit: 'aylık', note: 'kurulum sonrası aylık takip ve danışmanlık' },
    orta: { min: 15000, max: 25000, unit: 'aylık', note: 'kurulum sonrası aylık takip ve danışmanlık' },
    buyuk: { min: 25000, max: 40000, unit: 'aylık', note: 'kurulum sonrası aylık takip ve danışmanlık' },
  },
  'SEO 3 Ay': {
    kucuk: { min: 15000, max: 15000, unit: '3 ayda bir', note: 'kurulum sonrası 3 ayda bir kontrol' },
    orta: { min: 25000, max: 25000, unit: '3 ayda bir', note: 'kurulum sonrası 3 ayda bir kontrol' },
    buyuk: { min: 40000, max: 40000, unit: '3 ayda bir', note: 'kurulum sonrası 3 ayda bir kontrol' },
  },
  'SEO + Site Bakım': {
    kucuk: { min: 12500, max: 12500, unit: 'aylık', note: 'SEO takibi + site içerik, güvenlik ve yedek bakımı' },
    orta: { min: 20000, max: 30000, unit: 'aylık', note: 'SEO takibi + site içerik, güvenlik ve yedek bakımı' },
    buyuk: { min: 32000, max: 48000, unit: 'aylık', note: 'SEO takibi + site içerik, güvenlik ve yedek bakımı' },
  },
  'SEO + Site Bakım 3 Ay': {
    kucuk: { min: 20000, max: 20000, unit: '3 ayda bir', note: 'SEO + site bakımı, 3 ayda bir' },
    orta: { min: 32000, max: 32000, unit: '3 ayda bir', note: 'SEO + site bakımı, 3 ayda bir' },
    buyuk: { min: 50000, max: 50000, unit: '3 ayda bir', note: 'SEO + site bakımı, 3 ayda bir' },
  },
  'Google Ads': {
    kucuk: { min: 3000, max: 5000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
    orta: { min: 8000, max: 15000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
    buyuk: { min: 15000, max: 30000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
  },
  // Google Ads seçilince aylık yönetim ücretinin YANINA otomatik eklenen tek seferlik
  // kurulum bedeli — hesap yapısı, dönüşüm izleme (conversion tracking), ilk kampanya
  // kurulumu için. İlk ay ayrılan müşteride bu emek karşılıksız kalmasın diye eklendi.
  // İlk ay için ayrıca aylık yönetim ücreti ALINMAZ — kurulum bedeli o ayın yerine geçer,
  // yönetim ücreti 2. aydan itibaren başlar. 'Google Ads' ile birlikte toplanır, alternatif
  // değil — bkz. effectiveServices.
  'Google Ads Kurulum': {
    kucuk: { min: 8000, max: 10000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
    orta: { min: 15000, max: 20000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
    buyuk: { min: 25000, max: 35000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
  },
  // Instagram ve Facebook (Meta) reklam yönetimi — kullanıcı onaylı (25 Kasım 2026).
  // Google Ads ile aynı mantık: aylık yönetim + reklam bütçesinin %15'i; ayrıca tek seferlik
  // kurulum (Pixel/dönüşüm ölçümü, hesap yapısı, ilk kampanyalar), ilk ay yönetim ücreti alınmaz.
  'Meta Ads': {
    kucuk: { min: 3000, max: 5000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
    orta: { min: 8000, max: 15000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
    buyuk: { min: 15000, max: 30000, unit: 'aylık', note: '+ reklam bütçesinin %15\'i (yönetim ücreti)' },
  },
  'Meta Ads Kurulum': {
    kucuk: { min: 6000, max: 8000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
    orta: { min: 12000, max: 16000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
    buyuk: { min: 20000, max: 28000, unit: 'tek seferlik', note: 'tek seferlik — ilk ay yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar' },
  },
  // Sosyal medya yönetimi: hesap yönetimi + içerik üretimi + paylaşım ve yorum/mesaj takibi
  // (kullanıcı 25 Kasım 2026'da kapsamın hesap yönetimini de içerdiğini belirtti).
  // 4 Aralık 2026 (kullanıcı onaylı): 3 paket. İşletme büyüklüğüne göre varsayılan paket önerilir
  // (küçük → Başlangıç, orta → Profesyonel, büyük → Kurumsal), ziyaretçi hesaplayıcıda değiştirebilir.
  'Sosyal Medya': {
    kucuk: { min: 8000, max: 14000, unit: 'aylık', note: 'Başlangıç Paketi: ayda 12 gönderi, 4 Reels, 8 story, 1 platform' },
    orta: { min: 15000, max: 24000, unit: 'aylık', note: 'Profesyonel Paket: ayda 16 gönderi, 8 Reels, 15 story, 2 platform' },
    buyuk: { min: 25000, max: 38000, unit: 'aylık', note: 'Kurumsal Paket: ayda 20 gönderi, 12 Reels, 30 story, 3 platform, video çekim desteği' },
  },
  'Web Tasarım': {
    kucuk: { min: 15000, max: 25000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
    // 3 Aralık 2026 (kullanıcı onayı): piyasa (hizmet odaklı 30–65k, kurumsal 40–75k) ve "site ucuz, SEO değerli" mantığıyla düşürüldü.
    orta: { min: 30000, max: 50000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
    buyuk: { min: 60000, max: 120000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
  },
  // Mevcut sitede sınırlı düzenleme (birkaç sayfa, metin/görsel, hız ve mobil düzeltmeleri). Kapsamlı yeniden
  // yapılanma (tek sayfadan çok sayfalı yapıya geçiş gibi) 'Web Tasarım' fiyatıyla yapılır. (3 Aralık 2026)
  'Site Düzenleme': {
    kucuk: { min: 8000, max: 15000, unit: 'tek seferlik', note: 'mevcut sitede sınırlı düzenleme' },
    orta: { min: 15000, max: 25000, unit: 'tek seferlik', note: 'mevcut sitede sınırlı düzenleme' },
    buyuk: { min: 25000, max: 40000, unit: 'tek seferlik', note: 'mevcut sitede sınırlı düzenleme' },
  },
  // Başlangıç fiyatları (3 Aralık 2026; kullanıcı "önerilerini uygula" dedi, rakamlar Claude önerisi): eskiden
  // fiyatsızdı ("özel teklif"). Kapsam büyürse görüşmede netleşir.
  'E-posta': {
    kucuk: { min: 8000, max: 15000, unit: 'tek seferlik', note: 'e-posta listesi, şablonlar ve otomatik akış kurulumu' },
    orta: { min: 15000, max: 30000, unit: 'tek seferlik', note: 'e-posta listesi, şablonlar ve otomatik akış kurulumu' },
    buyuk: { min: 30000, max: 60000, unit: 'tek seferlik', note: 'e-posta listesi, şablonlar ve otomatik akış kurulumu' },
  },
  'Danışmanlık': {
    kucuk: { min: 7500, max: 12000, unit: 'tek seferlik', note: 'ölçüm kurulumu, veri analizi ve strateji raporu' },
    orta: { min: 15000, max: 25000, unit: 'tek seferlik', note: 'ölçüm kurulumu, veri analizi ve strateji raporu' },
    buyuk: { min: 30000, max: 50000, unit: 'tek seferlik', note: 'ölçüm kurulumu, veri analizi ve strateji raporu' },
  },
  // ─── E-ticaret paketleri (8 Aralık 2026; kullanıcı: "hizmet paketlerindeki fiyatları teklif hesaplayıcıya ekle") ───
  // Ortak e-ticaret ekibinin paket fiyat listesi (normal fiyat, KDV hariç). İşletme büyüklüğüne göre değişmez.
  // Paket içerikleri src/lib/eticaretPaketleri.ts; yıl sonu kampanya fiyatı aşağıda ETICARET_KAMPANYA'da.
  'E-Ticaret START': sabit({ min: 17800, max: 17800, unit: 'tek seferlik', note: 'strateji ve 30 günlük yol haritası; mağaza kurulumu, reklam ve kreatif dahil değil' }),
  'E-Ticaret BUILD': sabit({ min: 59800, max: 59800, unit: 'tek seferlik', note: 'satışa hazır Shopify mağaza kurulumu; reklam yönetimi dahil değil' }),
  'E-Ticaret SCALE Setup': sabit({ min: 119800, max: 119800, unit: 'tek seferlik', note: '1 ürün için satış sistemi ve reklam kurulumu, 3 kreatif; her ek ürün +18.000₺; reklam bütçesi hariç' }),
  'E-Ticaret SCALE Pro': sabit({ min: 85000, max: 85000, unit: 'aylık', note: '6 ay; satış başına ücret yok; her ek ürün +18.000₺; reklam bütçesi hariç' }),
  'E-Ticaret SCALE Grow': sabit({ min: 49800, max: 49800, unit: 'aylık', note: '6 ay; + gerçekleşen satış başına $2; her ek ürün +18.000₺; reklam bütçesi hariç' }),
  'E-Ticaret GLOBAL Setup': sabit({ min: 219800, max: 219800, unit: 'tek seferlik', note: 'yurt dışı mağaza, ödeme, kargo ve reklam kurulumu, 3 kreatif; her ek ürün +30.000₺; reklam bütçesi hariç' }),
  'E-Ticaret GLOBAL Pro': sabit({ min: 159800, max: 159800, unit: 'aylık', note: '6 ay; satış başına ücret yok; her ek ürün +30.000₺; reklam bütçesi hariç' }),
  'E-Ticaret GLOBAL Grow': sabit({ min: 89800, max: 89800, unit: 'aylık', note: '6 ay; + gerçekleşen satış başına $3; her ek ürün +30.000₺; reklam bütçesi hariç' }),
}

// Yıl sonu (son çeyrek) kampanya fiyatları; 31 Aralık 2026'dan sonra kendiliğinden kalkar, normal fiyat geçerli olur.
export const ETICARET_KAMPANYA = {
  bitis: new Date('2026-12-31T23:59:59+03:00'),
  fiyat: {
    'E-Ticaret START': 13800,
    'E-Ticaret BUILD': 49800,
    'E-Ticaret SCALE Setup': 99800,
    'E-Ticaret SCALE Pro': 70000,
    'E-Ticaret SCALE Grow': 40000,
    'E-Ticaret GLOBAL Setup': 179800,
    'E-Ticaret GLOBAL Pro': 130000,
    'E-Ticaret GLOBAL Grow': 70000,
  } as Record<string, number>,
}
export function eticaretKampanyaFiyati(anahtar: string): number | null {
  if (Date.now() > ETICARET_KAMPANYA.bitis.getTime()) return null
  return ETICARET_KAMPANYA.fiyat[anahtar] ?? null
}
// SCALE ve GLOBAL'de ana ürün dışındaki her ürün (3 başlangıç kreatifi dahil), tek seferlik.
export function eticaretEkUrunUcreti(anahtar: string): number {
  return anahtar.includes('SCALE') ? 18000 : anahtar.includes('GLOBAL') ? 30000 : 0
}
// Grow modelinde aylık ücrete ek, gerçekleşen satış başına pay.
export const ETICARET_SATIS_PAYI: Record<string, string> = { 'E-Ticaret SCALE Grow': '$2', 'E-Ticaret GLOBAL Grow': '$3' }

// Sosyal medya paketleri (4 Aralık 2026, kullanıcı onaylı). Fiyat, paketin karşılık geldiği
// büyüklükteki 'Sosyal Medya' aralığından gelir; sitede ₺ yazılmaz, yalnız hesaplayıcı sonucunda görünür.
export type SosyalPaket = 'baslangic' | 'profesyonel' | 'kurumsal'
export const SOSYAL_PAKETLER: Record<SosyalPaket, { ad: string; kimin: string; boyut: BusinessSize; icerik: string[] }> = {
  baslangic: {
    ad: 'Başlangıç Paketi',
    kimin: 'Kafe, butik, yerel işletme',
    boyut: 'kucuk',
    icerik: ['Ayda 12 gönderi, 4 Reels, 8 story', '1 platform yönetimi', 'Aylık içerik takvimi', 'Yorum ve mesaj takibi', 'Aylık rapor'],
  },
  profesyonel: {
    ad: 'Profesyonel Paket',
    kimin: 'Klinik, restoran, e-ticaret',
    boyut: 'orta',
    icerik: ['Ayda 16 gönderi, 8 Reels, 15 story', '2 platform yönetimi', 'Aylık içerik takvimi', 'Yorum ve mesaj takibi', 'Aylık rapor'],
  },
  kurumsal: {
    ad: 'Kurumsal Paket',
    kimin: 'Şirket, zincir, marka',
    boyut: 'buyuk',
    icerik: ['Ayda 20 gönderi, 12 Reels, 30 story', '3 platform yönetimi', 'Video çekim desteği', 'Yorum ve mesaj takibi', 'Haftalık rapor'],
  },
}
export const BOYUT_PAKET: Record<BusinessSize, SosyalPaket> = { kucuk: 'baslangic', orta: 'profesyonel', buyuk: 'kurumsal' }

export const businessSizeLabels: Record<BusinessSize, string> = {
  kucuk: 'Küçük İşletme',
  orta: 'Orta İşletme',
  buyuk: 'Büyük / Kurumsal',
}

export interface QuoteEstimate {
  monthlyMin: number
  monthlyMax: number
  oneTimeMin: number
  oneTimeMax: number
  hasAdSpendShare: boolean
  unpriced: string[]
}

// boyutlar: bazı hizmetlerin fiyatı işletme büyüklüğünden değil seçilen paketten gelir (ör. 'Sosyal Medya').
export function estimateQuote(services: string[], size: BusinessSize, boyutlar: Record<string, BusinessSize> = {}): QuoteEstimate {
  let monthlyMin = 0
  let monthlyMax = 0
  let oneTimeMin = 0
  let oneTimeMax = 0
  let hasAdSpendShare = false
  const unpriced: string[] = []

  for (const service of services) {
    const range = pricing[service]?.[boyutlar[service] ?? size]
    if (!range) {
      unpriced.push(service)
      continue
    }
    if (range.unit === '3 ayda bir') continue
    if (range.unit === 'aylık') {
      monthlyMin += range.min
      monthlyMax += range.max
    } else {
      oneTimeMin += range.min
      oneTimeMax += range.max
    }
    // Sadece Google Ads/Google Ads Kurulum "+ reklam bütçesinin %15'i" notuna sahip —
    // diğer hizmetlerin (Sosyal Medya, SEO Başlangıç Paketi vb.) notları farklı bir
    // konuda (kapsam/istisna); "herhangi bir not var mı" kontrolü onları da yanlışlıkla
    // reklam bütçesi paylı gösterirdi.
    if (['Google Ads', 'Google Ads Kurulum', 'Meta Ads', 'Meta Ads Kurulum'].includes(service) && range.note) hasAdSpendShare = true
  }

  return { monthlyMin, monthlyMax, oneTimeMin, oneTimeMax, hasAdSpendShare, unpriced }
}

// ─── Kampanyalar (kullanıcı onaylı, 24 Kasım 2026) ──────────────────────────
// Hesaplayıcıda seçilen hizmetlere göre gösterilir. Yeni kampanya eklemeden önce
// işletme sahibinin onayı alınmalı (sitede doğrulanmamış vaat olmaz).
export interface Kampanya {
  baslik: string
  detay: string
  // Aylık ücrete uygulanan indirimli aralık (varsa)
  indirimli?: { min: number; max: number; birim: string }
}

const yuvarla = (n: number) => Math.round(n / 100) * 100

export const KAMPANYA_KURALI = 'İndirimler birleştirilmez; size en avantajlı olanı uygulanır. Taahhütlü kampanyalarda süre sözleşmeyle belirlenir.'

// Site + SEO kurulumu birlikte alınınca tek tek toplamdan düşülen paket avantajı (3 Aralık 2026,
// kullanıcı: "toplu alım müşteri için avantajlı olsun"; küçük işletmede 45.000 yerine 40.000 ₺).
export const PAKET_AVANTAJI: Record<BusinessSize, number> = { kucuk: 5000, orta: 8000, buyuk: 12000 }
// SEO kurulumunda 4 bölgeye kadar bölgesel görünürlük (her bölgede 3 ana hizmet sayfası) dahil.
// Fazlası: bölge başına 2.700 ₺ (bölge sayfası 1.500 + 3 × 400); bir bölgede ek hizmet sayfası 400 ₺ (3 Aralık 2026 fiyatları).
// Büyüklüğe göre kurulumda dahil kapsam (3 Aralık 2026): orta ve büyük işletme daha fazla öder, daha fazlasını alır.
export const DAHIL_BOLGE: Record<BusinessSize, number> = { kucuk: 4, orta: 10, buyuk: 20 }
export const KAPSAM: Record<BusinessSize, { kelime: number; rakip: number; sehir: string }> = {
  kucuk: { kelime: 15, rakip: 3, sehir: '1 şehir' },
  orta: { kelime: 40, rakip: 5, sehir: '3 şehre kadar' },
  buyuk: { kelime: 100, rakip: 10, sehir: 'Türkiye geneli / çok şube' },
}
export const EK_BOLGE_UCRETI = 2700
export const EK_HIZMET_SAYFASI = 400

// Liste öncelik sırasıyla döner (hesaplayıcı ilk 4'ü gösterir). Başlıklarda ₺ yok:
// KampanyaSeridi hizmet sayfalarında da kullanılır, sitede açık fiyat yazılmaz (indirimli tutar yalnız hesaplayıcıda).
export function kampanyalar(services: string[], size: BusinessSize): Kampanya[] {
  const liste: Kampanya[] = []
  const web = services.includes('Web Tasarım')
  const seoKurulum = services.includes('SEO Kurulum')
  const takipAnahtari = services.find((s) => s === 'SEO' || s === 'SEO + Site Bakım')
  const reklamKurulumlari = ['Google Ads Kurulum', 'Meta Ads Kurulum'].filter((s) => services.includes(s))
  const eticaret = services.find((s) => s.startsWith('E-Ticaret '))
  const etKampanya = eticaret ? eticaretKampanyaFiyati(eticaret) : null
  if (eticaret && etKampanya) {
    liste.push({
      baslik: 'Yıl sonu kampanyası: e-ticaret paketinde indirimli fiyat',
      detay: '31 Aralık’a kadar yapılan anlaşmalarda e-ticaret paketine kampanya fiyatı uygulanır.',
      indirimli: { min: etKampanya, max: etKampanya, birim: pricing[eticaret].kucuk.unit === 'aylık' ? '/ay' : ' tek seferlik' },
    })
  }
  if (web && seoKurulum) {
    const w = pricing['Web Tasarım'][size]
    const k = pricing['SEO Kurulum'][size]
    const d = PAKET_AVANTAJI[size]
    liste.push({
      baslik: 'Site + SEO birlikte: paket fiyatı',
      detay: 'Web sitesi ve SEO kurulumunu birlikte alırsanız tek tek fiyatlarının toplamı yerine paket fiyatı uygulanır.',
      indirimli: { min: w.min + k.min - d, max: w.max + k.max - d, birim: ' tek seferlik' },
    })
  }
  if (seoKurulum && reklamKurulumlari.length) {
    const kmin = reklamKurulumlari.reduce((a, s) => a + pricing[s][size].min, 0)
    const kmax = reklamKurulumlari.reduce((a, s) => a + pricing[s][size].max, 0)
    liste.push({
      baslik: 'SEO + reklam birlikte: reklam kurulumunda %20 indirim',
      detay: 'SEO kurulumuyla birlikte Google veya Instagram & Facebook reklamı başlatırsanız reklam kurulum ücretine %20 indirim uygulanır.',
      indirimli: { min: yuvarla(kmin * 0.8), max: yuvarla(kmax * 0.8), birim: ' tek seferlik (kurulum)' },
    })
  }
  if (takipAnahtari) {
    const t = pricing[takipAnahtari][size]
    liste.push({
      baslik: '12 ay taahhütle SEO takibinde %15 indirim',
      detay: 'Aylık SEO takibinde 12 aylık anlaşmaya %15 indirim uygulanır. Taahhüt zorunlu değildir.',
      indirimli: { min: yuvarla(t.min * 0.85), max: yuvarla(t.max * 0.85), birim: '/ay' },
    })
  }
  if (services.includes('Google Ads')) {
    const ads = pricing['Google Ads'][size]
    liste.push({
      baslik: '6 ay taahhütle Google Ads’te %10 indirim',
      detay: '6 ay veya daha uzun taahhütte sabit aylık yönetim ücretine %10 indirim uygulanır.',
      indirimli: { min: yuvarla(ads.min * 0.9), max: yuvarla(ads.max * 0.9), birim: '/ay' },
    })
  }
  if (services.includes('Meta Ads')) {
    const meta = pricing['Meta Ads'][size]
    liste.push({
      baslik: '6 ay taahhütle Instagram & Facebook reklamlarında %10 indirim',
      detay: '6 ay veya daha uzun taahhütte sabit aylık yönetim ücretine %10 indirim uygulanır.',
      indirimli: { min: yuvarla(meta.min * 0.9), max: yuvarla(meta.max * 0.9), birim: '/ay' },
    })
  }
  if (web || seoKurulum || ['Site Düzenleme', 'E-posta', 'Danışmanlık'].some((s) => services.includes(s))) {
    liste.push({
      baslik: 'Peşin ödemeye %5 indirim',
      detay: 'Tek seferlik işlerde (web sitesi, SEO kurulumu, düzenleme, e-posta ve danışmanlık) tutarın tamamını peşin ödemenize %5 indirim.',
    })
  }
  if (web) {
    liste.push({
      baslik: 'İlk yıl barındırma ücretsiz',
      detay: 'Yeni sitede ilk yıl barındırma (hosting) bizden; ayrıca 30 gün ücretsiz destek ve siteyi kendiniz güncelleyebilmeniz için kısa bir eğitim videosu.',
    })
  }
  if (web && takipAnahtari) {
    liste.push({
      baslik: 'Web sitesi + aylık SEO: ilk ay takip ücretsiz',
      detay: 'Web sitesiyle birlikte 12 ay taahhütlü aylık SEO takibi alırsanız takibin ilk ayı bizden.',
    })
  }
  if (web && !seoKurulum) {
    liste.push({
      baslik: 'Google İşletme Profili kurulumu hediye',
      detay: 'Web sitesi yaptırana haritada görünmesi için Google İşletme Profili kurulumu ve doğrulama desteği.',
    })
  }
  if (web) {
    liste.push({
      baslik: 'İlk bakım hediye',
      detay: 'Site yayına girdikten sonraki ilk 3 aylık kontrol (teknik kontrol, güncelleme ve kısa rapor) bizden.',
    })
    liste.push({
      baslik: 'Eski siteden ücretsiz taşıma',
      detay: 'Mevcut siteniz varsa içerikleri ve Google’daki sıralamanızı koruyacak yönlendirmelerle yeni siteye ücretsiz taşıyoruz.',
    })
  }
  liste.push({
    baslik: 'Referansla gelene %10 indirim',
    detay: `Bir müşterimizin tavsiyesiyle geldiyseniz toplam tutarda %10 referans indirimi${eticaret ? ' (e-ticaret paketleri hariç)' : ''}; görüşmede belirtmeniz yeterli.`,
  })
  liste.push({
    baslik: 'Kocaeli’de ilk görüşme yüz yüze',
    detay: 'Kocaeli’deki işletmelerle ilk tanışma görüşmesini ücretsiz ve yüz yüze yapabiliyoruz.',
  })
  return liste
}
