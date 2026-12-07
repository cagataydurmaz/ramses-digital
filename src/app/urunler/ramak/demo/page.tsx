import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, MessageCircle, ShieldCheck } from 'lucide-react'
import RamakDemo from '@/components/ramak/RamakDemo'

const WA = 'https://wa.me/905355601936?text=' + encodeURIComponent('Merhaba, “Ramak” ramak kala bildirim sistemi hakkında bilgi almak istiyorum.')

export const metadata: Metadata = {
  title: 'Ramak Demosu: Ramak Kala Bildirimini Deneyin | Ramses',
  description: 'Çalışanın WhatsApp’tan ramak kala bildirimi ve İSG uzmanının paneli: örnek verilerle, bir dakikada deneyin.',
  alternates: { canonical: 'https://ramsesdigital.com/urunler/ramak/demo' },
  robots: { index: false, follow: true },
}

export default function RamakDemoSayfasi() {
  return (
    <>
      <section className="tema-koyu tema-hero relative pt-28 md:pt-32 pb-10 md:pb-12 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <Link href="/urunler/ramak" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-200 mb-5">
            <ArrowLeft size={15} /> Ramak ürün sayfası
          </Link>
          <div className="flex justify-center mb-5">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5">
              <ShieldCheck size={14} className="text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-wider uppercase">Ücretsiz demo · örnek veri</span>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-[1.1]">
            Ramak’ı bir dakikada deneyin
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Soldaki telefonda çalışan gibi bir bildirim gönderin; sağdaki panelde İSG uzmanı olarak kaydı kapatın. Çalışanın telefonuna “çözüldü” mesajı gider.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto">
          <RamakDemo />
          <div className="mt-10 text-center">
            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1d4ed8] text-[#ffffff] font-semibold px-6 py-3.5 transition-colors">
              <MessageCircle size={16} /> Fabrikanız için WhatsApp’tan bilgi alın
            </a>
            <p className="text-[#64748b] text-sm mt-3">Ortalama 2 saat içinde dönüş yapıyoruz.</p>
          </div>
        </div>
      </section>
    </>
  )
}
