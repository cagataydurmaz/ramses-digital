import type { Metadata } from 'next'
import Link from 'next/link'
import { LifeBuoy, PlusCircle, PlayCircle, Phone, ArrowRight, Headphones, CheckCircle2 } from 'lucide-react'
import { waLink } from '@/lib/whatsapp'

// Mevcut müşteriler için tek giriş (10 Aralık 2026, kullanıcı onayı): destek, yeni iş isteği, eğitim videoları, iletişim.
// Bağlantılarda data-talep-degil var: LeadTracker bunları yeni talep (Ads dönüşümü) saymaz, "destek_whatsapp" olarak ölçer.
const URL = 'https://ramsesdigital.com/musteri-merkezi'
const BASLIK = 'Müşteri Merkezi – Destek ve Yeni İş Talebi | Ramses Dijital'
const ACIKLAMA = 'Ramses Dijital müşterileri için destek, yeni iş ve değişiklik isteği, eğitim videoları ve iletişim tek sayfada.'

export const metadata: Metadata = {
  title: BASLIK,
  description: ACIKLAMA,
  alternates: { canonical: URL },
  openGraph: { title: BASLIK, description: ACIKLAMA, url: URL, images: ['https://ramsesdigital.com/og-image.png'] },
}

const SORUN = waLink('Merhaba, Ramses Dijital müşterisiyim, bir sorun bildirmek istiyorum.\n• Firma / site: \n• Sorun: ')
const YENI_IS = waLink('Merhaba, Ramses Dijital müşterisiyim, yeni bir iş / değişiklik istiyorum.\n• Firma / site: \n• İstek: ')

const yollar = [
  { icon: LifeBuoy, t: 'Sorun bildirin', d: 'Sitede, reklamda, sosyal medyada ya da otomasyonda bir şey yolunda gitmiyorsa yazın.', cta: 'Sorun bildir', href: SORUN, tur: 'sorun', dis: true },
  { icon: PlusCircle, t: 'Yeni iş veya değişiklik', d: 'Yeni sayfa, kampanya, içerik ya da otomasyon eklemek istiyorsanız kısaca anlatın.', cta: 'İstek gönder', href: YENI_IS, tur: 'yeni-is', dis: true },
  { icon: PlayCircle, t: 'Eğitim videoları', d: 'Google, reklam, sosyal medya ve yapay zekâ üzerine kısa, uygulanabilir videolar.', cta: 'Videoları izle', href: '/videolar', tur: '', dis: false },
  { icon: Phone, t: 'Bize ulaşın', d: 'Acil bir durum mu var? Doğrudan arayın ya da iletişim sayfasından yazın.', cta: '0535 560 19 36', href: 'tel:+905355601936', tur: 'telefon', dis: true },
]

const ipuclari = [
  'Firma adınız ya da site adresiniz',
  'Sorunun ekran görüntüsü veya kısa ekran videosu',
  'Sorunun ne zaman başladığı ve hangi cihazda görüldüğü',
]

export default function MusteriMerkeziPage() {
  return (
    <>
      <section className="tema-koyu tema-hero relative pt-28 md:pt-32 pb-12 md:pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(59,130,246,0.06)_40%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <Headphones size={14} className="text-blue-400" />
            <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Müşterilerimiz için</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1]">
            Müşteri Merkezi
            <br />
            <span className="gradient-text">Destek ve yeni iş tek yerde</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Ramses Dijital müşterisiyseniz ihtiyacınıza uygun yolu seçin; mesajınız doğrudan ilgili ekibe ulaşır.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          {yollar.map(({ icon: Icon, t, d, cta, href, tur, dis }) => {
            const ic = (
              <>
                <span className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4"><Icon size={20} className="text-blue-400" /></span>
                <h2 className="text-white font-semibold text-lg mb-2">{t}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{d}</p>
                <span className="text-blue-400 text-sm font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">{cta} <ArrowRight size={14} /></span>
              </>
            )
            const sinif = 'kart-kompakt group block bg-[#0D1225] border border-white/[0.14] hover:border-blue-500/40 rounded-2xl p-6 transition-colors'
            return dis ? (
              <a key={t} href={href} data-talep-degil={tur} className={sinif} {...(href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{ic}</a>
            ) : (
              <Link key={t} href={href} className={sinif}>{ic}</Link>
            )
          })}
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-3xl mx-auto bg-[#0D1225] border border-white/[0.14] rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Destek mesajınızı hızlandıracak 3 bilgi</h2>
          <ul className="space-y-3 mb-5">
            {ipuclari.map((m) => (
              <li key={m} className="flex gap-3 text-zinc-300 text-sm leading-relaxed"><CheckCircle2 size={18} className="text-blue-400 shrink-0 mt-0.5" />{m}</li>
            ))}
          </ul>
          <p className="text-zinc-500 text-sm">Ortalama 2 saat içinde dönüş yapıyoruz.</p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Henüz müşterimiz değil misiniz?</h2>
          <p className="text-zinc-400 mb-6">Ücretsiz araçlarımızı deneyin ya da 30 saniyede size özel teklif alın.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/teklif-al" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg px-6 py-3 transition-colors">Teklif al <ArrowRight size={16} /></Link>
            <Link href="/araclar" className="inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-500 text-blue-400 rounded-lg px-6 py-3 text-sm font-medium transition-colors">Ücretsiz araçlar <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
