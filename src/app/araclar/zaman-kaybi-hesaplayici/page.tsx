import type { Metadata } from 'next'
import AracSayfasi from '@/components/araclar/AracSayfasi'
import ZamanKaybiAraci from '@/components/araclar/ZamanKaybiAraci'

const BASLIK = 'Zaman Kaybı Hesaplayıcı – Ücretsiz | Ramses Dijital'
const ACIKLAMA = 'Elle tekrarlanan işler (veri girişi, aynı mesajlar, hatırlatma, rapor) size haftada, ayda ve yılda kaç saate ve ne kadara mal oluyor? Hemen hesaplayın.'
const URL = 'https://ramsesdigital.com/araclar/zaman-kaybi-hesaplayici'

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: URL },
  openGraph: { title: BASLIK, description: ACIKLAMA, url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

const sss = [
  { q: 'Hesap nasıl yapılıyor?', a: 'Girdiğiniz haftalık saatler toplanır. Ay için 4,33 hafta, yıl için 52 hafta kullanılır. Tam zamanlı karşılığı, aylık saatin haftada 45 saat çalışan birinin aylık saatine (~195) bölünmesiyle bulunur. Maliyet girerseniz saatlik maliyet = aylık maliyet ÷ 195 olarak hesaplanır.' },
  { q: 'Çıkan rakam otomasyonla tamamen kazanılır mı?', a: 'Hayır, buna söz vermiyoruz. Sonuç, bu işlere bugün ne kadar zaman harcadığınızı gösterir. Otomasyonla ne kadarının azalacağı işin yapısına göre değişir; bazı işler neredeyse tamamen otomatik olur, bazılarında yalnızca hazırlık kısmı kısalır.' },
  { q: 'Bilgilerim kaydediliyor mu?', a: 'Hayır. Hesap tarayıcınızda yapılır, girdiğiniz hiçbir rakam sunucuya gönderilmez. Sonucunuzu yalnızca “WhatsApp’tan gönder” düğmesine basarsanız biz görürüz.' },
  { q: 'Saatleri tam bilmiyorum, ne girmeliyim?', a: 'Kabaca bir tahmin yeterli. Daha doğru sonuç için bir hafta boyunca bu işlere harcanan süreyi not edip tekrar hesaplayabilirsiniz.' },
  { q: 'Hangi işler otomasyona uygun?', a: 'Kurala bağlı ve sık tekrarlanan işler en uygun olanlardır: programlar arası veri aktarımı, hatırlatmalar, sık sorulan sorulara cevap, şablondan teklif ve rapor hazırlama. Karar ve yorum gerektiren işler ise insanda kalır.' },
]

export default function Page() {
  return (
    <AracSayfasi slug="zaman-kaybi-hesaplayici" baslik="Zaman Kaybı Hesaplayıcı"
      aciklama="Elle tekrarlanan işlere ekip olarak haftada kaç saat harcadığınızı girin; ayda, yılda kaç saate ve ne kadara mal olduğunu ve otomasyona ilk aday işleri görün."
      sss={sss} hizmet={{ label: 'İş Akışı Otomasyonu', href: '/hizmetler/n8n-otomasyon' }}
      blog={{ label: 'E-Ticaret İçin 7 Pratik n8n Otomasyonu', href: '/blog/e-ticaret-icin-n8n-otomasyon-ornekleri' }}>
      <ZamanKaybiAraci />
    </AracSayfasi>
  )
}
