# Ramses Dijital — ramsesdigital.com

Türkçe dijital pazarlama ajansı sitesi. Next.js 14 App Router + Tailwind + TypeScript. Sahibi teknik değil: cevaplar kısa, sade Türkçe.

## Çalıştırma / yayın
- Node: `export PATH="/opt/homebrew/bin:$PATH"`. Derleme: `npx next build`. Yerel test: `npx next start -p 3001` (bitince `lsof -ti tcp:3001 | xargs kill`).
- Vercel GitHub'a bağlı: `main`'e push = canlı yayın (~1,5 dk). Başka branch = Vercel önizleme (giriş ister).
- Commit mesajları Türkçe; sonunda istenen `Co-Authored-By` satırı.
- Yayından sonra yeni/değişen URL'leri IndexNow'a bildir: anahtar dosyası `public/76cf6c771437ad1a07a713cf4e3fe877.txt`, POST `https://api.indexnow.org/indexnow` (host, key, keyLocation, urlList).

## Kesin kurallar (kullanıcı kararları)
- **Tasarım/renk değişikliği önce onay.** Hero'ya dokunma. Yeni sayfalar mevcut bileşen ve sınıflarla yapılır.
- **Sitede açık fiyat yok** (₺ rakamı yazma). Fiyat için AI teklif hesaplayıcı: `SehirTeklifBolumu` / `/teklif-al`. Fiyat verisi sadece `src/lib/pricing.ts` (hesaplayıcı kullanır).
- **Uydurma yok:** istatistik, müşteri sonucu, sıralama garantisi, "orada ofisimiz var" yazma. Doğrulanmış: 50+ proje, 50+ müşteri, 5+ yıl, %96 memnuniyet, Google 5.0/5 (yorum sayısı yazılmaz). Ofis: İzmit (Kocaeli'de "yüz yüze görüşebiliriz" denebilir; diğer illerde "uzaktan").
- **Ekip ve yüz yok (23 Aralık 2026, kullanıcı kararı):** Sitede, Google İşletme'de ve sosyal medyada ekip bölümü, ekip fotoğrafı ve ekip üyesi adı bulunmaz. Blog yazarı "Ramses Dijital". "Ekibimiz" gibi genel ifade serbest.
- Avukat, eczane gibi reklam yasağı olan mesleklerde Google Ads önerilmez. Sağlıkta mevzuata uygun, iddiasız dil.
- Başka sitelerden metin kopyalanmaz (fikir/yapı serbest).
- Formlarda "Ortalama 2 saat içinde dönüş yapıyoruz" notu onaylı.
- **Yeni içerik (blog, sayfa, paylaşım) kendiliğinden üretilmez:** önce öneri, kullanıcı onayı, sonra birlikte üretim.
- **Renk/tema (25 Kasım 2026, onaylı):** Site açık tema. `<main>` = `.tema-acik.tema-site` (zemin mavinin açık tonları arasında yumuşak dalga, kartlar beyaz, yazı lacivert #0F1B2D, marka mavisi #2563EB). Her sayfanın ilk hero bölümü `tema-koyu tema-hero` (lacivert `--lacivert` #13284F, altı yumuşak geçiş); alt bilgi `--lacivert-alt` #0F2143. Bileşenler eski koyu sınıflarla yazılabilir, `globals.css` "AÇIK TEMA" kuralları çevirir; kendi koyu görünümünü koruyacak parça (telefon ekranı, videolu kart) `tema-koyu`. Yeni sayfanın ilk `<section>`'ı `relative pt-32 …` ise `tema-koyu tema-hero` ekle. Kapkaranlık geniş alan yok; bölüm geçişleri keskin çizgisiz.
- **Sade tasarım:** mobilde kartlar kompakt (`kart-kompakt`, iç boşluk ~16px), uzun listeler `<details>`; bölümler arası boşluk mobil ~64px / masaüstü ~96px (globals.css ortak kural). Yeni bölüm/kart bu kurallara uyar.

## pSEO yapısı (veri odaklı)
| Tür | Veri | Bileşen / rota |
|---|---|---|
| Büyük şehir × 6 hizmet (12 şehir, el yazımı) | `sehirSeo.ts`, `sehirHizmet.ts`, şehre özgü SSS/yazılım metni `sehirOzelSss.ts` | `src/app/{sehir}-{seo,google-ads,web-tasarim,dijital-pazarlama,reklam-ajansi,yazilim-ajansi}/page.tsx` |
| İl/ilçe SEO sayfaları (tek sayfa) | `src/lib/ilSeo.ts` (`yerel: true` = Kocaeli ilçeleri, `rehber` = /ilceler eşi; zengin ilçelerde `mahalleler`+`su` = semt haritası, Google önizleme ve video; sektörde `arama`/`slug` = telefonlu sektör vitrini) | `IlSeoSayfasi.tsx`, `src/app/{slug}-seo/page.tsx` (2 satır) |
| Marmara ilçe web tasarım rehberleri | `ilceler.ts`, `ilceDetay.ts` | `src/app/ilceler/[slug]` |
| Gebze ek hizmetler | sayfa içinde | `GebzeHizmetSayfasi.tsx` |
| Sektörler (12) | `src/lib/sektorler.ts` | `SektorSayfasi.tsx`, `/sektorler/[slug]` |
| Ücretsiz araçlar | `src/lib/araclar.ts` | `src/components/araclar/*`, `/araclar/*` |
| Blog | `posts.ts` + `postsKasim2026.ts` + `postsGundem2026.ts`; Google başlığı ≤60: `blogSeoBasliklari.ts`; yazıya göre animasyon/video/kısa cevap: `blogZenginlestirme.ts` | `/blog/[slug]` → `BlogIcerik` (`<div data-bilesen="ad|param"></div>` işaretleri, ekrana yaklaşınca yüklenir: `TembelGomulu`); yazı altı bağlantılar: `blogIcLinkler.ts` |

Yeni il eklemek: `ilSeo.ts`'e kayıt + 2 satırlık `page.tsx`. İl/ilçe SEO sayfalarının içeriği gerçekten değişince `ilSeo.ts` içindeki `IL_SEO_GUNCELLEME` tarihini (ya da tek kayıtta `guncelleme` alanını) güncelle: sayfadaki "Son güncelleme", şema `dateModified` ve site haritası `lastmod` buradan gelir; içerik değişmeden tarih oynatılmaz. Site haritası (`sitemap.ts`), footer (`Footer.tsx`), `/sehirler`, `llms.txt` (`src/app/llms.txt/route.ts` + `src/content/llms-temel.md`) ve blog bağlantıları listeyi otomatik alır.
**Öncelik: zengin ilçeler/muhitler** (kullanıcı kararı, 24 Kasım 2026). Her ilde önce varlıklı ilçeler; ileride 81 ilin zengin ilçeleri. Veri yoksa önce tek özgün SEO sayfası.
Benzerlik: aynı türdeki sayfalar arasında ana içerik benzerliği (site geneli bileşenler hariç, 5 kelimelik dizi) %40'ın altında kalmalı; şablon kopyası SSS/kart metni yazılmaz.
Kural: bir yerde hangi hizmet aranıyorsa (Search Console'da gösterim) ona ayrı sayfa; aranmıyorsa tek sayfa. Toplu, kopya içerikli sayfa açılmaz.

## Ortak bileşenler
`KisaOzet` (sayfa başı özet), `GooglePuanSatiri` (5.0 rozeti), `SehirTeklifBolumu`, `RelatedPages`, `ReviewsMarquee`, `SeoChecklist`, `KisaVideoSeridi` (YouTube kanalındaki Shorts'lar; ana sayfa, sektör, blog; liste `src/lib/youtube.ts` RSS ile kendiliğinden gelir, oynatma sitede `VideoOynatici`, sayfa `/videolar`), `CalendlyButton` (WhatsApp'a yönlendirir), `MobileContactBar` (mobil alt Ara/WhatsApp çubuğu), `KayanSerit` (sürüklenebilir şerit).

## Ölçüm
- GA4/Ads etiketi yalnızca ramsesdigital.com'da çalışır (layout.tsx hostname kontrolü); yerel testler raporu şişirmez.
- İç bağlantı kümesi: `IlceBaglantilari` (şehir SEO, şehir × hizmet ve ilçe sayfalarında, `ilSeo.ts` `ust.slug` ile otomatik).
- GA4 `G-JQWD80KVTJ` (mülk p531200144, oturum ramsesdigitalagency@gmail.com, authuser=2). Talep etkinliği `generate_lead` (method: whatsapp/telefon/whatsapp_form/whatsapp_ai/iletisim_formu) + Google Ads dönüşümü; `src/lib/tracking.ts`, `LeadTracker.tsx`. 18 Kasım 2026'dan itibaren ölçülüyor.
- Search Console: sc-domain:ramsesdigital.com (durmazcagatay@gmail.com). Bing Webmaster ve IndexNow kurulu.
- Zamanlanmış görevler: indeksleme isteği Pazartesi ve Perşembe 12:30 (`~/.claude/scheduled-tasks/ramses-indeksleme-pzt-per`), aylık il raporu (her ayın 1'i).

## Bekleyen işler (24 Kasım 2026)
- Derinleşme sırası: Kocaeli → İstanbul → Sakarya → İzmir → Ankara (24 Kasım'da hepsinin ilk turu yapıldı). Yeni ilçe/sektör sayfası yalnızca Search Console'da o ilçe/hizmet adıyla ~10+ gösterim varsa açılır.
- Sektör × şehir: `sektorSehir.ts`'de içerik yazılan şehir+meslek kombinasyonu otomatik sayfa olur (Kocaeli'de 10 sektör).
- Üst alan (hero) düzeni: solda başlık, sağda sayfaya özel telefon animasyonu (`src/components/telefon/*`, `GoogleAramaAnimasyonu`).
- Formlar ve asistan e-posta değil WhatsApp'a gönderir (`src/lib/whatsapp.ts`); e-posta (ramsesdijital@gmail.com) yalnızca iletişim, gizlilik ve çerez sayfalarında görünür.
- 1 Aralık aylık raporundan sonra İç Anadolu + Karadeniz için veri bazlı karar.
- "Kocaeli web tasarım" aramasında /kocaeli-web-tasarim ile /hizmetler/web-tasarim-kocaeli yarışıyor (1 Aralık 2026): 2–3 hafta dokunulmaz; 1 Ocak aylık il raporundaki karşılaştırmaya göre karar, değişiklik kullanıcı onayıyla.
- Zengin ilçe sayfalarında başlık kalıbı ve özgün içerik payı (30 Kasım 2026 denetimi): karar aylık il raporundaki "Zengin ilçe sayfaları" tablosuna göre verilecek; veri olmadan başlık/içerik değiştirilmez.
- Instagram (@ramsesdijital) 3 Aralık 2026'dan beri yalnız Reels odaklı: kaydırmalı gönderi + hikâye görevleri duraklatıldı (yeni hesapta erişim ~0; takipçi birkaç yüze çıkınca haftada 1–2 kaydırmalı önerilecek). Gönderi kuralları yine `~/ramses-video/gonderi/DOLU_KAYDIRMALI.md`.
- YouTube kanalı @RamsesDijital (30 Kasım 2026): her gün Reels ile aynı video 19:00 Shorts; yatay eğitim görevi `ramses-youtube-yatay` 3 Aralık 2026dan beri DURAKLATILDI (yatay 0–6 izlenme; önce kendi sesli Shorts, ~100–200 abonede ayda 1 yatay düşünülür). Video kalıbı `~/ramses-video/src/ShortsYeni.tsx` (dikey) ve `YatayEgitim.tsx` (yatay); takvim `~/ramses-video/youtube-takvimi.md`. Site alt bilgisinde YouTube bağlantısı var.
- Haftalık trend blog (29 Kasım 2026; 2 Aralık 2026dan beri Perşembe 15:00): her Perşembe `ramses-haftalik-trend-blog` görevi `blog/<tarih>-<slug>` dalında taslak hazırlar; kullanıcı "blog yayına al" derse dalı main'e merge + push + IndexNow. Kayıt: `.paylasim/blog-gecmisi.md`.
