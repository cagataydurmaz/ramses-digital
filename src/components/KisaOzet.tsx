// Sayfa başında hero'nun hemen altında duran 2–3 cümlelik net özet kutusu.
// Blog yazılarındaki "Kısa cevap" kutusuyla aynı dilde (mavi kenarlı kart).
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

// guncelleme (YYYY-AA-GG): sayfanın son gerçek içerik güncelleme tarihi; verilirse kutunun altında küçük yazıyla gösterilir.
export default function KisaOzet({ children, guncelleme }: { children: React.ReactNode; guncelleme?: string }) {
  const [y, a, g] = (guncelleme ?? '').split('-').map(Number)
  return (
    <section className="px-6 pb-12">
      <div className="max-w-3xl mx-auto rounded-xl border border-blue-500/25 bg-blue-500/[0.06] px-5 py-4">
        <span className="block text-blue-400 text-xs font-bold uppercase tracking-wider mb-1.5">Kısa özet</span>
        <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{children}</p>
        {guncelleme && (
          <p className="text-zinc-500 text-xs mt-2">
            Son güncelleme: <time dateTime={guncelleme}>{g} {AYLAR[a - 1]} {y}</time>
          </p>
        )}
      </div>
    </section>
  )
}
