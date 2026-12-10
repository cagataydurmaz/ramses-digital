import type { Post } from './posts'

// Kasım 2026 gündem yazıları: Google AI Modu, ChatGPT reklamları, reklam yönetmeliği,
// İstanbul'un prestijli semtlerinde yerel SEO ve 2027 pazarlama takvimi.
// Sitede açık fiyat yazılmaz; uydurma istatistik, müşteri sonucu veya sıralama garantisi yok.
// Görseller telifsiz kaynaklardan (Unsplash, Pexels, Pixabay) alınıp sitede barındırılır.

const YAZAR = 'Çağatay Durmaz'
const ROL = 'İş Geliştirme ve Yapay Zekâ Lideri'
const TARIH = '2026-11-25'

export const gundem2026Postlari: Post[] = [
  // ─── 1. GOOGLE AI MODU ───────────────────────────────────────────────────
  {
    slug: 'google-ai-modu-seo-rehberi',
    coverImage: '/gorseller/blog/google-ai-modu.webp',
    title: 'Google AI Modu Türkiye’de: SEO’nuzu Nasıl Etkiler, Ne Yapmalısınız?',
    excerpt:
      'Google’ın yapay zekâ destekli arama modu Türkiye’de kullanımda. AI Modu ile klasik arama arasındaki fark, işletmeniz için ne değiştiği ve AI Modu’nda kaynak olarak gösterilmek için yapılacaklar.',
    category: 'SEO',
    categoryColor: 'blue',
    emoji: '🤖',
    coverGradient: 'from-blue-500/10 to-blue-900/5',
    readTime: 7,
    date: TARIH,
    author: YAZAR,
    authorRole: ROL,
    tags: ['Google AI Modu', 'SEO', 'Yapay Zekâ Arama', 'AI Bakışı', 'Yerel SEO'],
    content: `
      <div class="callout">
        <span class="callout-title">Kısa cevap</span>
        <p>Google AI Modu, soruya web sayfalarından derlenmiş bir yapay zekâ cevabı veren yeni bir arama görünümü. Türkiye’de Şubat 2026’dan beri kademeli olarak kullanımda. Bu modda öne çıkmanın ayrı bir “düğmesi” yok: <strong>net cevap veren sayfalar, eksiksiz bir Google İşletme Profili ve her yerde tutarlı işletme bilgisi</strong> hem klasik aramada hem AI Modu’nda kaynak gösterilme şansınızı artırır.</p>
      </div>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">Şubat 2026</span><span class="stat-label">AI Modu ve AI Bakışı Türkiye’de kademeli olarak açıldı</span></div>
        <div class="stat-card"><span class="stat-number">3</span><span class="stat-label">Arama görünümü: klasik sonuçlar, AI Bakışı, AI Modu</span></div>
        <div class="stat-card"><span class="stat-number emerald">Aynı temel</span><span class="stat-label">Üçünde de görünmenin yolu iyi SEO’dan geçer</span></div>
      </div>

      <h2>AI Modu Nedir, Klasik Aramadan Farkı Ne?</h2>
      <p>Klasik aramada Google size on mavi bağlantı ve bir harita gösterir; seçimi siz yaparsınız. AI Modu’nda ise sorunuzu sohbet eder gibi yazarsınız, Google birden fazla sayfayı tarayıp derli toplu bir cevap hazırlar ve cevabın yanında kaynak sitelere bağlantı verir. Ek sorular sorarak aramayı daraltabilirsiniz.</p>
      <table>
        <thead><tr><th></th><th>Klasik arama</th><th>AI Bakışı</th><th>AI Modu</th></tr></thead>
        <tbody>
          <tr><td>Nerede çıkar?</td><td>Arama sonuçları</td><td>Sonuçların en üstünde kısa özet</td><td>Ayrı sekme / sohbet görünümü</td></tr>
          <tr><td>Kullanıcı ne görür?</td><td>Bağlantılar, harita, reklamlar</td><td>Birkaç paragraflık özet + kaynaklar</td><td>Ayrıntılı cevap, takip soruları, kaynaklar</td></tr>
          <tr><td>Siteniz nasıl görünür?</td><td>Sıralamadaki yeriyle</td><td>Kaynak bağlantısı olarak</td><td>Kaynak bağlantısı veya önerilen işletme olarak</td></tr>
          <tr><td>Belirleyici olan</td><td>İçerik, teknik SEO, bağlantılar</td><td>Soruya net cevap veren içerik</td><td>Net cevap + güvenilir, tutarlı bilgi</td></tr>
        </tbody>
      </table>

      <h2>İşletmeniz İçin Ne Değişiyor?</h2>
      <ul>
        <li><strong>Bilgi aramalarında tıklama azalabilir:</strong> “SEO nedir”, “kira artışı nasıl hesaplanır” gibi sorulara kullanıcı cevabı sayfada okuyabilir. Bu tür içeriklerde amaç, kaynak olarak anılmak ve marka bilinirliğidir.</li>
        <li><strong>Karar aramaları hâlâ size gelir:</strong> “Beşiktaş’ta randevulu diş kliniği”, “İzmit’te web tasarım ajansı” gibi aramalarda kullanıcı sonunda bir işletme seçer. AI Modu burada seçenekleri karşılaştırır; sizin bilginiz net değilse listeye girmezsiniz.</li>
        <li><strong>Yerel aramalarda harita ve işletme profili belirleyici kalır:</strong> Adres, çalışma saati, yorumlar ve fotoğraflar AI cevaplarında da kullanılır.</li>
        <li><strong>Tutarsız bilgi zarar verir:</strong> Sitede bir telefon, haritada başka bir telefon, sosyal medyada eski adres… Yapay zekâ çelişkili bilgiyi olan işletmeyi önermekte çekingen davranır.</li>
      </ul>

      <h2>AI Modu’nda Kaynak Gösterilmek İçin 8 Adım</h2>
      <table>
        <thead><tr><th>Yapılacak</th><th>Neden?</th><th>Kendiniz nasıl kontrol edersiniz?</th></tr></thead>
        <tbody>
          <tr><td>Her hizmet için ayrı, net bir sayfa</td><td>Yapay zekâ “hangi işletme ne yapıyor” sorusunu sayfalardan okur</td><td>Sitede her hizmetin kendi adresi var mı?</td></tr>
          <tr><td>Sayfanın başında 2–3 cümlelik kısa cevap</td><td>Özetlerde en kolay alıntılanan kısım budur</td><td>İlk paragraf tek başına soruyu cevaplıyor mu?</td></tr>
          <tr><td>Gerçek müşteri sorularıyla SSS</td><td>AI Modu takip sorularıyla çalışır</td><td>WhatsApp’ta en sık gelen 5 soru sitede cevaplı mı?</td></tr>
          <tr><td>Eksiksiz Google İşletme Profili</td><td>Yerel önerilerin ana veri kaynağı</td><td>Kategori, saat, fotoğraf, hizmetler dolu mu?</td></tr>
          <tr><td>Yorumlara düzenli yanıt</td><td>Güven sinyali; yorum içerikleri cevaplarda özetlenebilir</td><td>Son 10 yoruma cevap verilmiş mi?</td></tr>
          <tr><td>Her yerde aynı ad, adres, telefon</td><td>Çelişkili bilgi önerilme şansını düşürür</td><td>Site, harita, sosyal medya ve rehber siteleri aynı mı?</td></tr>
          <tr><td>Yapılandırılmış veri (schema)</td><td>İşletme bilgisini makinenin okuyacağı biçimde verir</td><td><a href="/blog/schema-markup-jsonld-rehberi">Schema rehberimizdeki</a> testle bakın</td></tr>
          <tr><td>Uzman ve yazar bilgisi</td><td>Kimin söylediği, ne söylendiği kadar önemli</td><td>İçeriklerde yazar ve uzmanlık bilgisi var mı?</td></tr>
        </tbody>
      </table>

      <div data-bilesen="video|chatgpt-oneri|Kısa video: Yapay zekâ işletmenizi önerir mi? (Aynı mantık Google AI Modu için de geçerli.)"></div>

      <div data-bilesen="ai-modu"></div>

      <h2>5 Dakikalık Test: AI Modu Sizi Görüyor mu?</h2>
      <ol>
        <li>Telefonda Google uygulamasını açın, AI Modu sekmesine geçin.</li>
        <li>Müşterinizin soracağı gibi yazın: “Ataşehir’de çocuklar için iyi bir diş kliniği önerir misin?”</li>
        <li>Önerilen işletmelere ve kaynak gösterilen sitelere bakın. Siz var mısınız?</li>
        <li>Varsanız hangi bilginizi kullanmış (yorum, hizmet sayfası, harita)? Yoksa öne çıkanların sizden farkı ne?</li>
        <li>Aynı soruyu ilçe ve hizmet değiştirerek 3–4 kez tekrarlayın; not alın.</li>
      </ol>

      <h2>Sonucu Nasıl Ölçersiniz?</h2>
      <p>Search Console’da AI Modu için ayrı bir rapor bulunmuyor; bu görünümden gelen tıklama ve gösterimler genel arama verisinin içinde yer alıyor. Bu yüzden üç kaynağa birlikte bakmak gerekir:</p>
      <ul>
        <li><strong>Search Console:</strong> Soru biçimindeki ve uzun aramalardaki gösterim artışı.</li>
        <li><strong>Google İşletme Profili:</strong> Arama, yol tarifi ve web sitesi tıklamaları.</li>
        <li><strong>Müşteriye sormak:</strong> “Bizi nereden buldunuz?” sorusuna “Google’a sordum” veya “yapay zekâ önerdi” cevabı gelmeye başladı mı?</li>
      </ul>

      <h2>Sık Sorulan Sorular</h2>
      <h3>AI Modu SEO’yu bitirir mi?</h3>
      <p>Hayır. AI Modu cevaplarını web sayfalarından derliyor; iyi yapılandırılmış, güvenilir ve güncel sayfalar kaynak olmaya devam ediyor. Değişen, sadece sıralamaya değil, kaynak gösterilmeye de odaklanmak gerektiği.</p>
      <h3>AI Modu’na ayrıca başvurmak veya kayıt olmak gerekir mi?</h3>
      <p>Gerekmez. Google’ın dizininde olan ve kurallara uygun her sayfa kaynak olabilir. Sayfalarınızın dizinde olduğunu <a href="/blog/google-search-console-rehberi">Search Console</a> ile kontrol edin.</p>
      <h3>Küçük bir yerel işletme için de önemli mi?</h3>
      <p>Evet, özellikle yerel aramalarda. Kullanıcı “yakınımda”, “en iyi”, “randevulu” gibi sorularla seçenek istediğinde işletme profili ve yorumlar doğrudan cevabın parçası olur. Kontrol listesi için <a href="/blog/yerel-isletme-aeo-geo-kontrol-listesi">yerel işletmeler için Google ve yapay zekâ kontrol listemize</a> bakın.</p>
      <h3>AI Bakışı ile AI Modu aynı şey mi?</h3>
      <p>İkisi de yapay zekâ ile cevap üretir; AI Bakışı normal arama sonuçlarının üstünde kısa bir özet, AI Modu ise ayrı ve sohbet şeklinde bir arama görünümüdür. AI Bakışı için ayrıntılar <a href="/blog/google-ai-overviews-nasil-gorunulur">bu yazımızda</a>.</p>

      <h3>Sonuç</h3>
      <p>AI Modu’nda öne çıkmak için yeni bir hile yok; net, güvenilir ve tutarlı bilgi her zamankinden daha değerli. Sitenizin bugünkü durumunu görmek için <a href="/seo-analiz">ücretsiz SEO analizi</a> ile başlayabilir, yerel ve yapay zekâ aramalarına uygun bir plan için <a href="/hizmetler/seo">SEO hizmetimizi</a> inceleyebilirsiniz.</p>
    `,
  },

  // ─── 2. CHATGPT REKLAMLARI ───────────────────────────────────────────────
  {
    slug: 'chatgpt-reklamlari-turkiye',
    coverImage: '/gorseller/blog/chatgpt-reklamlari.webp',
    title: 'ChatGPT Reklamları Türkiye’de: Nasıl Çalışır, Kimler Denemeli?',
    excerpt:
      'ChatGPT’de “Sponsorlu” etiketli reklamlar Türkiye’de de gösterilmeye başladı. Reklamların nerede çıktığı, Google Ads’ten farkı, hangi işletmelerin denemesi mantıklı ve başlamadan önce kontrol edilecekler.',
    category: 'Strateji',
    categoryColor: 'violet',
    emoji: '💬',
    coverGradient: 'from-violet-500/10 to-violet-900/5',
    readTime: 6,
    date: TARIH,
    author: YAZAR,
    authorRole: ROL,
    tags: ['ChatGPT Reklamları', 'ChatGPT Ads', 'Dijital Reklam', 'Yapay Zekâ', 'Google Ads'],
    content: `
      <div class="callout">
        <span class="callout-title">Kısa cevap</span>
        <p>OpenAI, ChatGPT’de reklam göstermeye başladı ve sektör kaynaklarına göre Türkiye’deki işletmeler Eylül 2026’dan beri reklam hesabı açabiliyor. Reklamlar cevabın altında <strong>“Sponsorlu”</strong> etiketiyle çıkıyor. Yeni bir kanal olduğu için en mantıklısı <strong>küçük bir test bütçesi ve net ölçümle</strong> başlamak; ana bütçeyi kanıtlanmış kanallardan (Google Ads, Meta) çekmemek.</p>
      </div>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">Eylül 2026</span><span class="stat-label">Türkiye’nin reklam paneline eklendiği bildirildi</span></div>
        <div class="stat-card"><span class="stat-number">Sponsorlu</span><span class="stat-label">Reklamlar cevabın altında, etiketli gösterilir</span></div>
        <div class="stat-card"><span class="stat-number violet">Test</span><span class="stat-label">Yeni kanal: önce küçük deneme, sonra karar</span></div>
      </div>

      <h2>ChatGPT Reklamları Nasıl Çalışıyor?</h2>
      <p>Kullanıcı ChatGPT’ye bir soru sorduğunda, konuşmayla ilgili bir reklam cevabın altında ayrı bir kutuda gösterilebiliyor. OpenAI’ın açıklamasına göre reklamlar cevabın içeriğini etkilemiyor; reklam, cevaptan ayrı ve “Sponsorlu” olarak işaretli duruyor. Kaynaklara göre reklamlar ücretsiz ve düşük ücretli paketleri kullananlara gösteriliyor; ücretli üst paketlerde reklam yok.</p>

      <h2>Google Ads ile ChatGPT Reklamları Arasındaki Fark</h2>
      <table>
        <thead><tr><th></th><th>Google Ads</th><th>ChatGPT reklamları</th></tr></thead>
        <tbody>
          <tr><td>Kullanıcının niyeti</td><td>Arıyor; çoğu zaman satın almaya yakın</td><td>Soru soruyor, araştırıyor, karşılaştırıyor</td></tr>
          <tr><td>Hedefleme</td><td>Anahtar kelime, konum, saat, kitle</td><td>Konuşmanın konusu ve bağlamı</td></tr>
          <tr><td>Kanal olgunluğu</td><td>Yıllardır oturmuş, verisi bol</td><td>Yeni; araçlar ve raporlar gelişiyor</td></tr>
          <tr><td>Ölçüm</td><td>Telefon, form, WhatsApp, satış takibi oturmuş</td><td>Siteye gelen trafik ve dönüşümler ayrıca kurulmalı</td></tr>
          <tr><td>En uygun kullanım</td><td>Hemen müşteri, yerel talep</td><td>Araştırma süreci uzun ürün ve hizmetler, marka bilinirliği</td></tr>
        </tbody>
      </table>


      <div data-bilesen="chatgpt-reklam"></div>

      <h2>Kimler Denemeli, Kimler Beklemeli?</h2>
      <table>
        <thead><tr><th>İşletme türü</th><th>Öneri</th><th>Neden?</th></tr></thead>
        <tbody>
          <tr><td>E-ticaret, karşılaştırılarak alınan ürünler</td><td>Küçük testle deneyin</td><td>İnsanlar ChatGPT’ye “hangi model daha iyi” diye soruyor</td></tr>
          <tr><td>Eğitim, kurs, yazılım hizmetleri</td><td>Deneyin</td><td>Karar süreci uzun; araştırma aşamasında görünmek değerli</td></tr>
          <tr><td>Turizm ve konaklama</td><td>Sezon öncesi test edin</td><td>Tatil planı yapan kullanıcı sorularla ilerliyor</td></tr>
          <tr><td>Mahalle esnafı, acil yerel hizmet</td><td>Şimdilik bekleyin</td><td>Google Haritalar ve yerel arama reklamı çok daha doğrudan sonuç verir</td></tr>
          <tr><td>Sağlık, hukuk, finans</td><td>Önce politikayı okuyun</td><td>Bu sektörler reklam platformlarında genelde kısıtlı; avukatlar için zaten mesleki reklam yasağı var</td></tr>
        </tbody>
      </table>

      <h2>Başlamadan Önce 6 Kontrol</h2>
      <ol>
        <li><strong>İşletme doğrulaması ve fatura bilgisi:</strong> Reklam hakkı, faturalandırılan şirketin kayıtlı olduğu ülkeye göre belirleniyor.</li>
        <li><strong>Açılış sayfası:</strong> Reklamın götürdüğü sayfa, kullanıcının sorduğu soruya doğrudan cevap vermeli.</li>
        <li><strong>Ölçüm:</strong> Bu kanaldan gelen ziyaretçiyi ayrı takip edin (UTM etiketi, form ve WhatsApp dönüşümleri).</li>
        <li><strong>Test bütçesi:</strong> Ana bütçenin küçük bir kısmıyla, süresi belli bir deneme yapın.</li>
        <li><strong>Karşılaştırma ölçütü:</strong> Talep başına maliyeti Google Ads ve Meta reklamlarınızla aynı ölçüyle kıyaslayın.</li>
        <li><strong>Güncel politika:</strong> Sektörünüzün reklam kurallarını OpenAI’ın reklam politikası sayfasından kontrol edin; kurallar yeni kanal olduğu için sık güncelleniyor.</li>
      </ol>

      <div class="callout">
        <span class="callout-title">Reklam vermeden ChatGPT’de görünmek</span>
        <p>ChatGPT’nin cevaplarında reklamsız, doğal olarak önerilmek de mümkün; bunun yolu net, güvenilir ve tutarlı işletme bilgisinden geçer. Ayrıntılar: <a href="/blog/geo-nedir-chatgpt-yapay-zeka-aramalarda-gorunurluk">GEO rehberi: ChatGPT aramalarında görünür olmak</a>.</p>
      </div>

      <div data-bilesen="video|chatgpt-oneri|Kısa video: ChatGPT işletmenizi reklamsız önerir mi?"></div>

      <h2>Sık Sorulan Sorular</h2>
      <h3>ChatGPT reklamları cevabı etkiliyor mu?</h3>
      <p>OpenAI’ın açıklamasına göre hayır; reklam cevaptan ayrı gösteriliyor ve etiketli. Yine de kullanıcıların reklamla cevabı ayırt edebileceği net ve dürüst bir reklam metni yazmak önemli.</p>
      <h3>Ajans olmadan reklam verilebilir mi?</h3>
      <p>Evet, aracı zorunlu değil. Ajans desteği daha çok ölçüm kurulumu, açılış sayfası ve diğer kanallarla karşılaştırma için faydalı olur.</p>
      <h3>Google Ads’i bırakıp ChatGPT’ye mi geçmeliyim?</h3>
      <p>Hayır. Şu an için ChatGPT reklamları tamamlayıcı bir deneme kanalı. Hemen müşteri getiren arama ve harita reklamlarınızı koruyun; bütçe planı için <a href="/blog/google-ads-fiyatlari-2026">Google Ads fiyatları 2026</a> yazımıza bakın.</p>

      <h3>Sonuç</h3>
      <p>ChatGPT reklamları, araştırma aşamasındaki müşteriye ulaşmak için yeni ve henüz olgunlaşmakta olan bir kanal. Denemek isterseniz önce ölçümü kurun, küçük bir testle başlayın ve sonuçları diğer kanallarınızla aynı ölçüyle kıyaslayın. Kanal seçimi ve kurulum için <a href="/teklif-al">AI teklif hesaplayıcı</a> ile ihtiyacınızı belirleyebilir ya da bize WhatsApp’tan yazabilirsiniz.</p>
    `,
  },

  // ─── 3. REKLAM YÖNETMELİĞİ 2026 ──────────────────────────────────────────
  {
    slug: 'reklam-yonetmeligi-2026-isletmeler',
    coverImage: '/gorseller/blog/reklam-yonetmeligi-influencer.webp',
    title: 'Yeni Reklam Yönetmeliği 2026: Influencer, Yapay Zekâ ve Kampanya Kuralları',
    excerpt:
      '1 Ağustos 2026’da yürürlüğe giren reklam yönetmeliği değişiklikleri: influencer paylaşımlarında “reklam” ibaresi, yapay zekâ ile üretilen kişiler, çevre iddiaları ve işletmelerin sosyal medyada dikkat etmesi gerekenler.',
    category: 'Strateji',
    categoryColor: 'violet',
    emoji: '⚖️',
    coverGradient: 'from-violet-500/10 to-violet-900/5',
    readTime: 7,
    date: TARIH,
    author: YAZAR,
    authorRole: ROL,
    tags: ['Reklam Yönetmeliği', 'Influencer', 'Ticaret Bakanlığı', 'Yapay Zekâ', 'Sosyal Medya'],
    content: `
      <div class="callout">
        <span class="callout-title">Kısa cevap</span>
        <p>Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği’nde yapılan değişiklik <strong>1 Temmuz 2026</strong> tarihli Resmî Gazete’de (sayı 33297) yayımlandı ve <strong>1 Ağustos 2026</strong>’da yürürlüğe girdi. İşletmeler için en önemli üç başlık: influencer iş birliklerinde açık <strong>“reklam” veya “tanıtım”</strong> ibaresi, yapay zekâ ile üretilmiş gerçek kişi görüntülerine yasak ve açıklamasız genel “çevre dostu” iddialarına sınır.</p>
      </div>
      <p><em>Bu yazı bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Kampanya öncesi Resmî Gazete’deki güncel metni kontrol edin veya bir hukukçuya danışın.</em></p>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">1 Temmuz 2026</span><span class="stat-label">Resmî Gazete’de yayım (sayı 33297)</span></div>
        <div class="stat-card"><span class="stat-number">1 Ağustos 2026</span><span class="stat-label">Yeni kuralların yürürlük tarihi</span></div>
        <div class="stat-card"><span class="stat-number violet">“Reklam”</span><span class="stat-label">Menfaat karşılığı paylaşımlarda açık ibare zorunlu</span></div>
      </div>

      <h2>Ne Değişti? Özet Tablo</h2>
      <table>
        <thead><tr><th>Değişiklik</th><th>Ne anlama geliyor?</th><th>İşletme ne yapmalı?</th></tr></thead>
        <tbody>
          <tr><td>Influencer paylaşımlarında “reklam” veya “tanıtım” ibaresi</td><td>Para, hediye ürün, indirim, ücretsiz hizmet ya da etkinlik daveti gibi her türlü menfaat karşılığı paylaşım reklam sayılır</td><td>İş birliği anlaşmasına ibarenin nasıl ve nerede kullanılacağını yazın; paylaşımı yayından önce kontrol edin</td></tr>
          <tr><td>Yapay zekâ ile üretilmiş gerçek kişi kopyaları</td><td>Gerçek bir kişinin yapay zekâ ile üretilmiş görüntüsüyle “ürünü kullandı, tavsiye ediyor” izlenimi vermek yasak</td><td>Ünlü veya müşteri yüzü taklit eden yapay zekâ görselleri kullanmayın</td></tr>
          <tr><td>Yapay zekâ karakterleri</td><td>Gerçek kişi sanılabilecek yapay zekâ karakterlerinin yapay olduğu açıkça belirtilmeli</td><td>Yapay zekâ ile üretilen sunucu, model veya “müşteri” varsa bunu reklamda yazın</td></tr>
          <tr><td>Çevre iddiaları</td><td>“Çevre dostu”, “doğa dostu” gibi genel ifadeler açıklamasız kullanılamaz</td><td>İddianın neye dayandığını (belge, ölçüm, malzeme) reklamda veya bağlantılı sayfada açıklayın</td></tr>
          <tr><td>İndirim ve kampanya duyuruları</td><td>İndirim duyurularına ilişkin kurallar da güncellendi; indirimden önceki fiyatın doğru gösterilmesi zaten zorunluydu</td><td>Kampanya metinlerinde “önceki fiyat” ve süre bilgisini güncel kurallara göre kontrol edin</td></tr>
        </tbody>
      </table>


      <h2>Sektörünüze Göre Dikkat Edilecekler</h2>
      <table>
        <thead><tr><th>Sektör</th><th>En sık risk</th><th>Önerimiz</th></tr></thead>
        <tbody>
          <tr><td>Restoran ve kafe</td><td>Davetle gelen fenomenin paylaşımında ibare olmaması</td><td>Davet mesajında “paylaşımda reklam ibaresi kullanılacaktır” notu</td></tr>
          <tr><td>Güzellik ve estetik</td><td>Yapay zekâ ile düzenlenmiş “önce-sonra” görselleri, gerçek sanılan yapay modeller</td><td>Gerçek ve onaylı görseller; sağlık reklam kurallarına ayrıca uyum</td></tr>
          <tr><td>E-ticaret</td><td>İndirim duyuruları, “çevre dostu ürün” gibi genel iddialar</td><td>Fiyat geçmişini ve iddiaların dayanağını kayıt altında tutun</td></tr>
          <tr><td>Sağlık kuruluşları</td><td>Tanıtım ile reklam yasağı arasındaki sınır</td><td>Sağlık mevzuatı ayrıca bağlayıcı; iddiasız, bilgilendirici dil</td></tr>
          <tr><td>Avukatlar</td><td>Influencer veya ücretli tanıtım</td><td>Avukatlık mevzuatı reklamı yasaklar; görünürlük içerik ve SEO ile kurulur (<a href="/blog/avukatlar-icin-dijital-pazarlama-seo-rehberi">rehber</a>)</td></tr>
        </tbody>
      </table>

      <div data-bilesen="reklam-etiketi"></div>

      <h2>Paylaşım Öncesi Kontrol Listesi</h2>
      <ul>
        <li>Bu paylaşım karşılığında para, ürün, indirim veya davet verildi mi? Evetse <strong>“reklam” veya “tanıtım”</strong> ibaresi var mı ve ilk bakışta görünüyor mu?</li>
        <li>Görselde veya videoda yapay zekâ ile üretilmiş bir kişi var mı? Varsa bu açıkça belirtilmiş mi?</li>
        <li>Gerçek bir kişinin (ünlü, müşteri, çalışan) izni olmadan yapay zekâ ile üretilmiş görüntüsü kullanılıyor mu?</li>
        <li>“En iyi”, “çevre dostu”, “garantili” gibi iddiaların dayanağı açıklanmış mı?</li>
        <li>İndirim varsa önceki fiyat ve kampanya süresi doğru mu?</li>
        <li>Sağlık veya hukuk gibi ayrıca düzenlenen bir sektördeyseniz kendi meslek kurallarınıza uygun mu?</li>
      </ul>

      <div class="callout">
        <span class="callout-title">Neden önemli?</span>
        <p>Kurallara aykırı reklamlar için Reklam Kurulu durdurma ve idari para cezası kararı verebilir. Influencer iş birliklerinde sorumluluk yalnızca içerik üreticisinde değil, reklamı veren işletmede de olabilir.</p>
      </div>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Ücret ödemedim, sadece ürün gönderdim. Yine reklam mı?</h3>
      <p>Haberlere yansıyan düzenlemeye göre evet; hediye ürün, indirim veya etkinlik daveti gibi menfaatler de kapsamda. Paylaşımda ibare kullanılmalı.</p>
      <h3>Kendi hesabımızdan yaptığımız paylaşımlar da kapsamda mı?</h3>
      <p>İşletmenin kendi hesabındaki tanıtım zaten reklamdır ve genel reklam kurallarına (doğruluk, kanıtlanabilir iddia) uymalıdır. Yeni değişiklik özellikle üçüncü kişilerin menfaat karşılığı yaptığı paylaşımları netleştiriyor.</p>
      <h3>Yapay zekâ ile ürettiğimiz ürün görsellerini kullanabilir miyiz?</h3>
      <p>Ürün görselinin kendisi değil, gerçek kişi taklidi ve yanıltıcılık sorun. Yapay zekâ ile üretilmiş kişi kullanıyorsanız bunu belirtin; gerçek bir kişinin izinsiz kopyasını hiç kullanmayın.</p>

      <h3>Sonuç</h3>
      <p>Yeni kurallar şeffaflığı öne çıkarıyor: kimin para aldığı, neyin yapay zekâ ile üretildiği ve iddiaların neye dayandığı açık olmalı. Influencer seçimi ve iş birliği süreci için <a href="/blog/influencer-ile-calismak-2026">Influencer ile Çalışmak 2026</a> rehberimize bakabilir, kurallara uygun içerik planı için <a href="/hizmetler/sosyal-medya">sosyal medya yönetimi</a> ve <a href="/hizmetler/meta-reklam">Instagram & Facebook reklamları</a> hizmetlerimizi inceleyebilirsiniz.</p>
    `,
  },

  // ─── 4. İSTANBUL PRESTİJLİ SEMTLER YEREL SEO ─────────────────────────────
  {
    slug: 'istanbul-prestijli-semtler-yerel-seo',
    coverImage: '/gorseller/blog/istanbul-ortakoy.webp',
    title: 'Beşiktaş, Sarıyer, Göktürk: İstanbul’un Prestijli Semtlerinde Yerel SEO',
    excerpt:
      'Bebek, Etiler, Nişantaşı, Zekeriyaköy, Göktürk… İstanbul’un prestijli semtlerinde müşteri nasıl arıyor, neye bakıyor? Klinik, butik, restoran ve emlak işletmeleri için semt bazında yerel SEO rehberi.',
    category: 'SEO',
    categoryColor: 'blue',
    emoji: '🌉',
    coverGradient: 'from-blue-500/10 to-blue-900/5',
    readTime: 7,
    date: TARIH,
    author: YAZAR,
    authorRole: ROL,
    tags: ['İstanbul SEO', 'Yerel SEO', 'Beşiktaş', 'Sarıyer', 'Göktürk', 'Google Haritalar'],
    content: `
      <div class="callout">
        <span class="callout-title">Kısa cevap</span>
        <p>İstanbul’un prestijli semtlerinde müşteri çoğu zaman ilçe adıyla değil <strong>semt adıyla</strong> arar: “etiler diş kliniği”, “zekeriyaköy veteriner”, “nişantaşı estetik”. Bu semtlerde öne çıkmak için işletme profilinde ve sitede semtin adı, net hizmet sayfaları, kaliteli fotoğraflar ve düzenli yanıtlanmış yorumlar belirleyicidir.</p>
      </div>

      <figure>
        <video src="/video/blog/bogaz-fsm-koprusu.mp4" poster="/video/blog/bogaz-fsm-koprusu.jpg" autoplay muted loop playsinline preload="none"></video>
        <figcaption>Boğaz kıyısı, Fatih Sultan Mehmet Köprüsü çevresi. Video: Pexels</figcaption>
      </figure>

      <h2>Bu Semtlerde Arama Neden Farklı?</h2>
      <ul>
        <li><strong>Semt adı ilçeden güçlü:</strong> Beşiktaş’ta yaşayan biri “bebek kahvaltı”, Sarıyer’de yaşayan “tarabya balık restoranı” diye arar.</li>
        <li><strong>Beklenti yüksek:</strong> Fotoğraf kalitesi, yorumların içeriği ve hızlı cevap, fiyattan önce değerlendirilir.</li>
        <li><strong>Aramaların çoğu telefondan ve yoldan:</strong> Konum, park imkânı, çalışma saati ve tek dokunuşla arama ya da WhatsApp önemlidir.</li>
        <li><strong>Randevu ve rezervasyon beklentisi:</strong> Klinik, kuaför ve restoranlarda “randevu al” veya “rezervasyon” butonu tercih sebebidir.</li>
      </ul>

      <h2>Semt Semt Arama Örnekleri</h2>
      <table>
        <thead><tr><th>İlçe</th><th>Öne çıkan semtler</th><th>Örnek arama</th><th>Ayrıntılı rehber</th></tr></thead>
        <tbody>
          <tr><td>Beşiktaş</td><td>Bebek, Etiler, Levent, Ortaköy, Ulus</td><td>“etiler diş kliniği”</td><td><a href="/besiktas-seo">Beşiktaş SEO</a></td></tr>
          <tr><td>Sarıyer</td><td>Tarabya, Yeniköy, İstinye, Zekeriyaköy</td><td>“zekeriyaköy veteriner”</td><td><a href="/sariyer-seo">Sarıyer SEO</a></td></tr>
          <tr><td>Şişli</td><td>Nişantaşı, Teşvikiye, Fulya, Bomonti</td><td>“nişantaşı cilt bakımı”</td><td><a href="/sisli-seo">Şişli SEO</a></td></tr>
          <tr><td>Eyüpsultan</td><td>Göktürk, Kemerburgaz</td><td>“göktürk anaokulu”</td><td><a href="/gokturk-seo">Göktürk SEO</a></td></tr>
          <tr><td>Kadıköy</td><td>Moda, Caddebostan, Suadiye, Fenerbahçe</td><td>“caddebostan pilates”</td><td><a href="/kadikoy-seo">Kadıköy SEO</a></td></tr>
          <tr><td>Bakırköy</td><td>Yeşilköy, Florya, Ataköy</td><td>“yeşilköy fizyoterapist”</td><td><a href="/bakirkoy-seo">Bakırköy SEO</a></td></tr>
        </tbody>
      </table>
      <p>Diğer ilçe rehberlerimiz için <a href="/istanbul-seo">İstanbul SEO</a> sayfamıza bakabilirsiniz.</p>

      <figure>
        <img src="/gorseller/blog/istanbul-bogaz-yali.webp" alt="Boğaz kıyısında tarihi bir yalı" loading="lazy" width="1280" height="853" />
        <figcaption>Boğaz kıyısındaki semtlerde müşteri, ilçeden çok semt adıyla arar. Görsel: Pexels</figcaption>
      </figure>

      <div data-bilesen="google-arama|etiler diş kliniği;zekeriyaköy veteriner;nişantaşı cilt bakımı;göktürk anaokulu|Prestijli semtlerde müşteri ilçe değil semt adıyla arar."></div>

      <h2>Müşteri Profilinize Neye Bakıyor?</h2>
      <table>
        <thead><tr><th>Unsur</th><th>Neden önemli?</th><th>Yapılacak</th></tr></thead>
        <tbody>
          <tr><td>Fotoğraflar</td><td>İlk izlenim; mekânın kalitesi fotoğraftan anlaşılır</td><td>Gerçek, aydınlık, güncel iç ve dış mekân fotoğrafları</td></tr>
          <tr><td>Yorumlar ve yanıtlar</td><td>Yorumların içeriği ve işletmenin cevabı birlikte okunur</td><td>Her yoruma kişisel ve kısa yanıt (<a href="/blog/google-yorumlari-nasil-artirilir">nasıl artırılır?</a>)</td></tr>
          <tr><td>Randevu / rezervasyon</td><td>Google artık bu butonların hangisinin görüneceğini seçmenize izin veriyor</td><td>Kullandığınız randevu veya rezervasyon bağlantısını profilde güncel tutun</td></tr>
          <tr><td>Ulaşım ve park</td><td>Bu semtlerde en sık sorulan pratik soru</td><td>Profilde ve sitede park, vale veya toplu taşıma bilgisi</td></tr>
          <tr><td>Semt adı</td><td>Arama semt adıyla yapılıyor</td><td>Adres, açıklama ve hizmet sayfalarında semti doğal biçimde anın</td></tr>
          <tr><td>Yabancı dil</td><td>Bazı semtlerde yabancı müşteri oranı yüksek</td><td>Gerekiyorsa İngilizce kısa bir hizmet sayfası</td></tr>
        </tbody>
      </table>

      <h2>Semt Sayfası mı, İlçe Sayfası mı?</h2>
      <p>Her semt için ayrı sayfa açmak çoğu zaman gerekmez; kopya metinli onlarca sayfa Google’da işe yaramaz ve güveni düşürür. Doğru yöntem: Hizmet verdiğiniz ilçe için özgün bir sayfa, içinde gerçekten hizmet verdiğiniz semtlerin adı ve o semtlere özgü bilgi. Semt adıyla ciddi arama hacmi varsa ve gerçekten farklı bir şey söyleyebiliyorsanız ayrı sayfa açılır. Ayrıntılar: <a href="/blog/ilce-bazli-seo-sablon-sayfa-mi-gercek-icerik-mi">İlçe bazlı SEO: şablon sayfa mı, gerçek içerik mi?</a></p>

      <div data-bilesen="video|isletme-profili|Kısa video: Google İşletme Profili’nde öne çıkmanın temelleri."></div>

      <h2>4 Haftalık Başlangıç Planı</h2>
      <table>
        <thead><tr><th>Hafta</th><th>Yapılacaklar</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Google İşletme Profili: kategori, hizmetler, saatler, semt bilgisi, randevu bağlantısı</td></tr>
          <tr><td>2</td><td>Fotoğraf yenileme; son 3 ayın yorumlarına yanıt</td></tr>
          <tr><td>3</td><td>Sitede hizmet sayfaları ve ilçe sayfası; sayfa başında kısa cevap, SSS</td></tr>
          <tr><td>4</td><td>Rehber siteler ve sosyal medyada ad-adres-telefon birliği; ölçümün kurulması</td></tr>
        </tbody>
      </table>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Bu semtlerde Google Ads mi, SEO mu?</h3>
      <p>Rekabetin yüksek olduğu sektörlerde (estetik, diş, emlak) ikisi birlikte en iyi sonucu verir: Reklam hemen görünürlük sağlar, SEO ve işletme profili zamanla birikir. Reklam için konum hedefini semt çevresine daraltmak bütçeyi korur.</p>
      <h3>Adresim Beşiktaş’ta ama Sarıyer’den de müşteri istiyorum. Ne yapmalıyım?</h3>
      <p>Harita sonuçlarında fiziksel konum belirleyicidir; Sarıyer için sitede o bölgeye hizmetinizi anlatan özgün bir bölüm ve gerekirse konum hedefli reklam en doğru yoldur. Profilde gerçek dışı adres kullanmak kurallara aykırıdır.</p>

      <h3>Sonuç</h3>
      <p>İstanbul’un prestijli semtlerinde yerel SEO, semt adını doğru kullanmak ve beklentiyi karşılayan bir profil sunmakla başlar. İşletmenize özel bir plan için <a href="/istanbul-seo">İstanbul SEO</a> sayfamızı inceleyebilir veya <a href="/seo-analiz">ücretsiz SEO analizi</a> isteyebilirsiniz.</p>
    `,
  },

  // ─── 5. 2027 DİJİTAL PAZARLAMA TAKVİMİ ───────────────────────────────────
  {
    slug: 'dijital-pazarlama-takvimi-2027',
    coverImage: '/gorseller/blog/pazarlama-takvimi-2027.webp',
    title: '2027 Dijital Pazarlama Takvimi: Bayramlar, Özel Günler ve Sezonlar',
    excerpt:
      '2027’de Ramazan Bayramı, Kurban Bayramı, Anneler Günü, Efsane Cuma ve okul dönemleri ne zaman? Ay ay pazarlama takvimi, sektöre göre kritik dönemler ve kampanya hazırlığının ne zaman başlaması gerektiği.',
    category: 'Strateji',
    categoryColor: 'violet',
    emoji: '📅',
    coverGradient: 'from-violet-500/10 to-violet-900/5',
    readTime: 6,
    date: TARIH,
    author: YAZAR,
    authorRole: ROL,
    tags: ['Pazarlama Takvimi 2027', 'Kampanya Planlama', 'Ramazan', 'Bayram', 'Efsane Cuma'],
    content: `
      <div class="callout">
        <span class="callout-title">Kısa cevap</span>
        <p>2027’de <strong>Ramazan Bayramı 9–11 Mart</strong>, <strong>Kurban Bayramı 16–19 Mayıs</strong> (Diyanet takvimine göre), <strong>Anneler Günü 9 Mayıs</strong>, <strong>Efsane Cuma 26 Kasım</strong>. Reklam ve içerik hazırlığına bu tarihlerden en az <strong>3–4 hafta önce</strong> başlamak gerekir; Google ve Meta’da yeni kampanyaların öğrenme dönemi vardır.</p>
      </div>

      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">9–11 Mart</span><span class="stat-label">Ramazan Bayramı (arefe 8 Mart)</span></div>
        <div class="stat-card"><span class="stat-number">16–19 Mayıs</span><span class="stat-label">Kurban Bayramı (arefe 15 Mayıs)</span></div>
        <div class="stat-card"><span class="stat-number violet">26 Kasım</span><span class="stat-label">Efsane Cuma / Black Friday</span></div>
      </div>

      <div data-bilesen="takvim-2027"></div>

      <h2>Ay Ay 2027 Pazarlama Takvimi</h2>
      <table>
        <thead><tr><th>Ay</th><th>Tarih</th><th>Gün / dönem</th><th>Hazırlık ne zaman?</th></tr></thead>
        <tbody>
          <tr><td>Ocak</td><td>1 Ocak · Ocak ortası</td><td>Yılbaşı · Yarıyıl tatili (kurs, kayak, aile tatili)</td><td>Aralık başı</td></tr>
          <tr><td>Şubat</td><td>Şubat başı · 14 Şubat</td><td>Ramazan ayının başlangıcı · Sevgililer Günü</td><td>Ocak ortası</td></tr>
          <tr><td>Mart</td><td>8 Mart · 9–11 Mart</td><td>Dünya Kadınlar Günü (aynı gün arefe) · Ramazan Bayramı</td><td>Şubat ortası</td></tr>
          <tr><td>Nisan</td><td>23 Nisan</td><td>Ulusal Egemenlik ve Çocuk Bayramı · Bahar kampanyaları</td><td>Mart sonu</td></tr>
          <tr><td>Mayıs</td><td>9 Mayıs · 16–19 Mayıs</td><td>Anneler Günü · Kurban Bayramı (19 Mayıs ile birleşir)</td><td>Nisan ortası</td></tr>
          <tr><td>Haziran</td><td>20 Haziran · Haziran</td><td>Babalar Günü · Mezuniyet, sınav dönemi, yaz sezonu açılışı</td><td>Mayıs sonu</td></tr>
          <tr><td>Temmuz–Ağustos</td><td>Yaz boyu · Ağustos sonu</td><td>Tatil sezonu · Okula dönüş alışverişi</td><td>Haziran</td></tr>
          <tr><td>Eylül</td><td>Eylül</td><td>Okulların ve üniversitelerin açılışı, kurs kayıtları</td><td>Ağustos başı</td></tr>
          <tr><td>Ekim</td><td>29 Ekim · Ekim sonu</td><td>Cumhuriyet Bayramı · Kış sezonu hazırlığı</td><td>Eylül sonu</td></tr>
          <tr><td>Kasım</td><td>11 Kasım · 24 Kasım · 26 Kasım</td><td>11.11 indirimleri · Öğretmenler Günü · Efsane Cuma</td><td>Ekim ortası</td></tr>
          <tr><td>Aralık</td><td>Aralık boyu</td><td>Yılbaşı kampanyaları, kış turizmi</td><td>Kasım ortası</td></tr>
        </tbody>
      </table>
      <p><em>Dini bayram tarihleri Diyanet’in 2027 takvimine göredir; resmî tatil süreleri ve olası uzatmalar ayrıca ilan edilir. Okulların açılış ve yarıyıl tarihleri için Millî Eğitim Bakanlığı’nın çalışma takvimine bakın.</em></p>

      <figure>
        <img src="/gorseller/blog/ramazan-feneri.webp" alt="Pencere önünde Ramazan feneri" loading="lazy" width="1600" height="900" />
        <figcaption>2027’de Ramazan Şubat başında başlıyor; iftar menüleri ve bayram kampanyaları için hazırlık Ocak’ta başlamalı. Görsel: Pixabay</figcaption>
      </figure>

      <h2>Sektörünüz İçin Kritik Dönemler</h2>
      <table>
        <thead><tr><th>Sektör</th><th>En kritik dönemler</th><th>Not</th></tr></thead>
        <tbody>
          <tr><td>E-ticaret</td><td>Kasım indirimleri, yılbaşı, bayram öncesi, Anneler Günü</td><td>Kargo son sipariş tarihini reklamda yazın</td></tr>
          <tr><td>Restoran ve kafe</td><td>Ramazan (iftar), Anneler ve Babalar Günü, yılbaşı</td><td>Rezervasyon bağlantısını işletme profilinde güncelleyin</td></tr>
          <tr><td>Kurs ve eğitim</td><td>Eylül kayıtları, yarıyıl, sınav öncesi</td><td>Kayıt dönemi reklamları 4–6 hafta önceden</td></tr>
          <tr><td>Turizm ve konaklama</td><td>Kış sezonu, bayram tatilleri, yaz</td><td>Rezervasyon kararı aylar önce verilir; içerik ve reklam erken başlar</td></tr>
          <tr><td>Kuyum, çiçek, hediye</td><td>Sevgililer Günü, Anneler Günü, bayramlar</td><td>Sosyal medya reklamlarında görselleri önceden hazırlayın</td></tr>
          <tr><td>Klinik ve güzellik</td><td>Bayram ve tatil öncesi, yaz öncesi</td><td>Sağlık reklam kurallarına uygun, iddiasız dil</td></tr>
          <tr><td>Tarım ve sanayi</td><td>Ekim–hasat öncesi, fuar dönemleri</td><td>B2B kampanyaları iş günlerine yoğunlaştırın</td></tr>
        </tbody>
      </table>

      <h2>Kampanya Hazırlık Takvimi (Her Özel Gün İçin)</h2>
      <ol>
        <li><strong>4 hafta önce:</strong> Teklif ve mesajı netleştirin; açılış sayfası veya ürün sayfalarını güncelleyin.</li>
        <li><strong>3 hafta önce:</strong> Görselleri ve videoları hazırlayın; reklam kampanyalarını kurun.</li>
        <li><strong>2 hafta önce:</strong> Reklamları düşük bütçeyle başlatın (öğrenme dönemi), Google İşletme Profili’ne gönderi ekleyin.</li>
        <li><strong>Son hafta:</strong> Bütçeyi en iyi çalışan reklamlara kaydırın; son sipariş/rezervasyon tarihini duyurun.</li>
        <li><strong>Sonrası:</strong> Sonuçları kaydedin; bir sonraki yılın planı bu veriyle yapılır.</li>
      </ol>

      <div class="callout">
        <span class="callout-title">Kurallara dikkat</span>
        <p>İndirim duyuruları, influencer iş birlikleri ve yapay zekâ ile üretilen görseller için 2026’da güncellenen reklam kurallarını kampanya öncesi kontrol edin: <a href="/blog/reklam-yonetmeligi-2026-isletmeler">Yeni Reklam Yönetmeliği 2026</a>.</p>
      </div>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Bayram dönemlerinde reklam bütçesi artırılmalı mı?</h3>
      <p>Sektöre göre değişir. Hediye, yeme-içme ve seyahat işletmelerinde bayram öncesi talep artar; B2B firmalarda ise bayram haftası talep düşer ve bütçe azaltılabilir. Bütçe planı için <a href="/blog/google-ads-fiyatlari-2026">Google Ads fiyatları</a> yazımıza bakın.</p>
      <h3>Efsane Cuma her yıl aynı gün mü?</h3>
      <p>Hayır. ABD’deki Şükran Günü’nün ertesi cumasına denk gelir; 2027’de 26 Kasım’dır. Türkiye’de birçok mağaza kampanyayı tüm haftaya veya aya yayıyor.</p>

      <h3>Sonuç</h3>
      <p>Takvimi yılın başında görmek, son dakika kampanyalarının yüksek maliyetinden kurtarır. Yıllık reklam ve içerik planınızı birlikte çıkarmak için <a href="/teklif-al">AI teklif hesaplayıcı</a> ile ihtiyacınızı belirleyebilir veya <a href="/hizmetler/meta-reklam">Instagram & Facebook reklamları</a> ve <a href="/hizmetler/google-ads">Google Ads</a> hizmetlerimizi inceleyebilirsiniz.</p>
    `,
  },

  // ─── 6. GOOGLE KASIM 2026 ÇEKİRDEK GÜNCELLEMESİ (29 Kasım 2026) ─────────
  {
    slug: 'google-kasim-2026-cekirdek-guncellemesi',
    coverImage: '/gorseller/blog/google-kasim-2026-guncellemesi.webp',
    title: 'Google Kasım 2026 Çekirdek Güncellemesi (Core Update): Sıralamanız Düştüyse Ne Yapmalı?',
    excerpt:
      'Google’ın Kasım 2026 çekirdek güncellemesi 24 Kasım’da tamamlandı, Aralık 2026 güncellemesi de duyuruldu. Sıralama veya trafik değiştiyse ne zaman, neye bakmalısınız? Search Console ile adım adım kontrol ve yapılmaması gerekenler.',
    category: 'SEO',
    categoryColor: 'blue',
    emoji: '📉',
    coverGradient: 'from-blue-500/10 to-blue-900/5',
    readTime: 7,
    date: '2026-11-29',
    author: YAZAR,
    authorRole: ROL,
    tags: ['Google Core Update', 'Çekirdek Güncelleme', 'SEO', 'Search Console', 'Sıralama Düşüşü'],
    content: `
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">10 Kasım</span><span class="stat-label">Kasım 2026 çekirdek güncellemesi başladı</span></div>
        <div class="stat-card"><span class="stat-number">24 Kasım</span><span class="stat-label">Google dağıtımın tamamlandığını duyurdu</span></div>
        <div class="stat-card"><span class="stat-number emerald">Aralık 2026</span><span class="stat-label">Bir sonraki çekirdek güncelleme önceden duyuruldu</span></div>
      </div>

      <h2>Çekirdek Güncelleme (Core Update) Nedir?</h2>
      <p>Google, arama sonuçlarını sıralayan sistemlerinde yılda birkaç kez geniş kapsamlı değişiklik yapar ve bunlara <strong>çekirdek güncelleme</strong> (İngilizcesiyle <em>core update</em>) der. Bu güncellemeler belirli bir siteyi veya sektörü hedef almaz; Google’ın “hangi sayfa bu aramaya daha iyi cevap veriyor?” sorusunu yeniden değerlendirmesidir. Bu yüzden bir sayfanın gerilemesi çoğu zaman bir ceza değil, başka sayfaların daha uygun bulunmasıdır.</p>
      <p>Kasım 2026 güncellemesi için Google’ın açıklaması kısa: Güncelleme <strong>tüm dillerde ve tüm ülkelerde</strong> geçerli, dağıtımı yaklaşık iki hafta sürdü. Google bu güncelleme için yeni bir kural veya özel bir sıralama faktörü açıklamadı.</p>

      <h2>Zaman Çizelgesi: Ne Oldu, Sırada Ne Var?</h2>
      <table>
        <thead><tr><th>Tarih</th><th>Gelişme</th><th>Sizin için anlamı</th></tr></thead>
        <tbody>
          <tr><td>3–9 Kasım</td><td>Güncelleme öncesi son hafta</td><td>Karşılaştırma için “önceki dönem” bu hafta</td></tr>
          <tr><td>10 Kasım</td><td>Google güncellemeyi yayınlamaya başladı</td><td>Sıralamalarda dalgalanma bu tarihten sonra başlar</td></tr>
          <tr><td>24 Kasım</td><td>Dağıtım tamamlandı</td><td>Etkiler artık yerine oturmaya başlıyor</td></tr>
          <tr><td>24 Kasım</td><td>Aralık 2026 çekirdek güncellemesi önceden duyuruldu</td><td>Aralık’ta yeni bir dalgalanma beklenmeli</td></tr>
          <tr><td>1 Aralık ve sonrası</td><td>Google’ın önerdiği bekleme süresi doldu</td><td>Search Console’da sağlıklı karşılaştırma yapılabilir</td></tr>
        </tbody>
      </table>
      <p><strong>Önemli ayrıntı:</strong> Aralık güncellemesi için kesin gün verilmedi. Aralık güncellemesi başlamadan önce Kasım’ın etkisini ölçüp not almazsanız, iki güncellemenin etkisi birbirine karışır ve hangi değişikliğin neden olduğunu ayırmak zorlaşır.</p>

      <h2>Sıralamanız Değiştiyse: 5 Adımlı Kontrol</h2>
      <ol>
        <li><strong>Panik yapmadan bekleyin:</strong> Google, güncelleme bittikten sonra <strong>en az bir hafta</strong> beklemeyi öneriyor. Dağıtım sırasında sıralamalar gün gün değişebilir.</li>
        <li><strong>Doğru dönemleri karşılaştırın:</strong> <a href="/blog/google-search-console-rehberi">Search Console</a> → Performans → Tarih → Karşılaştır. Güncelleme öncesi bir haftayı (3–9 Kasım) bittikten sonraki bir haftayla (ör. 1–7 Aralık) kıyaslayın.</li>
        <li><strong>Düşüşün nerede olduğunu bulun:</strong> “Sayfalar” sekmesinde en çok tıklama kaybeden sayfaları, “Sorgular” sekmesinde gerileyen aramaları listeleyin. Düşüş tüm sitede mi, birkaç sayfada mı?</li>
        <li><strong>Mevsimselliği ayırın:</strong> Efsane Cuma, yılsonu veya sektörünüzün sezonu trafiği zaten değiştirir. Geçen yılın aynı haftasıyla da karşılaştırın.</li>
        <li><strong>Teknik bir sorun olmadığından emin olun:</strong> Dizin dışı kalan sayfa, yavaşlama veya bozuk yönlendirme gibi sorunlar güncellemeyle aynı döneme denk gelebilir. Bunlar güncellemeden bağımsız düzeltilmelidir.</li>
      </ol>

      <h2>Düşüşün Büyüklüğüne Göre Ne Yapmalı?</h2>
      <table>
        <thead><tr><th>Durum</th><th>Google’ın yaklaşımı</th><th>Bizim önerimiz</th></tr></thead>
        <tbody>
          <tr><td>Küçük kayma (ör. 2. sıradan 4. sıraya)</td><td>Köklü değişiklik gerekmez</td><td>İyi çalışan sayfalara dokunmayın, sadece izleyin</td></tr>
          <tr><td>Birkaç sayfada belirgin düşüş</td><td>Sayfaları kullanıcı gözüyle yeniden değerlendirin</td><td>Öne geçen sayfaları inceleyin: hangi soruya daha iyi cevap veriyorlar?</td></tr>
          <tr><td>Sitenin genelinde kalıcı düşüş</td><td>Sitenin bütününü “faydalı içerik” sorularıyla değerlendirin</td><td>İçerik envanteri çıkarın; zayıf, tekrar eden ve şablon sayfaları ele alın</td></tr>
          <tr><td>Değişiklik yok veya yükseliş</td><td>—</td><td>Neyin işe yaradığını not edin, aynı yaklaşımla devam edin</td></tr>
        </tbody>
      </table>

      <h2>Hangi Sayfalar Daha Riskli?</h2>
      <p>Google, Kasım güncellemesi için özel bir hedef açıklamadı. Ancak Google’ın yıllardır yayımladığı yönergeler ve spam politikaları, çekirdek güncellemelerde genellikle hangi içeriklerin zorlandığını gösteriyor:</p>
      <ul>
        <li><strong>Şablonla çoğaltılmış sayfalar:</strong> Sadece şehir veya ilçe adı değişen, geri kalanı aynı olan sayfalar. Bu konuyu <a href="/blog/ilce-bazli-seo-sablon-sayfa-mi-gercek-icerik-mi">ilçe bazlı SEO yazımızda</a> ayrıntılı anlattık.</li>
        <li><strong>Toplu üretilmiş yapay zekâ içerikleri:</strong> Google yapay zekâ kullanımını tek başına sorun saymıyor; sorun, kullanıcıya yeni bir şey katmayan içeriğin çok sayıda üretilmesi. Google bunu spam politikalarında “ölçeklendirilmiş içerik kötüye kullanımı” olarak tanımlıyor.</li>
        <li><strong>Kimin yazdığı belli olmayan içerikler:</strong> Özellikle sağlık, hukuk ve finans gibi konularda uzmanlık ve deneyim göstermeyen sayfalar. Ayrıntı için <a href="/blog/eeat-yazar-kimligi-icerik-kim-yazdi">E-E-A-T yazımıza</a> bakabilirsiniz.</li>
        <li><strong>Eskimiş bilgi:</strong> Tarihi geçmiş kampanyalar, eski yönetmelikler, güncel olmayan iletişim bilgileri.</li>
      </ul>

      <h2>Yapılmaması Gereken 5 Şey</h2>
      <table>
        <thead><tr><th>Yanlış hamle</th><th>Neden zarar verir?</th></tr></thead>
        <tbody>
          <tr><td>Güncelleme sürerken her gün sayfa değiştirmek</td><td>Etkiyi ölçmeyi imkânsız kılar, sorunu büyütebilir</td></tr>
          <tr><td>Toplu sayfa silmek</td><td>Google içerik silmeyi “son çare” olarak görüyor; çalışan sayfaları da kaybedebilirsiniz</td></tr>
          <tr><td>Bağlantı satın almak</td><td>Spam politikalarına aykırı; ek bir sorun yaratır</td></tr>
          <tr><td>Sadece başlık ve meta açıklamayı değiştirmek</td><td>Çekirdek güncellemeler içeriğin genel değerine bakar; yüzeysel değişiklik yetmez</td></tr>
          <tr><td>“Hızlı toparlanma” vaat eden hizmete güvenmek</td><td>Google, toparlanmanın birkaç günden birkaç aya, hatta bir sonraki güncellemeye kadar sürebileceğini söylüyor</td></tr>
        </tbody>
      </table>

      <h2>Aralık 2026 Güncellemesine Nasıl Hazırlanılır?</h2>
      <p>Google’ın duyurusuna göre Aralık güncellemesi iki konuya odaklanıyor: sistemlerin <strong>uzun ve karmaşık soruları</strong> daha iyi anlaması ve kişiselleştirmeyi açık tutan kullanıcılar için <strong>kişiselleştirilmiş sonuçların</strong> iyileştirilmesi. İşletmeler için pratik karşılığı şu:</p>
      <ul>
        <li><strong>Müşterinin gerçek sorularını cevaplayın:</strong> “İzmit’te hafta sonu açık veteriner var mı?” gibi uzun sorulara sayfanızda açık cevap verin. WhatsApp’ta en sık gelen soruları SSS bölümüne taşıyın.</li>
        <li><strong>Her hizmeti kendi sayfasında anlatın:</strong> Karmaşık soru, net bir sayfayla eşleşir; her şeyi tek sayfaya sıkıştırmak bu eşleşmeyi zorlaştırır.</li>
        <li><strong>Bugünkü durumu kaydedin:</strong> Aralık başında Search Console’dan sayfa ve sorgu verisini dışa aktarın. Aralık güncellemesi sonrasında karşılaştırma için hazır olur.</li>
      </ul>
      <p>Uzun soruların öne çıkması, Google’ın yapay zekâ destekli arama görünümleriyle de bağlantılı. Bu konuyu <a href="/blog/google-ai-modu-seo-rehberi">Google AI Modu yazımızda</a> ele aldık.</p>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Kasım 2026 güncellemesinden etkilendiğimi nasıl anlarım?</h3>
      <p>Search Console’da 10 Kasım öncesi bir haftayı, 24 Kasım’dan en az bir hafta sonraki bir haftayla karşılaştırın. Düşüş bu tarihlerle örtüşüyorsa ve teknik bir sorun ya da mevsimsel bir neden yoksa, güncellemenin etkisi olması muhtemeldir.</p>
      <h3>Sıralamam düştü, ceza mı aldım?</h3>
      <p>Çoğu durumda hayır. Çekirdek güncellemeler ceza değildir; Google sayfaları yeniden değerlendirir. Gerçek bir yaptırım varsa Search Console’daki “Güvenlik ve Manuel İşlemler” bölümünde bildirim görürsünüz.</p>
      <h3>Toparlanmak ne kadar sürer?</h3>
      <p>Kesin bir süre yok. Google, içerik iyileştirmelerinin etkisinin birkaç gün ile birkaç ay arasında görülebileceğini, bazen bir sonraki çekirdek güncellemeyi beklemek gerekebileceğini belirtiyor.</p>
      <h3>Aralık güncellemesi ne zaman başlayacak?</h3>
      <p>Google yalnızca “Aralık 2026’da” yayınlanacağını duyurdu, kesin gün vermedi. Başladığında Google Arama Durumu Panosu’nda duyurulur.</p>
      <h3>Yapay zekâ ile yazılmış içerikler zarar görür mü?</h3>
      <p>İçeriğin nasıl üretildiği değil, ne kadar faydalı olduğu belirleyici. Kontrol edilmiş, özgün bilgi ve deneyim katan içerik sorun değildir; aynı kalıpta, toplu ve kontrolsüz üretilmiş içerik risklidir.</p>

      <h3>Kaynaklar</h3>
      <p><strong>Kaynak:</strong> <a href="https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc" target="_blank" rel="noopener noreferrer">Google Arama Durumu Panosu: Kasım 2026 çekirdek güncellemesi</a> · <a href="https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X" target="_blank" rel="noopener noreferrer">Google Arama Durumu Panosu: Aralık 2026 çekirdek güncellemesi duyurusu</a> · <a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer">Google Search Central: Çekirdek güncellemeler hakkında</a> · <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Google Search Central: Spam politikaları</a></p>

      <h3>Sonuç</h3>
      <p>Çekirdek güncellemeler bir alarm değil, bir kontrol noktasıdır. Ölçün, düşüşün nerede olduğunu bulun ve kalıcı iyileştirmeye odaklanın. Sitenizin bugünkü durumunu görmek için <a href="/seo-analiz">ücretsiz SEO analizi</a> ile başlayabilir, ihtiyacınıza göre bir plan için <a href="/teklif-al">AI teklif hesaplayıcıyı</a> kullanabilir veya <a href="/hizmetler/seo">SEO hizmetimizi</a> inceleyebilirsiniz. Search Console verinize birlikte bakmak isterseniz <a href="https://wa.me/905355601936?text=Merhaba%2C%20Google%20g%C3%BCncellemesi%20sonras%C4%B1%20sitem%20i%C3%A7in%20bilgi%20almak%20istiyorum.">WhatsApp’tan yazın</a>; ortalama 2 saat içinde dönüş yapıyoruz.</p>
    `,
  },

  // ─── 7. GOOGLE ADS KASIM 2026 YENİLİKLERİ (30 Kasım 2026) ───────────────
  {
    slug: 'google-ads-kasim-2026-yenilikleri',
    coverImage: '/gorseller/blog/google-ads-kasim-2026-yenilikleri.webp',
    title: 'Google Ads Kasım 2026 Yenilikleri: İşletmeler İçin 5 Değişiklik ve Aralık Kontrol Listesi',
    excerpt:
      'Google Ads’te Kasım 2026’da gelen geçersiz trafik kartı, AI Max tıklamalarını ayıran yeni izleme parametresi, A/B test önerileri, markalı arama ölçümü ve AI Modu reklamlarının yeni ülkelere açılması. Hangisi sizi ilgilendiriyor, hesabınızda neye bakmalısınız?',
    category: 'Google Ads',
    categoryColor: 'orange',
    emoji: '📢',
    coverGradient: 'from-orange-500/10 to-orange-900/5',
    readTime: 7,
    date: '2026-11-30',
    author: YAZAR,
    authorRole: ROL,
    tags: ['Google Ads', 'Google Ads Yenilikleri', 'AI Max', 'Geçersiz Trafik', 'Reklam Ölçümü'],
    content: `
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">12 Kasım</span><span class="stat-label">Geçersiz trafik genel bakış kartı duyuruldu</span></div>
        <div class="stat-card"><span class="stat-number">19 Kasım</span><span class="stat-label">Google, A/B testleri için 3 kuralını paylaştı</span></div>
        <div class="stat-card"><span class="stat-number emerald">Henüz yok</span><span class="stat-label">AI Modu’ndaki reklamlar Türkiye’de henüz açılmadı</span></div>
      </div>

      <h2>Kasım 2026’da Google Ads’te Ne Değişti? (Özet Tablo)</h2>
      <p>Kasım ayı, Efsane Cuma ve yılsonu kampanyalarının yoğunlaştığı dönem. Google da bu ay reklamverenlere yönelik birkaç önemli ölçüm ve şeffaflık yeniliği duyurdu. Aşağıdaki tabloda hepsini tek bakışta görebilirsiniz; ayrıntılar alt başlıklarda.</p>
      <table>
        <thead><tr><th>Yenilik</th><th>Ne işe yarar?</th><th>Kimler bakmalı?</th><th>Hesapta nerede?</th></tr></thead>
        <tbody>
          <tr><td>Geçersiz trafik genel bakış kartı</td><td>Faturalanmadan engellenen ve sonradan iade edilen geçersiz tıklamaları gösterir</td><td>Arama reklamı veren herkes</td><td>Kampanyalar → Genel Bakış</td></tr>
          <tr><td>{search_term_matchtype} izleme parametresi</td><td>Tıklamanın anahtar kelimenizden mi, AI Max genişletmesinden mi geldiğini ayırır</td><td>AI Max kullanan hesaplar</td><td>İzleme şablonu (ValueTrack)</td></tr>
          <tr><td>A/B test önerileri</td><td>Deneylerin nasıl kurulup ne kadar süre bekleneceğini netleştirir</td><td>Teklif veya kampanya yapısını değiştirmek isteyenler</td><td>Deneyler sekmesi</td></tr>
          <tr><td>Markalı arama ölçümü (beta)</td><td>Video reklamı görenlerin sonradan markanızı aramasını raporlar</td><td>YouTube ve Demand Gen reklamı verenler</td><td>Dönüşümler / raporlar</td></tr>
          <tr><td>AI Modu’nda reklamlar yeni ülkelerde</td><td>Yapay zekâ cevaplarında “Sponsorlu” reklam gösterimi genişliyor</td><td>Herkes (şimdilik bilgi amaçlı)</td><td>Türkiye’de henüz yok</td></tr>
        </tbody>
      </table>

      <h2>1. Geçersiz Trafik Kartı: Bütçeniz Nereye Gidiyor?</h2>
      <p>Geçersiz trafik; bot tıklamaları, aynı kişinin tekrar tekrar tıklaması veya rakiplerin bilinçli tıklamaları gibi gerçek müşteri ilgisi taşımayan tıklamalardır. Google bu tıklamaları zaten faturalamadan önce ayıklıyor, sonradan fark edilenler için de hesaba kredi tanımlıyordu. Yeni olan şu: Google’ın 12 Kasım duyurusuna göre artık <strong>hem engellenen tutarı hem de sonradan verilen krediyi tek kartta</strong> görebiliyorsunuz.</p>
      <h3>Ne yapmalısınız?</h3>
      <ol>
        <li><strong>Kartı açın:</strong> Kampanyalar sekmesinde Genel Bakış sayfasında geçersiz trafik kartını bulun; günlere ve kampanyalara göre kırılımına bakın.</li>
        <li><strong>Faturanızı kontrol edin:</strong> Sonradan verilen krediler faturalandırma bölümünde, ilgili ayın düzeltmeleri altında “Geçersiz Etkinlik” olarak görünür.</li>
        <li><strong>Şüpheniz varsa inceleme isteyin:</strong> Google’ın yardım sayfasına göre son 60 günlük trafik için geçersiz trafik incelemesi talep edilebilir.</li>
      </ol>
      <p><strong>Önemli ayrıntı:</strong> Google geçersiz trafik için para iadesi değil, hesaba kredi verir. Kartta görünen tutar, Google’ın tespit ettiği kısımdır; tespit edilemeyen her şeyi göstermez. Bu yüzden form ve WhatsApp taleplerinizin kalitesini kendi tarafınızda da izlemek önemlidir.</p>

      <h2>2. AI Max: Tıklama Nereden Geldi, Artık Ayırabiliyorsunuz</h2>
      <p>AI Max, arama kampanyalarında anahtar kelimelerinizin ötesindeki ilgili aramalara da reklam göstermeyi sağlayan bir ayar. Bugüne kadar en sık gelen soru şuydu: “Bu talep, benim seçtiğim kelimeden mi geldi, Google’ın genişletmesinden mi?” Google’ın ValueTrack yardım sayfasına eklenen <strong>{search_term_matchtype}</strong> parametresi bu ayrımı tıklama adresine taşıyor.</p>
      <table>
        <thead><tr><th>Parametre</th><th>Neyi gösterir?</th></tr></thead>
        <tbody>
          <tr><td>{matchtype}</td><td>Tetiklenen anahtar kelimenizin eşleme türü (geniş, sıralı, tam)</td></tr>
          <tr><td>{search_term_matchtype}</td><td>Kullanıcının yaptığı aramanın reklamınıza nasıl ulaştığı (anahtar kelimeyle mi, AI Max genişletmesiyle mi)</td></tr>
        </tbody>
      </table>
      <p>Bu parametreyi izleme şablonunuza eklediğinizde, web sitenize veya CRM’inize gelen her talebin kaynağını ayırabilirsiniz. Böylece AI Max’in getirdiği taleplerin gerçekten işinize yarayıp yaramadığını kendi verinizle görürsünüz. AI Max’in genel ayarlarını <a href="/blog/google-ads-tam-rehberi-2024">Google Ads rehberimizde</a> anlattık.</p>

      <h2>3. A/B Testleri: Google’ın 3 Kuralı</h2>
      <p>Google, 19 Kasım’da yayımladığı içerikte AI Max, bütçe değişiklikleri ve akıllı teklif stratejilerini denerken izlenecek üç kuralı paylaştı. Bunları küçük ve orta ölçekli hesaplar için şöyle yorumluyoruz:</p>
      <table>
        <thead><tr><th>Google’ın kuralı</th><th>İşletmeniz için anlamı</th></tr></thead>
        <tbody>
          <tr><td>Hazır şablonla kurun</td><td>Deneyler sekmesindeki şablonlar trafiği 50/50 böler ve tek bir değişkeni test eder; elle kurulumdaki hataları azaltır</td></tr>
          <tr><td>İş sonucuna bakın</td><td>Tıklama yerine nitelikli talebi (telefon, WhatsApp, form) ölçün; dönüşüm gecikmesi için 4–6 hafta bekleyin</td></tr>
          <tr><td>Güveni kararın büyüklüğüne göre seçin</td><td>Küçük ayarlar için %80 güven aralığı yeterli; kampanya yapısını baştan değiştiren kararlar için %95 arayın</td></tr>
        </tbody>
      </table>
      <p>Pratik not: Bütçesi küçük hesaplarda 4–6 haftada yeterli veri birikmeyebilir. Bu durumda aynı anda tek bir şey test edin ve yılsonu gibi talebin olağandışı değiştiği haftaları değerlendirmeye katmayın.</p>

      <h2>4. Video Reklamlar İçin Markalı Arama Ölçümü</h2>
      <p>YouTube veya Demand Gen reklamı veren işletmeler için en zor soru, reklamı izleyen ama hemen tıklamayan kişinin sonradan ne yaptığıdır. Google’ın beta aşamasındaki <strong>markalı arama ölçümü</strong>, reklamı görenlerin daha sonra Google veya YouTube’da markanızı arayıp aramadığını raporlar.</p>
      <ul>
        <li><strong>Yalnızca rapor:</strong> Teklif stratejisinde hedef olarak kullanılamaz.</li>
        <li><strong>Geçmiş veri yok:</strong> Ölçüm, etkinleştirildiği andan sonraki gösterimleri kapsar.</li>
        <li><strong>Marka eşlemesi gerekir:</strong> Doğru sayım için hangi aramaların “markanız” sayılacağı tanımlanır.</li>
      </ul>

      <h2>5. AI Modu’nda Reklamlar: Türkiye Ne Zaman?</h2>
      <p>Google, 28 Ekim’de AI Modu’ndaki reklamları 10 yeni ülkeye açtığını ve 2026’nın son çeyreğinde Brezilya, Meksika ve Birleşik Krallık’a genişleyeceğini duyurdu. <strong>Türkiye bu listede yok</strong>; yani şu an Türkiye’de AI Modu cevaplarında reklam gösterilmiyor. Bu dönemde AI Modu’nda görünmenin yolu organik: net cevap veren sayfalar ve eksiksiz bir İşletme Profili. Ayrıntılar için <a href="/blog/google-ai-modu-seo-rehberi">Google AI Modu yazımıza</a> bakabilirsiniz.</p>

      <h2>Aralık İçin 6 Maddelik Google Ads Kontrol Listesi</h2>
      <ol>
        <li><strong>Kasım indirimi reklamlarını kapatın:</strong> Biten kampanyaların metinleri ve tarih içeren uzantıları yayında kalmasın.</li>
        <li><strong>Geçersiz trafik kartına bakın:</strong> Yoğun kampanya haftalarında olağandışı bir artış var mı?</li>
        <li><strong>Arama terimleri raporunu temizleyin:</strong> Kasım’da gelen alakasız aramaları negatif kelimelere ekleyin.</li>
        <li><strong>AI Max kullanıyorsanız izlemeyi kurun:</strong> {search_term_matchtype} parametresini izleme şablonuna ekleyin.</li>
        <li><strong>Dönüşümleri doğrulayın:</strong> Telefon, WhatsApp ve form talepleri ayrı ayrı ölçülüyor mu?</li>
        <li><strong>Yılsonu ve Ocak planını yapın:</strong> Sezonunuza göre bütçe dağılımını gözden geçirin; özel günler için <a href="/blog/dijital-pazarlama-takvimi-2027">2027 pazarlama takvimimizi</a> kullanabilirsiniz.</li>
      </ol>
      <p><strong>Not:</strong> Avukatlık, eczane gibi reklam yasağı veya kısıtlaması olan mesleklerde Google Ads önermiyoruz; bu işletmeler için doğru yol SEO ve Google İşletme Profili’dir.</p>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Geçersiz trafik kartını göremiyorum, neden?</h3>
      <p>Google yeni özellikleri hesaplara kademeli olarak açar. Kart Kampanyalar → Genel Bakış sayfasında yoksa birkaç gün sonra tekrar bakın; o zamana kadar faturalandırma bölümündeki “Geçersiz Etkinlik” düzeltmelerini kontrol edebilirsiniz.</p>
      <h3>Geçersiz tıklamaların parası geri ödeniyor mu?</h3>
      <p>Nakit iade yapılmaz. Faturalanmadan önce yakalanan tıklamalar hiç faturalanmaz, sonradan tespit edilenler için hesaba kredi tanımlanır.</p>
      <h3>AI Max’i kapatmalı mıyım?</h3>
      <p>Tek başına bu yenilik bir kapatma sebebi değil. Önce yeni parametreyle AI Max’in getirdiği talepleri ayırın, birkaç hafta veri toplayın ve kararı bu veriye göre verin; mümkünse bir A/B deneyiyle karşılaştırın.</p>
      <h3>A/B testi ne kadar sürmeli?</h3>
      <p>Google 4–6 hafta öneriyor. Dönüşümün geç geldiği sektörlerde (ör. ev, araç, B2B hizmet) bu süreyi kısaltmamak daha sağlıklı olur.</p>
      <h3>Türkiye’de AI Modu’nda reklam verebilir miyim?</h3>
      <p>Şu an hayır. Google’ın 28 Ekim 2026 duyurusundaki ülke listesinde Türkiye yer almıyor. Açıldığında Google Ads hesabınızda ayrıca duyurulur.</p>

      <h3>Kaynaklar</h3>
      <p><strong>Kaynak:</strong> <a href="https://blog.google/products/ads-commerce/invalid-traffic-overview-google-ads/" target="_blank" rel="noopener noreferrer">Google: Geçersiz trafik genel bakış kartı (12 Kasım 2026)</a> · <a href="https://support.google.com/google-ads/answer/11182074" target="_blank" rel="noopener noreferrer">Google Ads Yardım: Geçersiz trafik hakkında</a> · <a href="https://support.google.com/google-ads/answer/6305348" target="_blank" rel="noopener noreferrer">Google Ads Yardım: ValueTrack parametreleri</a> · <a href="https://blog.google/products/ads-commerce/ads-decoded-ab-testing/" target="_blank" rel="noopener noreferrer">Google: Google Ads’te A/B testleri (19 Kasım 2026)</a> · <a href="https://support.google.com/google-ads/answer/16212033" target="_blank" rel="noopener noreferrer">Google Ads Yardım: Markalı aramaları ölçme (beta)</a> · <a href="https://blog.google/products/ads-commerce/ads-in-ai-mode-global/" target="_blank" rel="noopener noreferrer">Google: AI Modu’nda reklamlar yeni ülkelerde (28 Ekim 2026)</a></p>

      <h3>Sonuç</h3>
      <p>Kasım yeniliklerinin ortak noktası şeffaflık: Bütçenin nereye gittiğini ve talebin nereden geldiğini daha net görmek artık mümkün. Bu verileri okuyup karara dönüştürmek ise düzenli takip ister. Reklam hesabınız için ihtiyacınıza göre bir plan görmek isterseniz <a href="/teklif-al">AI teklif hesaplayıcıyı</a> kullanabilir veya <a href="/hizmetler/google-ads">Google Ads hizmetimizi</a> inceleyebilirsiniz. Hesabınıza birlikte bakmak isterseniz <a href="https://wa.me/905355601936?text=Merhaba%2C%20Google%20Ads%20hesab%C4%B1m%20i%C3%A7in%20bilgi%20almak%20istiyorum.">WhatsApp’tan yazın</a>; ortalama 2 saat içinde dönüş yapıyoruz.</p>
    `,
  },

  // ─── 8. GOOGLE ARALIK 2026 SPAM GÜNCELLEMESİ (10 Aralık 2026) ───────────
  {
    slug: 'google-aralik-2026-spam-guncellemesi',
    coverImage: '/gorseller/blog/google-aralik-2026-spam-guncellemesi.webp',
    title: 'Google Aralık 2026 Spam Güncellemesi: Siteniz Etkilendi mi? 16 Politika ve Kontrol Listesi',
    excerpt:
      'Google, Aralık 2026 spam güncellemesini 8 Aralık’ta önceden haber vermeden başlattı ve bir günde tamamladı. Spam güncellemesi çekirdek güncellemeden nasıl ayrılır, Google’ın 16 spam politikası işletme sitelerinde neye karşılık gelir, trafiğiniz düştüyse hangi sırayla kontrol etmelisiniz?',
    category: 'SEO',
    categoryColor: 'blue',
    emoji: '🛡️',
    coverGradient: 'from-blue-500/10 to-blue-900/5',
    readTime: 7,
    date: '2026-12-10',
    author: YAZAR,
    authorRole: ROL,
    tags: ['Google Spam Güncellemesi', 'Spam Update', 'SEO', 'Google Spam Politikaları', 'Search Console'],
    content: `
      <div class="stat-grid">
        <div class="stat-card"><span class="stat-number">8 Aralık</span><span class="stat-label">Spam güncellemesi duyurusuz başladı</span></div>
        <div class="stat-card"><span class="stat-number">9 Aralık</span><span class="stat-label">Dağıtım yaklaşık bir günde tamamlandı</span></div>
        <div class="stat-card"><span class="stat-number emerald">Bekleniyor</span><span class="stat-label">Aralık 2026 çekirdek güncellemesi henüz başlamadı</span></div>
      </div>

      <h2>Kısaca: Bu Hafta Google’da Ne Oldu?</h2>
      <p>Google Arama Durumu Panosu’na göre <strong>Aralık 2026 spam güncellemesi</strong> 8 Aralık’ta (ABD saatiyle) yayına girdi ve 9 Aralık’ta tamamlandı. Güncelleme <strong>tüm ülkelerde ve tüm dillerde</strong> geçerli; yani Türkçe siteler de kapsamda. Google bunu “olağan bir spam güncellemesi” olarak tanımladı, önceden duyurmadı ve hangi politikalara ağırlık verdiğini açıklamadı.</p>
      <p>Aynı dönemde bir de 24 Kasım’da duyurulan <strong>Aralık 2026 çekirdek güncellemesi</strong> bekleniyor. İki güncellemenin etkisi üst üste binebileceği için bu hafta Search Console verinizi kaydetmeniz her zamankinden önemli.</p>

      <h2>Spam Güncellemesi ile Çekirdek Güncelleme Arasındaki Fark</h2>
      <p>İkisi de sıralamayı etkiler ama mantıkları farklıdır. Çekirdek güncellemenin ne olduğunu <a href="/blog/google-kasim-2026-cekirdek-guncellemesi">Kasım 2026 çekirdek güncellemesi yazımızda</a> anlattık; aşağıdaki tablo ikisini yan yana koyuyor:</p>
      <table>
        <thead><tr><th>Konu</th><th>Spam güncellemesi</th><th>Çekirdek güncelleme</th></tr></thead>
        <tbody>
          <tr><td>Amaç</td><td>Google’ın spam politikalarını ihlal eden sayfaları daha iyi yakalamak</td><td>Hangi sayfanın aramaya daha iyi cevap verdiğini yeniden değerlendirmek</td></tr>
          <tr><td>Etkilenen siteler</td><td>Kural dışı yöntem kullananlar</td><td>Her site; ihlal olmadan da sıra değişebilir</td></tr>
          <tr><td>Duyuru</td><td>Çoğu zaman önceden duyurulmaz</td><td>Genellikle önceden ya da başladığı gün duyurulur</td></tr>
          <tr><td>Süre</td><td>Bu sefer yaklaşık bir gün</td><td>Genellikle birkaç gün ile iki hafta</td></tr>
          <tr><td>Düzeltme yolu</td><td>İhlali kaldırmak, politikalara uyum</td><td>İçeriğin genel faydasını artırmak</td></tr>
          <tr><td>Toparlanma</td><td>Google’ın sistemlerinin uyumu fark etmesi aylar sürebilir</td><td>Birkaç gün ile birkaç ay arası, bazen bir sonraki güncelleme</td></tr>
        </tbody>
      </table>
      <p><strong>Manuel işlem ayrı bir konu:</strong> Spam güncellemesi otomatik sistemlerle çalışır ve size bildirim gelmez. Bir Google çalışanının sitenize yaptırım uygulaması ise “manuel işlem”dir; Search Console’da <em>Güvenlik ve Manuel İşlemler</em> bölümünde görünür ve düzeltmeden sonra yeniden inceleme istenebilir.</p>

      <h2>Google’ın 16 Spam Politikası: İşletme Sitesinde Neye Karşılık Gelir?</h2>
      <p>Google Search Central’daki spam politikaları sayfasında 16 başlık var. Teknik isimleri ürkütücü görünse de çoğunun işletme sitesindeki karşılığı basit. En sık karşılaştıklarımızı öne aldık:</p>
      <table>
        <thead><tr><th>Politika</th><th>Sade anlamı</th><th>İşletme sitesinde sık görülen örnek</th></tr></thead>
        <tbody>
          <tr><td>Ölçeklendirilmiş içerik kötüye kullanımı</td><td>Kullanıcıya değer katmayan çok sayıda sayfa üretmek</td><td>Yapay zekâyla kontrolsüz üretilmiş yüzlerce blog ya da hizmet sayfası</td></tr>
          <tr><td>Köprü sayfa (doorway) kötüye kullanımı</td><td>Aynı yere yönlendiren, sadece arama yakalamak için açılmış sayfalar</td><td>Yalnızca il ya da ilçe adı değişen şehir sayfaları</td></tr>
          <tr><td>Bağlantı spam’i</td><td>Sıralama için bağlantı satın almak, satmak veya takas etmek</td><td>Paket halinde satılan “1000 backlink” hizmetleri</td></tr>
          <tr><td>Anahtar kelime doldurma</td><td>Aynı kelimeyi doğal olmayan sıklıkta tekrarlamak</td><td>Sayfa altına dizilmiş şehir ve hizmet listeleri</td></tr>
          <tr><td>Gizli metin ve bağlantı</td><td>Kullanıcının görmediği, sadece Google için yazılan metin</td><td>Zemin rengiyle aynı renkte yazılmış kelimeler</td></tr>
          <tr><td>Hacklenmiş içerik</td><td>Site sahibinin bilgisi dışında eklenen sayfa veya kod</td><td>Güncellenmeyen eklentiler yüzünden eklenen bahis/ilaç sayfaları</td></tr>
          <tr><td>Kullanıcı kaynaklı spam</td><td>Yorum, forum gibi alanlara bırakılan spam</td><td>Denetlenmeyen blog yorumlarındaki bağlantılar</td></tr>
          <tr><td>Süresi dolmuş alan adı kötüye kullanımı</td><td>Eski bir alan adının itibarını alakasız içerikle kullanmak</td><td>Başka sektörden satın alınmış eski bir alan adına yeni site kurmak</td></tr>
          <tr><td>Site itibarı kötüye kullanımı</td><td>Güçlü bir sitenin içinde, sitenin asıl konusuyla ilgisiz üçüncü taraf sayfalar barındırmak</td><td>Haber sitelerinde ücret karşılığı yayımlanan alakasız “kupon” sayfaları</td></tr>
        </tbody>
      </table>
      <p>Listenin geri kalanı (gizleme/cloaking, sinsi yönlendirmeler, kazıma/scraping, zayıf satış ortaklığı, makine kaynaklı trafik, kötü amaçlı uygulamalar, yanıltıcı işlev) çoğunlukla bilinçli olarak yapılan yöntemlerdir. Bunlardan biri sitenizde varsa genellikle eski bir yazılım ya da bir hizmet sağlayıcının yaptığı uygulamadan kaynaklanır.</p>

      <h2>Trafiğiniz Düştüyse: 6 Adımlı Kontrol Sırası</h2>
      <ol>
        <li><strong>Manuel işlem var mı?</strong> Search Console → Güvenlik ve Manuel İşlemler. Bildirim varsa öncelik budur; ne düzeltilmesi gerektiği orada yazar.</li>
        <li><strong>Tarihler örtüşüyor mu?</strong> <a href="/blog/google-search-console-rehberi">Search Console</a> Performans raporunda 1–7 Aralık ile 10–16 Aralık’ı karşılaştırın. Düşüş 8–9 Aralık’ta başladıysa spam güncellemesiyle ilişkili olabilir.</li>
        <li><strong>Site hacklenmiş mi?</strong> Google’da <em>site:alanadiniz.com</em> yazıp tanımadığınız sayfa, yabancı dilde başlık veya bahis/ilaç içerikleri arayın.</li>
        <li><strong>Şablon sayfalarınızı sayın:</strong> Sadece şehir adı değişen sayfalar, aynı metni tekrar eden hizmet sayfaları var mı? Konuyu <a href="/blog/ilce-bazli-seo-sablon-sayfa-mi-gercek-icerik-mi">ilçe bazlı SEO yazımızda</a> ayrıntılı ele aldık.</li>
        <li><strong>Bağlantı geçmişinizi gözden geçirin:</strong> Daha önce paket bağlantı satın alındıysa bunu not edin. Google, bu tür bağlantıların sağladığı faydanın düzeltmeden sonra geri gelmeyebileceğini söylüyor. Doğal bağlantı yöntemleri için <a href="/blog/kaliteli-backlink-alma-yontemleri">backlink yazımıza</a> bakabilirsiniz.</li>
        <li><strong>Başka bir nedeni eleyin:</strong> Yılsonu mevsimselliği, site taşıma, yavaşlama veya dizinden çıkan sayfalar da aynı haftaya denk gelebilir.</li>
      </ol>

      <h2>Hangi Durumda Ne Yapmalı?</h2>
      <table>
        <thead><tr><th>Bulduğunuz durum</th><th>Önerilen adım</th><th>Beklenecek süre</th></tr></thead>
        <tbody>
          <tr><td>Manuel işlem bildirimi</td><td>Belirtilen sorunu düzeltip Search Console’dan yeniden inceleme isteyin</td><td>İnceleme sonucuna bağlı</td></tr>
          <tr><td>Hacklenmiş sayfalar</td><td>Zararlı içeriği temizleyin, yazılım ve şifreleri güncelleyin, URL’leri kaldırın</td><td>Temizlikten sonra kademeli</td></tr>
          <tr><td>Şablon veya toplu üretilmiş sayfalar</td><td>Birleştirin, gerçekten farklı bilgi verecek şekilde yeniden yazın ya da kaldırın</td><td>Aylar sürebilir</td></tr>
          <tr><td>Satın alınmış bağlantılar</td><td>Yenilerini almayı bırakın, kalıcı ve doğal bağlantıya yönelin</td><td>Kaybedilen fayda geri gelmeyebilir</td></tr>
          <tr><td>İhlal yok, düşüş var</td><td>Çekirdek güncellemeyi ve teknik sorunları değerlendirin, aceleci değişiklik yapmayın</td><td>En az bir hafta izleyin</td></tr>
        </tbody>
      </table>

      <h2>Aralık Çekirdek Güncellemesinden Önce 3 Hazırlık</h2>
      <ul>
        <li><strong>Bugünkü veriyi dışa aktarın:</strong> Search Console’dan son üç ayın sayfa ve sorgu verisini indirin. Çekirdek güncelleme başladığında karşılaştırma noktanız olur.</li>
        <li><strong>Değişiklik günlüğü tutun:</strong> Sitede yaptığınız her değişikliği tarihiyle not edin. Etkiyi doğru nedene bağlamanın en kolay yolu budur.</li>
        <li><strong>Uzun soruları cevaplayın:</strong> Google, Aralık çekirdek güncellemesinin uzun ve karmaşık soruları daha iyi anlamaya odaklandığını açıkladı. Müşterilerinizin gerçekten sorduğu soruları sayfalarınızda açıkça yanıtlayın.</li>
      </ul>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Spam güncellemesinden etkilendiğimi Google bana bildirir mi?</h3>
      <p>Hayır. Spam güncellemeleri otomatik sistemlerle çalışır ve bildirim gönderilmez. Bildirim yalnızca manuel işlemlerde gelir; Search Console’daki Manuel İşlemler bölümünde görünür.</p>
      <h3>Yapay zekâyla yazılmış içerik spam sayılır mı?</h3>
      <p>Tek başına hayır. Google üretim yöntemine değil, içeriğin kullanıcıya fayda sağlayıp sağlamadığına bakar. Sorun, kontrol edilmeden çok sayıda ve birbirinin benzeri sayfa üretmektir; Google bunu ölçeklendirilmiş içerik kötüye kullanımı olarak tanımlar.</p>
      <h3>Şehir sayfalarım spam mı sayılır?</h3>
      <p>Her şehir sayfası spam değildir. O bölgeye özgü bilgi, hizmet ayrıntısı ve gerçek fark içeren sayfalar sorun değildir; yalnızca şehir adı değişen kopya sayfalar risklidir.</p>
      <h3>Toparlanmak ne kadar sürer?</h3>
      <p>Google, ihlal giderildikten sonra otomatik sistemlerin sitenin uyumlu olduğunu öğrenmesinin aylar sürebileceğini belirtiyor. Kesin süre yoktur; kalıcı düzeltme önemlidir.</p>
      <h3>Rakibim bana spam bağlantı gönderirse zarar görür müyüm?</h3>
      <p>Google, sistemlerinin değersiz bağlantıları büyük ölçüde görmezden gelecek şekilde çalıştığını söylüyor. Kendiniz bağlantı satın almadıysanız çoğu durumda bir şey yapmanız gerekmez.</p>

      <h3>Kaynaklar</h3>
      <p><strong>Kaynak:</strong> <a href="https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z" target="_blank" rel="noopener noreferrer">Google Arama Durumu Panosu: Aralık 2026 spam güncellemesi</a> · <a href="https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X" target="_blank" rel="noopener noreferrer">Google Arama Durumu Panosu: Aralık 2026 çekirdek güncellemesi duyurusu</a> · <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer">Google Search Central: Spam politikaları</a> · <a href="https://developers.google.com/search/docs/appearance/spam-updates" target="_blank" rel="noopener noreferrer">Google Search Central: Spam güncellemeleri</a> · <a href="https://support.google.com/webmasters/answer/9044175" target="_blank" rel="noopener noreferrer">Search Console Yardım: Manuel işlemler raporu</a></p>

      <h3>Sonuç</h3>
      <p>Spam güncellemeleri kural dışı kısa yolları hedef alır; kurallara uygun çalışan bir işletme sitesi için endişe değil, kontrol fırsatıdır. Önce manuel işlem ve hack kontrolü, sonra şablon sayfalar ve bağlantı geçmişi. Sitenizin bugünkü durumunu görmek için <a href="/seo-analiz">ücretsiz SEO analizi</a> ile başlayabilir, ihtiyacınıza göre bir plan için <a href="/teklif-al">AI teklif hesaplayıcıyı</a> kullanabilir veya <a href="/hizmetler/seo">SEO hizmetimizi</a> inceleyebilirsiniz. Search Console verinize birlikte bakmak isterseniz <a href="https://wa.me/905355601936?text=Merhaba%2C%20Google%20spam%20g%C3%BCncellemesi%20sonras%C4%B1%20sitem%20i%C3%A7in%20bilgi%20almak%20istiyorum.">WhatsApp’tan yazın</a>; ortalama 2 saat içinde dönüş yapıyoruz.</p>
    `,
  },
]
