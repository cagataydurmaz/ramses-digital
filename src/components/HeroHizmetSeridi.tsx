import Link from 'next/link'
import KayanSerit from '@/components/KayanSerit'

// Telefonda ana sayfa üst bölümünde, puan satırının altında kayan hizmet şeridi (9 Aralık 2026, kullanıcı isteği).
// Marka şeridi gibi sağdan sola kayar (KayanSerit: sürüklenebilir), ama şerit derinliğe eğik durur:
// kartlar sağda uzaktan küçük ve soluk doğar, sola geldikçe büyür. Çevresinde kutu yok; eski video şerit kaldırıldı.
// Her kart kendi hizmet sayfasına gider. Rakamlı iddia/sıralama vaadi yazılmaz. Stiller globals.css: .hiper-*.
type Kart = { href: string; ad: string; etiket: string; icerik: React.ReactNode }

const satir = (metin: string) => <span className="block mt-1 text-[11px] font-bold text-[#ffffff]">{metin}</span>

const KARTLAR: Kart[] = [
  { href: '/hizmetler/seo', ad: 'SEO hizmeti', etiket: 'Görünürlük', icerik: (
    <svg viewBox="0 0 100 34" className="w-full h-7 mt-1" aria-hidden="true">
      <polyline points="2,30 22,24 40,26 58,15 76,12 98,3" fill="none" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="98" cy="3" r="3" fill="#FDE047" />
    </svg>
  ) },
  { href: '/hizmetler/e-ticaret', ad: 'E-ticaret hizmeti', etiket: 'E-ticaret', icerik: satir('🛒 Yeni sipariş geldi') },
  { href: '/hizmetler/google-ads', ad: 'Google Ads hizmeti', etiket: 'Reklam', icerik: (
    <>
      <span className="block mt-1 rounded bg-[#ffffff1f] px-1.5 py-0.5 text-[10px] text-[#BFDBFE]">Sponsorlu</span>
      {satir('📞 Arama geldi')}
    </>
  ) },
  { href: '/araclar/google-yorum-linki', ad: 'Google yorum linki aracı', etiket: 'Google yorumu', icerik: satir('⭐ Yeni yorum geldi') },
  { href: '/hizmetler/seo', ad: 'Yerel SEO ve Google Haritalar', etiket: 'Harita', icerik: satir('📍 Yol tarifi alındı') },
  { href: '/hizmetler/n8n-otomasyon', ad: 'İş akışı otomasyonu', etiket: 'Otomasyon', icerik: satir('🔁 Randevu hatırlatması gitti') },
  { href: '/hizmetler/web-tasarim', ad: 'Web tasarım hizmeti', etiket: 'WhatsApp', icerik: (
    <span className="block mt-1 rounded-lg rounded-tl-none bg-[#25D366] px-2 py-1 text-[10px] font-semibold text-[#ffffff]">Randevu almak istiyorum</span>
  ) },
  { href: '/araclar/yapay-zeka-hazirlik-testi', ad: 'Yapay zekâ hazırlık testi', etiket: 'Yapay zekâ testi', icerik: satir('🧪 Hazırlık puanı: 18/30') },
  { href: '/hizmetler/sosyal-medya', ad: 'Sosyal medya hizmeti', etiket: 'Instagram', icerik: satir('❤️ Reels paylaşıldı') },
  { href: '/teklif-al', ad: 'AI teklif hesaplayıcı', etiket: 'Yapay zekâ', icerik: satir('✨ Teklif hazır') },
]

export default function HeroHizmetSeridi() {
  return (
    <div className="hiper md:hidden relative mt-5 -mx-4 sm:-mx-6">
      <div className="hiper-egik">
        <KayanSerit sure={KARTLAR.length * 4} ariaLabel="Hizmetlerimiz" kopyala>
          <div className="flex shrink-0 items-center gap-3 pr-3 py-3">
            {KARTLAR.map((k) => (
              <Link key={k.etiket} href={k.href} prefetch={false} aria-label={k.ad} className="hiper-kart" draggable={false}>
                <span className="hiper-etiket">{k.etiket}</span>
                {k.icerik}
              </Link>
            ))}
          </div>
        </KayanSerit>
      </div>
    </div>
  )
}
