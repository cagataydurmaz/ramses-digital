import BilgiVideosu from '@/components/BilgiVideosu'

// Ürün sayfalarında kısa çizimli hikâye videosu (8 Aralık 2026). Mevcut BilgiVideosu bileşenini kullanır.
export default function HikayeVideoBolumu({ ad, ust, baslik, metin, videoAdi }: { ad: string; ust: string; baslik: string; metin: string; videoAdi: string }) {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div className="text-center md:text-left">
          <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">{ust}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{baslik}</h2>
          <p className="text-zinc-400 text-lg leading-relaxed">{metin}</p>
          <p className="text-zinc-500 text-xs mt-4">Kişiler ve olay kurgudur; ekranlar demodandır.</p>
        </div>
        <BilgiVideosu ad={ad} baslik={videoAdi} />
      </div>
    </section>
  )
}
