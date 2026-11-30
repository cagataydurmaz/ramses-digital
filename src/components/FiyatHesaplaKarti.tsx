import Link from 'next/link'
import { Calculator, ArrowRight } from 'lucide-react'

// "Fiyatınızı 1 dakikada görün" kartı (kullanıcı onaylı, 30 Kasım 2026).
// Sitede açık fiyat yok; fiyat arayan ziyaretçiyi AI teklif hesaplayıcıya yönlendirir.
// Hizmet sayfalarında Kısa özet kutusunun hemen altında, fiyat blog yazılarında başlığın altında durur.
// href: varsayılan /teklif-al; sayfada hesaplayıcı varsa onun çapası (#fiyat-hesapla gibi).
// bolum: true ise kendi <section> boşluğuyla gelir (hizmet sayfaları); false ise içerik sütununa gömülür (blog).
export default function FiyatHesaplaKarti({ href = '/teklif-al', bolum = true }: { href?: string; bolum?: boolean }) {
  const kart = (
    <div className="max-w-3xl mx-auto rounded-xl border border-white/[0.08] bg-[#0D1225] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex items-start gap-3 flex-1">
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
          <Calculator size={20} className="text-blue-400" />
        </div>
        <div>
          <p className="text-white font-semibold">Fiyatınızı 1 dakikada görün</p>
          <p className="text-zinc-400 text-sm leading-relaxed">İşletmenizi ve istediğiniz hizmeti seçin, size özel tahmini fiyat aralığı hemen çıksın.</p>
        </div>
      </div>
      <Link
        href={href}
        className="btn-supur inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium transition-all shrink-0"
      >
        Fiyatı Hesapla <ArrowRight size={15} />
      </Link>
    </div>
  )
  if (!bolum) return <div className="mb-8 sm:mb-10">{kart}</div>
  return <section className="px-6 pb-12 -mt-6">{kart}</section>
}
