// Google yorumları + diğer müşteri referansları — tek kaynak.
// Anasayfadaki kayan yorum şeridi bu diziyi kullanır (sadece görünür içerik;
// Review/AggregateRating şeması YAYINLANMAZ — işletme kendi yorumları için uygun değil).
// Aynı müşterinin hem Google yorumu hem site referansı olduğu durumlarda
// (Furkan Arıkan, Mert Anıl Güler) sadece Google yorumu tutuldu.
export interface CustomerReview {
  name: string
  subtitle: string
  rating: number
  text: string
  source: 'google' | 'site'
  date: string // ISO — schema.org Review datePublished için
}

export const reviews: CustomerReview[] = [
  {
    name: 'donhakano',
    subtitle: '',
    rating: 5,
    text: 'İşlerini gerçekten severek ve özenle yapan bir ekip. İletişimleri güçlü, ilgileri oldukça güzel ve çözüm odaklı yaklaşımları takdire değer. Memnun kaldığım bir deneyim oldu. Ramses Dijital ekibine teşekkür eder, başarılarının devamını dilerim.',
    source: 'google',
    date: '2026-12-02',
  },
  {
    name: 'Batuhan Özbalaban',
    subtitle: '',
    rating: 5,
    text: 'İlgisi, çözüm odaklı çalışması ve işini yakınen takip etmesiyle oldukça profesyonel bir çalışma ile karşılaştım. Özellikle son medya tarafında işimizi oldukça hızlandırdı. Kendilerine burdan da teşekkürlerimi iletmek isterim.',
    source: 'google',
    date: '2026-12-02',
  },
  {
    name: 'Salih Y.',
    subtitle: '',
    rating: 5,
    text: 'Çok hızlı bir şekilde web sitemizi hazırladılar. Telefondan rahatlıkla girilebilen bir sayfa olmasını özellikle belirtmiştim, tam da buna uygun yaptılar. Her aşamada bilgi verdiler.',
    source: 'google',
    date: '2026-11-24',
  },
  {
    name: 'Mustafa Şengün',
    subtitle: '',
    rating: 5,
    text: 'Şirketimizin web sitesini ve SEO çalışması işini Ramses Dijital’e teslim ettik. İnternet üzerinden bulmuştum. Beklediğimden çok daha güzel bir web sitesi ve organik çalışmalar gerçekleştirdi. Verdiğiniz emek ve hizmet için çok teşekkür ederim.',
    source: 'google',
    date: '2026-11-24',
  },
  {
    name: 'Halil Uçar',
    subtitle: '',
    rating: 5,
    text: 'Bizim siteyi ve dijital işleri devrettikten sonra arkamıza bakmadık diyebilirim. İlgililer, sorduğun soruya günlerce beklemeden cevap veriyorlar. Fiyat/performans olarak da gayet başarılılar.',
    source: 'google',
    date: '2026-09-24',
  },
  {
    name: 'Mehmet Akay',
    subtitle: '',
    rating: 5,
    text: 'Vermiş olduğunuz hizmet ve özellikle Çağatay Bey’in ilgi alakası için çok teşekkür ederim.',
    source: 'google',
    date: '2026-09-24',
  },
  {
    name: 'Ceko Mahsun',
    subtitle: '',
    rating: 5,
    text: 'Olağanüstü bir hizmet.',
    source: 'google',
    date: '2026-09-24',
  },
  {
    name: 'Furkan Arıkan',
    subtitle: 'Kurucu Avukat, Furkan Arıkan Hukuk Bürosu',
    rating: 5,
    text: 'Harika bir işletme, tüm süreçlerde çok yardımcı olan bir ekibe sahipler, her şey için teşekkürler!',
    source: 'google',
    date: '2026-07-19',
  },
  {
    name: 'furkan tanır',
    subtitle: '',
    rating: 5,
    text: 'İşletmemizin reklam faaliyetlerini başarıyla yürütüyorlar. Çağatay bey çok yardımcı oldu, ilgili ve işini titizlikle yapıyor.',
    source: 'google',
    date: '2026-07-19',
  },
  {
    name: 'Atalay Durmaz',
    subtitle: '',
    rating: 5,
    text: 'İşini titizlikle yapan, vizyoner bir ekip.',
    source: 'google',
    date: '2026-05-26',
  },
  {
    name: 'Mert Anıl Güler',
    subtitle: 'Kurucu Avukat, Mert Anıl Güler Hukuk Bürosu',
    rating: 5,
    text: "Harika ötesi. Aldığım hizmetten çok memnun kaldım. Ramses'le yollarımızın kesişmesi büyük şans oldu. Kesinlikle tavsiye ediyorum. Çağatay Bey'e ne istediğinizi anlatmanız yeter. Tekrar teşekkürler.",
    source: 'google',
    date: '2026-07-24',
  },
  {
    name: 'Nur Çelen',
    subtitle: 'Kocaeli Psikolog',
    rating: 5,
    text: 'Web sitemi ve reklam süreçlerimi profesyonel bir şekilde yönetti. Süreç boyunca her konuda hızlı geri dönüş aldı, isteklerimi dikkate aldı ve ortaya tam istediğim gibi bir çalışma çıktı. Emeğiniz ve ilginiz için çok teşekkür ederim.',
    source: 'google',
    date: '2026-07-24',
  },
  {
    name: 'Gamzeli Dermokozmetik',
    subtitle: 'E-Ticaret Ekibi',
    rating: 5,
    text: 'Ramses Dijital, eczacı güvencesiyle sunduğumuz ürünleri doğru kitleye ulaştıran bir e-ticaret sitesi kurdu. Cilt analizi aracı sayesinde müşterilerimiz kendilerine en uygun ürünü kolayca buluyor.',
    source: 'site',
    date: '2026-04-15',
  },
]
