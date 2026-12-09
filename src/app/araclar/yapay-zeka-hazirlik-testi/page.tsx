import type { Metadata } from 'next'
import AracSayfasi from '@/components/araclar/AracSayfasi'
import YzHazirlikTesti from '@/components/araclar/YzHazirlikTesti'

const BASLIK = 'Yapay Zekâ Hazırlık Testi – Ücretsiz, 2 Dakika | Ramses Dijital'
const ACIKLAMA = 'Şirketiniz yapay zekâ ve otomasyona hazır mı? 10 soruda puanınızı, veri, süreç, müşteri iletişimi, ekip ve yönetim durumunuzu ve ilk 3 adımı görün.'
const URL = 'https://ramsesdigital.com/araclar/yapay-zeka-hazirlik-testi'

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: URL },
  openGraph: { title: BASLIK, description: ACIKLAMA, url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

const sss = [
  { q: 'Bu test neyi ölçüyor?', a: 'Beş alanı ölçer: veri, süreç, müşteri iletişimi, ekip ve yönetim. Her alanda 2 soru vardır; her cevap 0 ile 3 puan arasındadır ve toplam puan 30 üzerinden hesaplanır. En düşük puanlı alan için ilk 3 adım önerilir.' },
  { q: 'Cevaplarım kaydediliyor mu?', a: 'Hayır. Test tamamen tarayıcınızda çalışır; cevaplarınız hiçbir sunucuya gönderilmez. Sonucunuzu yalnızca “WhatsApp’tan gönder” düğmesine basarsanız biz görürüz.' },
  { q: 'Küçük bir işletmeyiz, bu test bize uygun mu?', a: 'Evet. Sorular birkaç kişilik bir işletmeden çok şubeli bir şirkete kadar her ölçekte cevaplanabilecek şekilde yazıldı. Önemli olan şirketin büyüklüğü değil, bilgilerin ve işlerin ne kadar düzenli olduğudur.' },
  { q: 'Puanım düşük çıktı, yapay zekâ kullanamaz mıyız?', a: 'Kullanabilirsiniz. Düşük puan, önce temel düzenin kurulması gerektiğini gösterir. Bilgileri tek yere toplamak ve sık soruları yazılı hale getirmek, çoğu zaman yapay zekâdan önce gelen ve en hızlı sonuç veren adımdır.' },
  { q: 'Sonuç kesin bir değerlendirme mi?', a: 'Hayır, bu bir öz değerlendirmedir ve sizin cevaplarınıza dayanır. Hangi işin otomasyona uygun olduğunu netleştirmek için süreçlerinize birlikte bakmak gerekir; sonucunuzu WhatsApp’tan gönderirseniz ücretsiz olarak değerlendiririz.' },
]

export default function Page() {
  return (
    <AracSayfasi slug="yapay-zeka-hazirlik-testi" baslik="Yapay Zekâ Hazırlık Testi"
      aciklama="10 soruyu cevaplayın; şirketinizin yapay zekâ ve otomasyona ne kadar hazır olduğunu ve atmanız gereken ilk 3 adımı hemen görün. Kayıt yok, e-posta istemiyoruz."
      sss={sss} hizmet={{ label: 'İş Akışı Otomasyonu', href: '/hizmetler/n8n-otomasyon' }}
      blog={{ label: 'ChatGPT, Claude, Gemini: İşletmeniz İçin Hangisi?', href: '/blog/chatgpt-claude-gemini-isletmeler-icin-karsilastirma' }}>
      <YzHazirlikTesti />
    </AracSayfasi>
  )
}
