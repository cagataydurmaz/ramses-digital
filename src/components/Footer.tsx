import Link from 'next/link'
import { Phone, MessageCircle, Instagram, Linkedin, Youtube, MapPin, ChevronDown } from 'lucide-react'
import { ilSeo } from '@/lib/ilSeo'
import { sektorSehir } from '@/lib/sektorSehir'

const services = [
  { label: 'SEO & İçerik Optimizasyonu', href: '/hizmetler/seo', hoverClass: 'hover:text-blue-400' },
  { label: 'Google Ads & Performans', href: '/hizmetler/google-ads', hoverClass: 'hover:text-violet-400' },
  { label: 'Instagram & Facebook Reklamları', href: '/hizmetler/meta-reklam', hoverClass: 'hover:text-pink-400' },
  { label: 'Web Tasarımı & Geliştirme', href: '/hizmetler/web-tasarim', hoverClass: 'hover:text-emerald-400' },
  { label: 'E-ticaret: Mağaza + Reklam', href: '/hizmetler/e-ticaret', hoverClass: 'hover:text-emerald-400' },
  { label: 'Sosyal Medya Yönetimi', href: '/hizmetler/sosyal-medya', hoverClass: 'hover:text-pink-400' },
  { label: 'E-Posta & Otomasyon', href: '/hizmetler/eposta-otomasyon', hoverClass: 'hover:text-orange-400' },
  { label: 'Dijital Dönüşüm & Yapay Zekâ', href: '/hizmetler/dijital-donusum', hoverClass: 'hover:text-blue-400' },
  { label: 'n8n İş Akışı Otomasyonu', href: '/hizmetler/n8n-otomasyon', hoverClass: 'hover:text-fuchsia-400' },
  { label: 'Veri Analizi & Danışmanlık', href: '/hizmetler/veri-analizi', hoverClass: 'hover:text-cyan-400' },
]

const quickLinks = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hizmetler', label: 'Hizmetler' },
  { href: '/sehirler', label: 'Şehirler' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/portfolyo', label: 'Portföy' },
  { href: '/urunler', label: 'Ürünlerimiz' },
  { href: '/blog', label: 'Blog' },
  { href: '/iletisim', label: 'İletişim' },
  { href: '/musteri-merkezi', label: 'Müşteri Merkezi' },
  { href: '/teklif-al', label: 'AI Teklif Al' },
  { href: '/seo-analiz', label: 'Ücretsiz SEO Analizi' },
  { href: '/araclar', label: 'Ücretsiz Araçlar' },
  { href: '/videolar', label: 'Videolar' },
  { href: '/sektorler', label: 'Sektörler' },
]

const localPages = [
  { href: '/seo-ajansi', label: 'SEO Ajansı (Türkiye Geneli)' },
  { href: '/google-ads-ajansi', label: 'Google Ads Ajansı (Türkiye Geneli)' },
  { href: '/web-tasarim-ajansi', label: 'Web Tasarım Ajansı (Türkiye Geneli)' },
  { href: '/yazilim-ajansi', label: 'Yazılım Ajansı (Türkiye Geneli)' },
  { href: '/izmit-reklam-ajansi', label: 'İzmit Reklam Ajansı' },
  { href: '/izmit-dijital-pazarlama', label: 'İzmit Dijital Pazarlama' },
  { href: '/izmit-seo', label: 'İzmit SEO' },
  { href: '/izmit-web-tasarim', label: 'İzmit Web Tasarım' },
  { href: '/izmit-google-ads', label: 'İzmit Google Ads' },
  { href: '/izmit-yazilim-ajansi', label: 'İzmit Yazılım Ajansı' },
  { href: '/kocaeli-dijital-pazarlama', label: 'Kocaeli Dijital Pazarlama' },
  { href: '/kocaeli-reklam-ajansi', label: 'Kocaeli Reklam Ajansı' },
  { href: '/kocaeli-seo', label: 'Kocaeli SEO' },
  { href: '/kocaeli-web-tasarim', label: 'Kocaeli Web Tasarım' },
  { href: '/kocaeli-google-ads', label: 'Kocaeli Google Ads' },
  { href: '/kocaeli-yazilim-ajansi', label: 'Kocaeli Yazılım Ajansı' },
  { href: '/istanbul-dijital-pazarlama', label: 'İstanbul Dijital Pazarlama' },
  { href: '/istanbul-reklam-ajansi', label: 'İstanbul Reklam Ajansı' },
  { href: '/istanbul-seo', label: 'İstanbul SEO' },
  { href: '/istanbul-web-tasarim', label: 'İstanbul Web Tasarım' },
  { href: '/istanbul-google-ads', label: 'İstanbul Google Ads' },
  { href: '/istanbul-yazilim-ajansi', label: 'İstanbul Yazılım Ajansı' },
  { href: '/ankara-dijital-pazarlama', label: 'Ankara Dijital Pazarlama' },
  { href: '/ankara-reklam-ajansi', label: 'Ankara Reklam Ajansı' },
  { href: '/ankara-seo', label: 'Ankara SEO' },
  { href: '/ankara-web-tasarim', label: 'Ankara Web Tasarım' },
  { href: '/ankara-google-ads', label: 'Ankara Google Ads' },
  { href: '/ankara-yazilim-ajansi', label: 'Ankara Yazılım Ajansı' },
  { href: '/izmir-dijital-pazarlama', label: 'İzmir Dijital Pazarlama' },
  { href: '/izmir-reklam-ajansi', label: 'İzmir Reklam Ajansı' },
  { href: '/izmir-seo', label: 'İzmir SEO' },
  { href: '/izmir-web-tasarim', label: 'İzmir Web Tasarım' },
  { href: '/izmir-google-ads', label: 'İzmir Google Ads' },
  { href: '/izmir-yazilim-ajansi', label: 'İzmir Yazılım Ajansı' },
  { href: '/bursa-dijital-pazarlama', label: 'Bursa Dijital Pazarlama' },
  { href: '/bursa-reklam-ajansi', label: 'Bursa Reklam Ajansı' },
  { href: '/bursa-seo', label: 'Bursa SEO' },
  { href: '/bursa-web-tasarim', label: 'Bursa Web Tasarım' },
  { href: '/bursa-google-ads', label: 'Bursa Google Ads' },
  { href: '/bursa-yazilim-ajansi', label: 'Bursa Yazılım Ajansı' },
  { href: '/antalya-dijital-pazarlama', label: 'Antalya Dijital Pazarlama' },
  { href: '/antalya-reklam-ajansi', label: 'Antalya Reklam Ajansı' },
  { href: '/antalya-seo', label: 'Antalya SEO' },
  { href: '/antalya-web-tasarim', label: 'Antalya Web Tasarım' },
  { href: '/antalya-google-ads', label: 'Antalya Google Ads' },
  { href: '/antalya-yazilim-ajansi', label: 'Antalya Yazılım Ajansı' },
  { href: '/gaziantep-dijital-pazarlama', label: 'Gaziantep Dijital Pazarlama' },
  { href: '/gaziantep-reklam-ajansi', label: 'Gaziantep Reklam Ajansı' },
  { href: '/gaziantep-seo', label: 'Gaziantep SEO' },
  { href: '/gaziantep-web-tasarim', label: 'Gaziantep Web Tasarım' },
  { href: '/gaziantep-google-ads', label: 'Gaziantep Google Ads' },
  { href: '/gaziantep-yazilim-ajansi', label: 'Gaziantep Yazılım Ajansı' },
  { href: '/konya-dijital-pazarlama', label: 'Konya Dijital Pazarlama' },
  { href: '/konya-reklam-ajansi', label: 'Konya Reklam Ajansı' },
  { href: '/konya-seo', label: 'Konya SEO' },
  { href: '/konya-web-tasarim', label: 'Konya Web Tasarım' },
  { href: '/konya-google-ads', label: 'Konya Google Ads' },
  { href: '/konya-yazilim-ajansi', label: 'Konya Yazılım Ajansı' },
  { href: '/mersin-dijital-pazarlama', label: 'Mersin Dijital Pazarlama' },
  { href: '/mersin-reklam-ajansi', label: 'Mersin Reklam Ajansı' },
  { href: '/mersin-seo', label: 'Mersin SEO' },
  { href: '/mersin-web-tasarim', label: 'Mersin Web Tasarım' },
  { href: '/mersin-google-ads', label: 'Mersin Google Ads' },
  { href: '/mersin-yazilim-ajansi', label: 'Mersin Yazılım Ajansı' },
  { href: '/kayseri-dijital-pazarlama', label: 'Kayseri Dijital Pazarlama' },
  { href: '/kayseri-reklam-ajansi', label: 'Kayseri Reklam Ajansı' },
  { href: '/kayseri-seo', label: 'Kayseri SEO' },
  { href: '/kayseri-web-tasarim', label: 'Kayseri Web Tasarım' },
  { href: '/kayseri-google-ads', label: 'Kayseri Google Ads' },
  { href: '/kayseri-yazilim-ajansi', label: 'Kayseri Yazılım Ajansı' },
  { href: '/eskisehir-dijital-pazarlama', label: 'Eskişehir Dijital Pazarlama' },
  { href: '/eskisehir-reklam-ajansi', label: 'Eskişehir Reklam Ajansı' },
  { href: '/eskisehir-seo', label: 'Eskişehir SEO' },
  { href: '/eskisehir-web-tasarim', label: 'Eskişehir Web Tasarım' },
  { href: '/eskisehir-google-ads', label: 'Eskişehir Google Ads' },
  { href: '/eskisehir-yazilim-ajansi', label: 'Eskişehir Yazılım Ajansı' },
  ...ilSeo.map((il) => ({ href: `/${il.slug}-seo`, label: `${il.ad} SEO` })),
  { href: '/gebze-google-ads', label: 'Gebze Google Ads' },
  { href: '/gebze-dijital-pazarlama', label: 'Gebze Dijital Pazarlama' },
  { href: '/dilovasi-dijital-pazarlama', label: 'Dilovası Dijital Pazarlama' },
  { href: '/cayirova-dijital-pazarlama', label: 'Çayırova Dijital Pazarlama' },
  { href: '/kartepe-dijital-pazarlama', label: 'Kartepe Dijital Pazarlama' },
  { href: '/basiskele-dijital-pazarlama', label: 'Başiskele Dijital Pazarlama' },
  ...sektorSehir.map((s) => ({ href: `/${s.slug}`, label: `${s.sehir.ad} ${s.meslek.baslik}` })),
]

// Şehir sayfalarını şehir şehir grupla: "Kayseri SEO" → Kayseri / SEO.
const sehirGruplari = localPages.reduce<[string, { href: string; sehir: string; hizmet: string }[]][]>(
  (gruplar, page) => {
    const genel = page.label.includes('(Türkiye Geneli)')
    const sehir = genel ? 'Türkiye Geneli' : page.label.split(' ')[0]
    const hizmet = genel ? page.label.replace(' (Türkiye Geneli)', '') : page.label.slice(sehir.length + 1)
    const grup = gruplar.find(([ad]) => ad === sehir)
    const oge = { href: page.href, sehir: genel ? '' : sehir, hizmet }
    if (grup) grup[1].push(oge)
    else gruplar.push([sehir, [oge]])
    return gruplar
  },
  []
)

const foundingYear = 2019
const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#080D18] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.3fr_1.3fr_1fr] gap-7 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center justify-between gap-4 lg:block">
            <Link href="/" className="flex items-center gap-1 lg:mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/amblem.png" alt="" width={44} height={44} loading="lazy" className="mr-2" />
              <span className="text-blue-500 font-bold text-xl tracking-tight">RAMSES</span>
              <span className="text-white font-light text-xl tracking-tight">Dijital</span>
            </Link>
            <p className="hidden lg:block text-zinc-400 text-sm leading-relaxed mb-5">
              Performans odaklı dijital pazarlama ajansı. SEO, Google Ads ve n8n otomasyon ile markanızı dijitalde büyütüyoruz.
            </p>
            <div className="flex items-center gap-2.5">
              {/* Sosyal medya linkleri — aria-label ile ekran okuyucu desteği */}
              <a
                href="https://www.instagram.com/ramsesdijital/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram sayfamızı ziyaret edin"
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-blue-500/20 border border-white/[0.06] hover:border-blue-500/40 flex items-center justify-center text-zinc-400 hover:text-blue-400 transition-all"
              >
                <Instagram size={14} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/company/ramses-digital-agency/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn sayfamızı ziyaret edin"
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-blue-500/20 border border-white/[0.06] hover:border-blue-500/40 flex items-center justify-center text-zinc-400 hover:text-blue-400 transition-all"
              >
                <Linkedin size={14} aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/@RamsesDijital"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube kanalımızı ziyaret edin"
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-blue-500/20 border border-white/[0.06] hover:border-blue-500/40 flex items-center justify-center text-zinc-400 hover:text-blue-400 transition-all"
              >
                <Youtube size={14} aria-hidden="true" />
              </a>
            </div>
            </div>
          </div>

          {/* Quick Links — h3 kullan (h4 heading hiyerarşisini bozar) */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-2 lg:mb-3">Hızlı Linkler</h3>
            <ul className="flex flex-wrap gap-x-4 lg:block">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-zinc-400 hover:text-white text-sm transition-colors py-1.5 lg:py-1 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-2 lg:mb-3">Hizmetlerimiz</h3>
            <ul className="flex flex-wrap gap-x-4 lg:block">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    prefetch={false}
                    className={`text-zinc-400 ${service.hoverClass} text-sm transition-colors py-1.5 lg:py-1 block`}
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-2 lg:mb-3">İletişim</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+905355601936"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <Phone size={14} className="text-blue-500 shrink-0" aria-hidden="true" />
                  +90 (535) 560 19 36
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/905355601936"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <MessageCircle size={14} className="text-blue-500 shrink-0" aria-hidden="true" />
                  WhatsApp: 0535 560 19 36
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/xKzk4Q5VCeK4ePbz6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <MapPin size={14} className="text-blue-500 shrink-0" aria-hidden="true" />
                  Dolphin AVM Kat:2, İzmit/Kocaeli
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Şehir sayfaları — tek butonla açılır. Bağlantılar HTML'de her zaman var
            (details kapalıyken de), Google tüm şehir sayfalarını görmeye devam eder. */}
        <details className="group mt-8 pt-6 border-t border-white/[0.05]">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer inline-flex items-center gap-2 border border-white/10 hover:border-white/20 rounded-full px-5 py-2.5 text-sm text-zinc-300 hover:text-white transition-colors select-none">
            <MapPin size={14} className="text-blue-400" />
            Hizmet Verdiğimiz Şehirler
            <ChevronDown size={14} className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-12 gap-y-4">
            {sehirGruplari.map(([sehir, sayfalar]) => (
              <div key={sehir} className="sm:flex sm:gap-4">
                <p className="text-zinc-300 text-xs font-semibold sm:w-28 shrink-0 mb-1.5 sm:mb-0">{sehir}</p>
                {/* Bağlantı stili tek yerde (üst öğede): ~200 bağlantıda sınıf tekrarı olmasın, sayfa küçük kalsın */}
                <div className="flex flex-wrap gap-x-4 sm:gap-y-1.5 [&>a]:inline-flex [&>a]:items-center [&>a]:text-zinc-500 [&>a:hover]:text-white [&>a]:text-xs [&>a]:transition-colors">
                  {sayfalar.map((sayfa) => (
                    <Link
                      key={sayfa.href}
                      href={sayfa.href}
                      prefetch={false}
                    >
                      {sayfa.sehir && <span className="sr-only">{sayfa.sehir} </span>}
                      {sayfa.hizmet}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>

        <div className="mt-6 pt-6 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <p className="text-zinc-400 text-xs sm:text-sm">
            © {foundingYear}{currentYear > foundingYear ? `–${currentYear}` : ''} Ramses Dijital Yazılım ve Dijital Pazarlama Ajansı. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/gizlilik-politikasi" className="text-zinc-400 hover:text-white text-xs transition-colors">
              Gizlilik Politikası
            </Link>
            <Link href="/cerez-politikasi" className="text-zinc-400 hover:text-white text-xs transition-colors">
              Çerez Politikası
            </Link>
            <Link href="/en" hrefLang="en" className="text-zinc-400 hover:text-white text-xs transition-colors">
              English
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
