import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

// Ana sayfada yapay zekâ hazırlık testine çağıran vurgulu bölüm (9 Aralık 2026, kullanıcı: "dikkat çekici").
// Sağdaki kart ÖRNEK sonuçtur (etiketli); animasyon yalnız CSS (globals.css: .yz-cubuk, .eticaret-parla).
const ORNEK = [
  { ad: 'Veri', p: 4 },
  { ad: 'Süreç', p: 3 },
  { ad: 'Müşteri iletişimi', p: 2 },
  { ad: 'Ekip', p: 5 },
  { ad: 'Yönetim', p: 4 },
]

export default function YzTestKart() {
  const toplam = ORNEK.reduce((s, a) => s + a.p, 0)
  const zayif = ORNEK.reduce((en, a) => (a.p < en.p ? a : en), ORNEK[0])
  return (
    <section aria-labelledby="yz-test" className="py-12 sm:py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/araclar/yapay-zeka-hazirlik-testi" prefetch={false} aria-label="Ücretsiz yapay zekâ hazırlık testine başla"
          className="eticaret-parla group flex flex-col md:flex-row md:items-center gap-6 md:gap-10 rounded-3xl bg-gradient-to-br from-[#1d4ed8] via-[#4338ca] to-[#7c3aed] p-5 sm:p-8 md:p-10 shadow-[0_25px_70px_-25px_rgba(67,56,202,0.8)] ring-2 ring-[#a5b4fc] hover:ring-[#FDE047] transition-shadow">
          <div className="flex-1 min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE047] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0F1B2D] mb-4">
              <Sparkles size={13} /> Ücretsiz test · 2 dakika
            </p>
            <h2 id="yz-test" className="text-[#ffffff] font-extrabold text-2xl sm:text-4xl leading-tight mb-3">
              Şirketiniz yapay zekâya hazır mı? <span className="text-[#FDE047]">10 soruda öğrenin.</span>
            </h2>
            <p className="text-[#e0e7ff] text-sm sm:text-base leading-relaxed mb-5">
              Veri, süreç, müşteri iletişimi, ekip ve yönetim: puanınızı, en zayıf alanınızı ve atmanız gereken ilk 3 adımı hemen görün. Kayıt yok, e-posta istemiyoruz.
            </p>
            <span className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDE047] px-6 py-3 text-sm sm:text-base font-extrabold text-[#0F1B2D] shadow-lg">
              Teste başla <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>

          <div aria-hidden="true" className="w-full md:w-[300px] md:shrink-0 rounded-2xl bg-[#ffffff] p-4 sm:p-5 shadow-2xl md:rotate-[1.5deg] md:group-hover:rotate-0 transition-transform">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085] mb-3">Örnek sonuç</p>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative h-16 w-16 shrink-0 rounded-full" style={{ background: `conic-gradient(#2563EB 0 ${(toplam / 30) * 100}%, #E4E7EC 0)` }}>
                <div className="absolute inset-[6px] rounded-full bg-[#ffffff] flex items-center justify-center">
                  <span className="text-[#0F1B2D] font-extrabold text-lg leading-none">{toplam}<span className="text-[#667085] text-[10px] font-semibold">/30</span></span>
                </div>
              </div>
              <div>
                <p className="inline-flex rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-bold text-[#1D4ED8]">Hazır</p>
                <p className="text-[#475467] text-xs mt-1">Önce: <strong className="text-[#B45309]">{zayif.ad}</strong></p>
              </div>
            </div>
            <ul className="space-y-2">
              {ORNEK.map((a, i) => (
                <li key={a.ad}>
                  <div className="flex justify-between text-[11px] text-[#344054] mb-0.5"><span>{a.ad}</span><span>{a.p}/6</span></div>
                  <div className="h-1.5 rounded-full bg-[#EEF2F6] overflow-hidden">
                    <div className={`yz-cubuk h-full rounded-full ${a.ad === zayif.ad ? 'bg-[#F59E0B]' : 'bg-[#2563EB]'}`} style={{ width: `${(a.p / 6) * 100}%`, animationDelay: `${i * 0.12}s` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Link>
      </div>
    </section>
  )
}
