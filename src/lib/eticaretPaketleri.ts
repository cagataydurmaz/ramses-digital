// E-ticaret paketleri (8 Aralık 2026, kullanıcı kararı: tek marka Ramses). Hem /hizmetler/e-ticaret sayfası
// (EticaretPaketleri) hem teklif hesaplayıcı bu listeyi kullanır. Fiyatlar burada değil, src/lib/pricing.ts'te
// ('E-Ticaret <ad>' anahtarlarıyla); sayfada ₺ yazılmaz, fiyat yalnız hesaplayıcı sonucunda görünür.
export type EticaretPaket = { id: string; ad: string; etiket: string; ozet: string; sure: string; dahil: string[]; haric?: string[]; one?: boolean }
export type EticaretGrup = { id: string; ad: string; aciklama: string; paketler: EticaretPaket[] }

const SCALE_DAHIL = ['Mevcut mağaza, rakip ve pazar analizi', 'Ürün sayfası ve dönüşüm (CRO) düzenlemesi', 'Fiyat ve teklif kurgusu', 'Instagram ve Facebook reklam stratejisi ve kurulumu', '3 başlangıç reklam kreatifi (video/görsel)', 'Reklam testleri, yönetimi ve optimizasyonu', 'Performans takibi ve raporlama']
const GLOBAL_DAHIL = ['Hedef ülke ve pazar araştırması', 'Ülkeye göre konumlandırma ve fiyatlama', 'Shopify’da çok dilli, çok para birimli mağaza yapısı', 'Uluslararası ödeme ve kargo kurulumu', 'Yurt dışı müşteriye göre dönüşüm (CRO) düzenlemesi', 'Instagram ve Facebook reklam kurulumu, 3 başlangıç kreatifi', 'Reklam testleri ve yönetimi']

export const ETICARET_GRUPLARI: EticaretGrup[] = [
  { id: 'start', ad: 'START', aciklama: 'Satışa başlamadan önce doğru yol haritası', paketler: [
    { id: 'start', ad: 'START', etiket: 'Strateji', ozet: 'Ürününüz, pazarınız ve rakipleriniz incelenir; 30 günlük net bir yol haritası çıkar.', sure: 'Tek seferlik · 30 günlük plan',
      dahil: ['Ön analiz formu', 'Pazar ve rakip araştırması', 'Ürün ve iş modeli değerlendirmesi', 'Fiyat, teklif ve konumlandırma önerisi', 'Satış kanalı ve bütçe planı', '30 günlük yol haritası (15–25 sayfa rapor)', '45–60 dakikalık birebir görüşme', '7 gün soru-cevap takibi'],
      haric: ['Mağaza kurulumu', 'Reklam yönetimi', 'Kreatif üretimi'] },
  ] },
  { id: 'build', ad: 'BUILD', aciklama: 'Satışa hazır, mobil öncelikli Shopify mağazası', paketler: [
    { id: 'build', ad: 'BUILD', etiket: 'Mağaza kurulumu', ozet: 'Markanıza uygun, telefonda hızlı ve satış odaklı Shopify mağazası; ödeme ve kargo dahil hazır teslim.', sure: 'Tek seferlik',
      dahil: ['Marka görsel dili', 'Shopify mağaza kurulumu ve mobil tasarım', 'Ürün sayfaları ve satış sayfası yapısı', 'Fiyat ve paket yapısı', 'Dönüşüm (CRO) düzenlemeleri', 'Alan adı, ödeme ve kargo kurulumu', 'WhatsApp ve temel entegrasyonlar', 'Site görselleri ve temel ürün kreatifleri'],
      haric: ['Reklam yönetimi', 'Sürekli kreatif üretimi', 'Sürekli optimizasyon'] },
  ] },
  { id: 'scale', ad: 'SCALE', aciklama: 'Satan bir ürünü reklamla büyütmek', paketler: [
    { id: 'scale-setup', ad: 'SCALE Setup', etiket: 'Tek proje', ozet: 'Bir ürün için satış sistemi kurulur ve reklamlar başlatılır. Satış başına ücret yok.', sure: 'Tek proje · 1 ürün', dahil: SCALE_DAHIL, haric: ['Sonraki aylarda yeni kreatif üretimi', 'Teklif testleri', 'Ürün sayfası geliştirmeleri'] },
    { id: 'scale-pro', ad: 'SCALE Pro', etiket: 'En kapsamlı', ozet: 'Kurulumun üstüne 6 ay boyunca reklam yönetimi, yeni kreatifler ve sürekli iyileştirme. Satış başına ücret yok.', sure: '6 ay · aylık', one: true,
      dahil: [...SCALE_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Teklif testleri ve ürün sayfası geliştirmeleri', '6 ay takip ve raporlama'] },
    { id: 'scale-grow', ad: 'SCALE Grow', etiket: 'Satışa ortak model', ozet: 'Pro ile aynı kapsam; daha düşük aylık ücret + gerçekleşen satış başına küçük bir pay.', sure: '6 ay · aylık + satış başı pay',
      dahil: [...SCALE_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Teklif testleri ve ürün sayfası geliştirmeleri', '6 ay takip ve raporlama'] },
  ] },
  { id: 'global', ad: 'GLOBAL', aciklama: 'Ürününüzü yurt dışına satmak', paketler: [
    { id: 'global-setup', ad: 'GLOBAL Setup', etiket: 'Tek proje', ozet: 'Hedef ülkeye göre mağaza, ödeme, kargo ve reklam altyapısı kurulur. Satış başına ücret yok.', sure: 'Tek proje', dahil: GLOBAL_DAHIL, haric: ['Sonraki aylarda yeni kreatif ve ülke testleri'] },
    { id: 'global-pro', ad: 'GLOBAL Pro', etiket: 'En kapsamlı', ozet: 'Kurulumun üstüne 6 ay reklam yönetimi, ülke ve kreatif testleri, sürekli iyileştirme.', sure: '6 ay · aylık', one: true,
      dahil: [...GLOBAL_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Ülke ve kreatif testleri', 'Sürekli dönüşüm iyileştirmesi', '6 ay takip ve raporlama'] },
    { id: 'global-grow', ad: 'GLOBAL Grow', etiket: 'Satışa ortak model', ozet: 'Pro ile aynı kapsam; daha düşük aylık ücret + gerçekleşen satış başına küçük bir pay.', sure: '6 ay · aylık + satış başı pay',
      dahil: [...GLOBAL_DAHIL, '6 ay reklam yönetimi', 'Gerektikçe yeni kreatifler', 'Ülke ve kreatif testleri', 'Sürekli dönüşüm iyileştirmesi', '6 ay takip ve raporlama'] },
  ] },
]

export const ETICARET_PAKETLERI: EticaretPaket[] = ETICARET_GRUPLARI.flatMap((g) => g.paketler)
// pricing.ts anahtarı: 'E-Ticaret START', 'E-Ticaret SCALE Pro' …
export const eticaretAnahtar = (p: EticaretPaket) => `E-Ticaret ${p.ad}`
