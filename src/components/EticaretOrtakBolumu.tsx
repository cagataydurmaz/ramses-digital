import Link from 'next/link'
import { ShoppingBag, Store, Clapperboard, Megaphone, Search, BarChart3, Handshake, MessageCircle, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react'
import { WHATSAPP_NO } from '@/lib/whatsapp'

// E-ticaret bölümü (8 Aralık 2026, kullanıcı kararı: "e-ticaret tarafına büyük önem ver, vurgulu olsun").
// Systemdio ile ortak iş (kullanıcı: "o iş alırsa ben de kazanacağım, birlikte yapacağız"): sitede dış firma/çözüm ortağı gibi değil,
// Ramses'in kendi e-ticaret ekibi gibi anlatılır. Ortağın rakamları/fiyatları yazılmaz; talep WhatsApp ile bize gelir.
// Kullanıcı isteği (8 Aralık 2026): Systemdio paketlerine doğrudan bağlantı; UTM ile ramsesdigital'den gelen ziyaret ayrışır.
const PAKETLER = 'https://systemdio.com/?utm_source=ramsesdigital&utm_medium=referral&utm_campaign=eticaret#paketler'
const WA = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent('Merhaba, e-ticaret mağazam için bilgi almak istiyorum.')}`

const isler = [
  { ikon: Store, baslik: 'Shopify mağaza kurulumu', metin: 'Mağazanız kurulur ya da mevcut mağazanız satışa göre düzenlenir: ürün sayfası, sepet, ödeme adımları.' },
  { ikon: Clapperboard, baslik: 'Ürün videosu ve Reels çekimi', metin: 'Reklamda ve Instagram’da kullanılacak video ve görseller çekim ve kurgu ekibimizle hazırlanır.' },
  { ikon: Megaphone, baslik: 'Instagram ve Facebook reklamları', metin: 'Satış odaklı Meta kampanyaları, tekrar hedefleme ve haftalık iyileştirme.' },
  { ikon: Search, baslik: 'Google Ads ve SEO', metin: 'Ürününüzü Google’da arayan kişiye alışveriş ve arama reklamlarıyla, kategori sayfalarınızla ulaşırız.' },
  { ikon: BarChart3, baslik: 'Satış ölçümü', metin: 'GA4 ve dönüşüm takibi: hangi reklam, hangi ürün satış getiriyor, açıkça görürsünüz.' },
]

export default function EticaretOrtakBolumu() {
  return (
    <section id="e-ticaret" className="scroll-mt-24 py-16 md:py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="eticaret-parla rounded-3xl bg-gradient-to-br from-[#065f46] via-[#059669] to-[#1d4ed8] ring-2 ring-[#34d399] p-6 md:p-10 shadow-[0_30px_80px_-25px_rgba(5,150,105,0.75)]">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE047] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F1B2D]"><ShoppingBag size={14} /> Yeni · E-ticaret</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffffff59] bg-[#ffffff26] px-3 py-1 text-xs font-semibold text-[#ffffff]"><Handshake size={13} /> Ramses × Systemdio e-ticaret ekibi</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#ffffff] leading-[1.1] mb-4">
            Ürün mü satıyorsunuz?<br />
            <span className="text-[#FDE047]">Mağazadan reklama, tek ekip.</span>
          </h2>
          <p className="text-[#ecfdf5] text-base md:text-lg max-w-3xl mb-8">
            Mağaza kurulumundan ürün videosuna, Instagram reklamından Google’a kadar e-ticaretin tüm işini tek ekip olarak yürütüyoruz. Ayrı ayrı firmayla uğraşmazsınız; muhatabınız tek.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-8">
            {isler.map(({ ikon: Ikon, baslik, metin }) => (
              <div key={baslik} className="kart-kompakt bg-[#ffffff] border border-[#d1fae5] rounded-2xl p-5 shadow-sm">
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#d1fae5] text-[#059669]"><Ikon size={20} /></span>
                <h3 className="text-[#0F1B2D] font-semibold text-base mb-1">{baslik}</h3>
                <p className="text-[#475569] text-sm leading-relaxed">{metin}</p>
              </div>
            ))}
            <div className="kart-kompakt rounded-2xl p-5 bg-[#0F1B2D] border border-[#0F1B2D]">
              <h3 className="text-[#ffffff] font-semibold text-base mb-2">Kimler için?</h3>
              <ul className="space-y-1.5 text-sm text-[#ecfdf5]">
                {['Instagram’dan satış yapan markalar', 'Trendyol’dan kendi sitesine geçmek isteyenler', 'Butik, takı, kozmetik, ev tekstili', 'Kendi ürününü üreten küçük üreticiler'].map((m) => (
                  <li key={m} className="flex items-start gap-2"><CheckCircle2 size={15} className="text-[#FDE047] shrink-0 mt-0.5" />{m}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDE047] hover:bg-[#facc15] px-8 py-4 text-base font-extrabold text-[#0F1B2D] shadow-lg transition-colors">
              <MessageCircle size={18} /> E-ticaret için WhatsApp’tan yazın
            </a>
            <a href={PAKETLER} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#ffffff] bg-[#ffffff26] hover:bg-[#ffffff40] px-7 py-3.5 text-base font-bold text-[#ffffff] transition-colors">
              E-ticaret paketlerini inceleyin <ExternalLink size={16} />
            </a>
            <Link href="/teklif-al" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ffffff] hover:text-[#FDE047]">AI teklif hesaplayıcı <ArrowRight size={14} /></Link>
          </div>
          <p className="mt-3 text-xs text-[#d1fae5]">Ortalama 2 saat içinde dönüş yapıyoruz.</p>
        </div>
      </div>
    </section>
  )
}
