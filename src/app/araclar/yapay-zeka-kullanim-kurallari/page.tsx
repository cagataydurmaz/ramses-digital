import type { Metadata } from 'next'
import AracSayfasi from '@/components/araclar/AracSayfasi'
import YzKurallarAraci from '@/components/araclar/YzKurallarAraci'

const BASLIK = 'Yapay Zekâ Kullanım Kuralları Şablonu | Ramses Dijital'
const ACIKLAMA = 'Şirketiniz için yapay zekâ (ChatGPT, Claude, Gemini) kullanım kuralları taslağını birkaç tıkla oluşturun: izinli araçlar, girilmeyecek bilgiler, KVKK ve onay kuralları.'
const URL = 'https://ramsesdigital.com/araclar/yapay-zeka-kullanim-kurallari'

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: URL },
  openGraph: { title: BASLIK, description: ACIKLAMA, url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

const sss = [
  { q: 'Şirketimizde yapay zekâ kullanım kuralına neden ihtiyaç var?', a: 'Çalışanlar ChatGPT gibi araçları çoğu zaman kendi başlarına kullanmaya başlar. Yazılı bir kural olmadığında müşteri bilgisi, fiyat listesi veya sözleşme gibi bilgiler farkında olmadan bu araçlara girilebilir. Kısa ve açık bir kural, hem verileri korur hem de ekibin aracı rahatça kullanmasını sağlar.' },
  { q: 'Bu metin hukuki olarak yeterli mi?', a: 'Hayır, bu genel bir taslaktır ve hukuki görüş değildir. Şirketinizin sektörüne, sözleşmelerine ve KVKK süreçlerine göre değişiklik gerekebilir. Yürürlüğe koymadan önce hukuk danışmanınıza kontrol ettirmeniz önerilir.' },
  { q: 'Yazdığım bilgiler kaydediliyor mu?', a: 'Hayır. Metin tarayıcınızda oluşturulur; şirket adı dahil hiçbir bilgi sunucuya gönderilmez.' },
  { q: 'Kişisel veriler yapay zekâya hiç girilemez mi?', a: 'Şablon, güvenli tarafta kalmak için kişisel verilerin bu araçlara girilmemesini, gerekirse önce anonim hale getirilmesini önerir. Kişisel verileri işleyen bir yapay zekâ sistemi kurulacaksa bu, ayrı bir KVKK değerlendirmesi gerektirir.' },
  { q: 'Kuralları ekibe nasıl anlatmalıyız?', a: 'Metni tek sayfa halinde paylaşıp kısa bir toplantıda örneklerle anlatmak en etkili yoldur. Ekibinize yarım günlük yapay zekâ atölyesi de düzenleyebiliriz; atölyede kurallar ekibin kendi işinden örneklerle uygulanır.' },
]

export default function Page() {
  return (
    <AracSayfasi slug="yapay-zeka-kullanim-kurallari" baslik="Yapay Zekâ Kullanım Kuralları Şablonu"
      aciklama="Şirket adınızı yazın, izinli araçları ve girilmeyecek bilgileri seçin; ekibinizle paylaşabileceğiniz kullanım kuralları taslağı hemen hazır olsun."
      sss={sss} hizmet={{ label: 'Dijital Dönüşüm ve Yapay Zekâ', href: '/hizmetler/dijital-donusum' }}
      blog={{ label: 'ChatGPT, Claude, Gemini: İşletmeniz İçin Hangisi?', href: '/blog/chatgpt-claude-gemini-isletmeler-icin-karsilastirma' }}>
      <YzKurallarAraci />
    </AracSayfasi>
  )
}
