import { kanalVideolari, type KisaVideo } from './youtube'

// Sitede gösterilen Reels'ler (kullanıcı kararı 1 Aralık 2026: "kartlara kancalı kapakları koy").
// Kart = Instagram'daki kancalı kapak (public/video/kisa/<slug>.jpg). Video Instagram'da yayımlandığı saatten (yayin) itibaren görünür.
// Oynatma: YouTube'da herkese açıksa sitede (yt kimliği ya da başlıkta `eslesme` geçen Shorts), değilse Instagram'daki Reels açılır.
// YENİ REELS EKLEMEK: kapak.jpg → 540×960 jpg public/video/kisa/<slug>.jpg + aşağıya bir satır. (Reels görevleri bunu kendisi yapar.)
export type Reel = {
  slug: string
  baslik: string
  yayin: string // Instagram yayın zamanı, +03:00
  ig?: string // Instagram Reels kısa kodu (yayımlandıktan sonra bilinir)
  yt?: string // YouTube kimliği (zamanlanmışsa da yazılır; herkese açılınca oynar)
  eslesme?: string // YouTube başlığında geçen ifade (yt bilinmiyorsa eşleştirme için)
  konular: string[] // lib/youtube.ts KONU_ADLARI anahtarları
}

export const REELS: Reel[] = [
  // Trend günleri (Salı/Cumartesi 19:00, Aralık 2026)
  { slug: 'yeni-profil', baslik: 'Yeni işletmeniz Google’da çıkmıyor mu?', yayin: '2026-12-19T19:00:00+03:00', yt: '0XPbCjIX0gY', eslesme: 'yeni işletmeniz', konular: ['harita'] },
  { slug: 'yz-etiket', baslik: 'Yapay zekâ görselinizi etiketlediniz mi?', yayin: '2026-12-15T19:00:00+03:00', yt: 'JxwhNW3nWAE', eslesme: 'görselinizi etiketlediniz', konular: ['sosyal', 'yapay-zeka'] },
  { slug: 'hikaye-duzenle', baslik: 'Hikâyede yanlış saat mi yazdınız?', yayin: '2026-12-12T19:00:00+03:00', yt: 'jzlAWtQI4Cc', eslesme: 'yanlış saat', konular: ['sosyal'] },
  { slug: 'randevu-baglantisi', baslik: 'Profilinizde sizin eklemediğiniz bir randevu linki mi var?', yayin: '2026-12-08T19:00:00+03:00', yt: '4wObH7jBqhM', eslesme: 'eklemediğiniz bir randevu', konular: ['harita'] },
  // Hikâye serisi (13:00, 6–20 Aralık 2026; çizimli hikâye + bilgi)
  { slug: 'hikaye-musteri-ne-goruyor', baslik: 'Google’da en üstte misiniz? Bir de müşteriye sorun', yayin: '2026-12-20T13:00:00+03:00', yt: 'uN0hHlxpous', eslesme: 'bir de müşteriye sorun', konular: ['seo', 'harita'] },
  { slug: 'hikaye-google-siler', baslik: 'Google işletmenizi silebilir mi?', yayin: '2026-12-19T13:00:00+03:00', yt: 'JYrdzman7TM', eslesme: 'işletmenizi silebilir', konular: ['harita'] },
  { slug: 'hikaye-ajans-hallederiz', baslik: '“Biz hallederiz” diyen ajansa ne sormalı?', yayin: '2026-12-18T13:00:00+03:00', yt: 'uDnEBEWOXgc', eslesme: 'biz hallederiz', konular: ['google-ads'] },
  { slug: 'hikaye-gazete-ilani', baslik: '“Bizim zamanımızda gazeteye ilan verirdik”', yayin: '2026-12-17T13:00:00+03:00', yt: 'bH0_WSXFeVU', eslesme: 'gazeteye ilan', konular: ['harita'] },
  { slug: 'hikaye-kuzen-2', baslik: 'Kuzen küstü, site de kapandı (Bölüm 2/2)', yayin: '2026-12-16T13:00:00+03:00', yt: 'cOJvTbYhdvI', eslesme: 'kuzen küstü', konular: ['web'] },
  { slug: 'hikaye-kuzen-1', baslik: 'Siteyi kuzeniniz mi yaptı? (Bölüm 1/2)', yayin: '2026-12-15T13:00:00+03:00', yt: 'pfEl2Qk0kY0', eslesme: 'kuzeniniz mi yaptı', konular: ['web'] },
  { slug: 'hikaye-google-ariyoruz', baslik: '“Google’dan arıyoruz, işletmeniz kapanacak” mı dediler?', yayin: '2026-12-14T13:00:00+03:00', yt: 'Y7uZ_ZNrJcs', eslesme: 'işletmeniz kapanacak', konular: ['harita'] },
  { slug: 'hikaye-harita-kapali', baslik: 'Dükkân açık ama Haritalar’da kapalı mı görünüyor?', yayin: '2026-12-13T13:00:00+03:00', yt: 'PCgMZ50M1FU', eslesme: 'haritalarda kapalı', konular: ['harita'] },
  { slug: 'hikaye-guvenli-degil', baslik: 'Yeni sitenize tarayıcı “Güvenli değil” mi diyor?', yayin: '2026-12-12T13:00:00+03:00', yt: 'b2gKSay1NpM', eslesme: 'tarayıcı güvenli değil', konular: ['web'] },
  { slug: 'hikaye-reklam-telefon', baslik: 'Reklam parası gidiyor, telefon neden çalmıyor?', yayin: '2026-12-11T13:00:00+03:00', yt: 'Q4gwe2ORljQ', eslesme: 'telefon neden çalmıyor', konular: ['google-ads'] },
  { slug: 'hikaye-bir-yildiz', baslik: 'Bir gecede 1 yıldızlı yorumlar mı geldi?', yayin: '2026-12-10T13:00:00+03:00', yt: 'XAbX_MloCmA', eslesme: '1 yıldızlı yorumlar', konular: ['harita'] },
  { slug: 'hikaye-reklam-hesabi', baslik: 'Ajans gitti, reklam hesabı da mı gitti?', yayin: '2026-12-09T13:00:00+03:00', yt: '8gQu8mHb4tg', eslesme: 'reklam hesabı da mı', konular: ['google-ads'] },
  { slug: 'hikaye-yorum-satin', baslik: 'Yorum satın almak neden ters teper?', yayin: '2026-12-08T13:00:00+03:00', yt: '2ya7h5UVwZQ', eslesme: 'yorum satın almak', konular: ['harita'] },
  { slug: 'hikaye-site-bahis', baslik: 'Sitenizin altında bahis yazıları mı çıkıyor?', yayin: '2026-12-07T13:00:00+03:00', yt: 'rXezQuHVaHA', eslesme: 'bahis yazıları', konular: ['web', 'seo'] },
  { slug: 'hikaye-ajans-sifre', baslik: 'Google profilinizin şifresi eski ajansta mı kaldı?', yayin: '2026-12-06T13:00:00+03:00', yt: 'r2O04Q6_9AM', eslesme: 'eski ajansta', konular: ['harita'] },
  // Paket 3 (25 Aralık 2026 – 4 Ocak 2027; yeni açılış + Google sesi)
  { slug: 'guzellik-instagram-iletisim', baslik: 'Müşteri profilinizden sizi tek dokunuşla arayabiliyor mu?', yayin: '2027-01-04T21:00:00+03:00', eslesme: 'tek dokunuşla arayabiliyor', konular: ['guzellik', 'sosyal'] },
  { slug: 'emlak-whatsapp-baglanti', baslik: 'İlanınıza bakan alıcı tek dokunuşla yazabiliyor mu?', yayin: '2027-01-01T21:00:00+03:00', eslesme: 'tek dokunuşla yazabiliyor', konular: ['emlak', 'sosyal'] },
  { slug: 'trafik-edinme', baslik: 'Sitenize gelenler Google’dan mı, Instagram’dan mı?', yayin: '2027-01-01T19:00:00+03:00', eslesme: 'sitenize gelenler', konular: ['web', 'seo'] },
  { slug: 'instagram-guvenlik', baslik: 'İşletme hesabınız bir mesajla çalınabilir mi?', yayin: '2026-12-31T19:00:00+03:00', eslesme: 'bir mesajla çalınabilir', konular: ['sosyal'] },
  { slug: 'dis-beyazlatma-oneri', baslik: 'Hastanız diş beyazlatma için Google’a ne soruyor?', yayin: '2026-12-30T21:00:00+03:00', eslesme: 'diş beyazlatma için', konular: ['dis', 'seo'] },
  { slug: 'site-haritasi', baslik: 'Google yeni sayfanızı nasıl buluyor?', yayin: '2026-12-30T19:00:00+03:00', eslesme: 'yeni sayfanızı', konular: ['seo', 'web'] },
  { slug: 'guzellik-yorum-qr', baslik: 'Müşteriniz salondan çıkmadan yorum bırakabiliyor mu?', yayin: '2026-12-28T21:00:00+03:00', eslesme: 'salondan çıkmadan', konular: ['guzellik', 'harita'] },
  { slug: 'ads-zaman-planlama', baslik: 'Reklamınız gece 3’te de mi yayında?', yayin: '2026-12-27T19:00:00+03:00', eslesme: 'gece 3te', konular: ['google-ads'] },
  { slug: 'sac-ekimi-dil', baslik: 'Yabancı hasta sitenizi kendi dilinde bulabiliyor mu?', yayin: '2026-12-25T21:00:00+03:00', eslesme: 'kendi dilinde', konular: ['sac-ekimi', 'web'] },
  { slug: 'isletme-hizmetler', baslik: 'Google profilinizde ne sattığınız yazıyor mu?', yayin: '2026-12-25T19:00:00+03:00', eslesme: 'ne sattığınız', konular: ['harita'] },
  { slug: 'yilbasi-ozel-saatler', baslik: 'Yılbaşında kapalıysanız Google bunu biliyor mu?', yayin: '2026-12-28T19:00:00+03:00', eslesme: 'yılbaşında kapalıysanız', konular: ['harita'] },
  { slug: 'ads-konum', baslik: 'Reklamınız başka şehirdekilere de mi gösteriliyor?', yayin: '2026-12-24T19:00:00+03:00', eslesme: 'başka şehirdekilere', konular: ['google-ads'] },
  { slug: 'dis-implant-oneri', baslik: 'Hastanız implant için Google’a ne soruyor?', yayin: '2026-12-23T21:00:00+03:00', eslesme: 'implant için', konular: ['dis', 'seo'] },
  { slug: 'isletme-kategori', baslik: 'Google sizi hangi işletme sanıyor?', yayin: '2026-12-23T19:00:00+03:00', eslesme: 'hangi işletme sanıyor', konular: ['harita'] },
  { slug: 'guzellik-uc-inanis', baslik: 'Salonların inandığı bu 3 cümle doğru mu?', yayin: '2026-12-21T21:00:00+03:00', eslesme: 'salonların inandığı', konular: ['guzellik', 'harita'] },
  { slug: 'guvenli-degil', baslik: 'Sitenizde “Güvenli değil” mi yazıyor?', yayin: '2026-12-21T19:00:00+03:00', eslesme: 'güvenli değil', konular: ['web'] },
  { slug: 'profil-performans', baslik: 'Geçen ay Google’dan kaç kişi sizi aradı?', yayin: '2026-12-20T19:00:00+03:00', eslesme: 'kaç kişi sizi aradı', konular: ['harita'] },
  { slug: 'emlak-alici', baslik: 'İlanınıza bakan alıcı ne görüyor?', yayin: '2026-12-18T21:00:00+03:00', eslesme: 'ilanınıza bakan', konular: ['emlak', 'web'] },
  { slug: 'ads-gunluk-butce', baslik: 'Google Ads günlük bütçenizin 2 katını harcayabilir mi?', yayin: '2026-12-18T19:00:00+03:00', eslesme: 'günlük bütçenizin', konular: ['google-ads'] },
  { slug: 'whatsapp-uzakta', baslik: 'Mesai dışında yazan müşteri cevapsız mı kalıyor?', yayin: '2026-12-17T19:00:00+03:00', eslesme: 'mesai dışında', konular: ['sosyal'] },
  { slug: 'yorum-bildir', baslik: 'Haksız yorumu sildirebilir misiniz?', yayin: '2026-12-16T19:00:00+03:00', eslesme: 'haksız yorumu', konular: ['harita'] },
  { slug: 'dis-5test', baslik: 'Kliniğinizin Google profili bu 5 testi geçiyor mu?', yayin: '2026-12-16T21:00:00+03:00', eslesme: 'kliniğinizin google profili', konular: ['dis', 'harita'] },
  { slug: 'guzellik-lazer-oneri', baslik: 'Müşteriniz lazer epilasyon için Google’a ne yazıyor?', yayin: '2026-12-14T21:00:00+03:00', eslesme: 'lazer epilasyon için', konular: ['guzellik', 'seo'] },
  { slug: 'yerel-siralama', baslik: 'Para verip Haritalar’da üste çıkabilir misiniz?', yayin: '2026-12-14T19:00:00+03:00', eslesme: 'üste çıkabilir', konular: ['harita', 'seo'] },
  { slug: 'kotu-yorum', baslik: 'Kötü yoruma nasıl cevap verilir?', yayin: '2026-12-13T19:00:00+03:00', eslesme: 'kötü yoruma', konular: ['harita'] },
  { slug: 'harita-igne', baslik: 'Hastanız yol tarifiyle yanlış kapıya mı gidiyor?', yayin: '2026-12-11T21:00:00+03:00', yt: 'AHfL3CqrDlQ', eslesme: 'yanlış kapıya', konular: ['sac-ekimi', 'harita'] },
  { slug: 'whatsapp-hizli-cevap', baslik: 'Aynı soruya her gün baştan mı yazıyorsunuz?', yayin: '2026-12-11T19:00:00+03:00', eslesme: 'aynı soruya', konular: ['sosyal'] },
  { slug: 'mobil-oncelik', baslik: 'Google sitenizin hangi sürümüne bakıyor?', yayin: '2026-12-10T19:00:00+03:00', eslesme: 'hangi sürümüne', konular: ['seo', 'web'] },
  { slug: 'arama-terimleri', baslik: 'Reklamınız hangi aramalarda çıkıyor?', yayin: '2026-12-09T19:00:00+03:00', eslesme: 'reklamınız hangi aramalarda', konular: ['google-ads'] },
  { slug: 'yorum-baglantisi', baslik: 'Memnun müşteriniz sizi Google’da bulamıyor mu?', yayin: '2026-12-07T19:00:00+03:00', yt: '2fw7qY0VaQ4', eslesme: 'memnun müşteriniz', konular: ['harita'] },
  { slug: 'google-dolandirici', baslik: '“Google’dan arıyoruz” diyen biri bilgi mi istedi?', yayin: '2026-12-06T19:00:00+03:00', yt: 'Kl1ssUEEoWQ', eslesme: 'diyen biri bilgi', konular: ['harita'] },
  { slug: 'dis-baslik-kontrol', baslik: 'Google başlığınız yarıda mı kesiliyor?', yayin: '2026-12-09T21:00:00+03:00', eslesme: 'başlığı yarıda', konular: ['dis', 'seo'] },
  { slug: 'guzellik-whatsapp-30sn', baslik: 'Tek dokunuşla randevu linki: 30 saniyede kurun', yayin: '2026-12-07T21:00:00+03:00', yt: 'e_r9m7c434Q', eslesme: 'tek dokunuşla', konular: ['guzellik', 'sosyal'] },
  { slug: 'guzellik-hangisi-reklam', baslik: 'Hangisi reklam? 3 saniyeniz var', yayin: '2026-12-04T21:00:00+03:00', yt: 'oWgLrUU20xA', eslesme: 'hangisi reklam', konular: ['guzellik', 'google-ads'] },
  { slug: 'aylik-rapor', baslik: 'Ajansınız ne yaptığını gösteriyor mu?', yayin: '2026-12-04T19:00:00+03:00', yt: 'fQiuKAvQFQY', konular: [] },
  { slug: 'web-sitesi-5-soru', baslik: '5 soruyu sormadan site yaptırmayın', yayin: '2026-12-03T19:00:00+03:00', yt: '6dqvAiceTxw', konular: ['web'] },
  { slug: 'dis-hasta-gozunden', baslik: 'Hastanız sizi böyle eliyor', yayin: '2026-12-02T21:00:00+03:00', yt: 'FRTnehI2OHc', eslesme: 'sizi böyle eliyor', konular: ['dis', 'web'] },
  { slug: 'yapay-zeka-oneri', baslik: 'ChatGPT sizi öneriyor mu?', yayin: '2026-12-02T19:00:00+03:00', yt: 'eIBLHGi_VWw', konular: ['yapay-zeka', 'seo'] },
  { slug: 'google-ads-butce', baslik: 'Reklam bütçeniz boşa mı gidiyor?', yayin: '2026-12-01T19:00:00+03:00', yt: 'uYRBMIjte7Q', konular: ['google-ads'] },
  { slug: 'dogru-yanlis', baslik: 'Doğru mu, yanlış mı? Salon ve klinikler için 3 inanış', yayin: '2026-12-01T13:42:00+03:00', yt: 'EoDyDkqJPNk', ig: 'DgZykI4goLd', eslesme: 'doğru mu, yanlış mı', konular: ['guzellik', 'dis', 'sosyal'] },
  { slug: 'guzellik-5-test', baslik: 'Güzellik merkeziniz bu 5 testi geçiyor mu?', yayin: '2026-12-01T13:41:00+03:00', yt: 'cjgW_15Gfjs', ig: 'DgZyaPfDU0R', eslesme: 'güzellik merkeziniz', konular: ['guzellik', 'harita'] },
  { slug: 'dis-google-oneri', baslik: 'Hastanız Google’a ne yazıyor?', yayin: '2026-12-01T13:40:00+03:00', yt: 'sz8fproJZ1U', ig: 'DgZyOhagZ0Z', eslesme: 'hastanız google', konular: ['dis', 'seo'] },
  { slug: 'instagram-google', baslik: 'Instagram gönderileriniz Google’da çıkıyor mu?', yayin: '2026-11-30T19:00:00+03:00', ig: 'DgXyOOYjzrE', yt: 'ANjPhLKCouo', konular: ['sosyal', 'seo'] },
]

const GUN = 86_400_000
const norm = (s: string) => s.toLocaleLowerCase('tr').replace(/[’'"]/g, '').replace(/\s+/g, ' ')

// Yayımlanmış Reels'ler (yeniden eskiye); YouTube'da herkese açık olanlara yt eklenir.
export async function kisaVideolar(): Promise<KisaVideo[]> {
  const shorts = (await kanalVideolari()).filter((v) => v.shorts)
  const simdi = Date.now()
  return REELS.filter((r) => Date.parse(r.yayin) <= simdi)
    .sort((a, b) => Date.parse(b.yayin) - Date.parse(a.yayin))
    .map((r) => {
      const yayin = Date.parse(r.yayin)
      // YouTube akışı (RSS) yalnızca son 15 videoyu verir: yazılı yt kimliği akıştan düşse de geçerli kalır
      // (yayından 1 gün sonra kesin herkese açıktır). eslesme yalnızca yayın tarihine yakın videolarda aranır, yanlış videoya bağlanmasın.
      const yt = (r.yt && (shorts.some((v) => v.id === r.yt) || simdi - yayin > GUN) ? r.yt : undefined)
        || (r.eslesme ? shorts.find((v) => { const t = Date.parse(v.tarih); return norm(v.baslik).includes(norm(r.eslesme!)) && t > yayin - 10 * GUN && t < yayin + 2 * GUN })?.id : undefined)
      return { anahtar: r.slug, baslik: r.baslik, kapak: `/video/kisa/${r.slug}.jpg`, yt, ig: r.ig, konular: r.konular, tarih: r.yayin }
    })
}
