// Güncel piyasa ortalaması fiyat aralıkları — İşletme büyüklüğü × hizmet.
// Kesin teklif değildir, teklif-al aracında tahmini aralık göstermek için kullanılır.
export type BusinessSize = 'kucuk' | 'orta' | 'buyuk'

export interface PriceRange {
  min: number
  max: number
  unit: 'aylık' | 'tek seferlik' | '3 ayda bir'
  note?: string
}

// serviceOptions id'leri (teklif-al/page.tsx) ile eşleşir.
// E-posta ve Danışmanlık kapsamı projeye göre çok değiştiği için sabit aralığı yok —
// bu ikisi seçilirse "özel teklif" notu gösterilir.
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
  'Sosyal Medya': {
    kucuk: { min: 8000, max: 14000, unit: 'aylık', note: 'haftada 3-4 içerik tasarımı, 1-2 platform formatı' },
    orta: { min: 15000, max: 24000, unit: 'aylık', note: 'haftada 5-6 içerik tasarımı + reels, 2-3 platform formatı' },
    buyuk: { min: 25000, max: 38000, unit: 'aylık', note: 'çoklu platform, video prodüksiyon desteği, yoğun içerik hacmi' },
  },
  'Web Tasarım': {
    kucuk: { min: 15000, max: 25000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
    // 3 Aralık 2026 (kullanıcı onayı): piyasa (hizmet odaklı 30–65k, kurumsal 40–75k) ve "site ucuz, SEO değerli" mantığıyla düşürüldü.
    orta: { min: 30000, max: 50000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
    buyuk: { min: 60000, max: 120000, unit: 'tek seferlik', note: 'yeni site ya da mevcut sitenin düzenlenmesi' },
  },
}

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

export function estimateQuote(services: string[], size: BusinessSize): QuoteEstimate {
  let monthlyMin = 0
  let monthlyMax = 0
  let oneTimeMin = 0
  let oneTimeMax = 0
  let hasAdSpendShare = false
  const unpriced: string[] = []

  for (const service of services) {
    const range = pricing[service]?.[size]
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
export const DAHIL_BOLGE = 4
export const EK_BOLGE_UCRETI = 2700
export const EK_HIZMET_SAYFASI = 400

// Liste öncelik sırasıyla döner (hesaplayıcı ilk 4'ü gösterir). Başlıklarda ₺ yok:
// KampanyaSeridi hizmet sayfalarında da kullanılır, sitede açık fiyat yazılmaz (indirimli tutar yalnız hesaplayıcıda).
export function kampanyalar(services: string[], size: BusinessSize): Kampanya[] {
  const liste: Kampanya[] = []
  const web = services.includes('Web Tasarım')
  const seoKurulum = services.includes('SEO Kurulum')
  const takipAnahtari = services.find((s) => s === 'SEO' || s === 'SEO + Site Bakım')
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
  if (web || seoKurulum) {
    liste.push({
      baslik: 'Peşin ödemeye %5 indirim',
      detay: 'Tek seferlik işlerde (web sitesi, SEO kurulumu) tutarın tamamını peşin ödemenize %5 indirim.',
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
    detay: 'Bir müşterimizin tavsiyesiyle geldiyseniz toplam tutarda %10 referans indirimi; görüşmede belirtmeniz yeterli.',
  })
  liste.push({
    baslik: 'Kocaeli’de ilk görüşme yüz yüze',
    detay: 'Kocaeli’deki işletmelerle ilk tanışma görüşmesini ücretsiz ve yüz yüze yapabiliyoruz.',
  })
  return liste
}
