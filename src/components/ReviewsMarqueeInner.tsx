import { Star, ExternalLink } from 'lucide-react'
import { reviews } from '@/lib/reviews'
import KayanSerit from './KayanSerit'

const GOOGLE_REVIEWS_URL = 'https://maps.app.goo.gl/xKzk4Q5VCeK4ePbz6'

// Google "G" ve 5 yıldız hazır dosya (public/ikon): her sayfada 13 kartta satır içi SVG tekrarlanmasın,
// sayfa ~35 KB küçük kalsın (Vercel trafik kotası, 16 Aralık 2026). Görünüm aynı.
function GoogleGIcon({ size = 18 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/ikon/google-g.svg" width={size} height={size} alt="" aria-hidden="true" className="shrink-0" />
}

// Lucide "Star" ile aynı çizim, 5 yıldız tek dosyada.
function Yildizlar() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/ikon/yildiz-5.svg" width={63} height={11} alt="" aria-hidden="true" />
}

// İkinci kopyayı KayanSerit tarayıcıda üretir (kopyala); şerit kendiliğinden kayar, dokunarak da
// kaydırılabilir, bırakınca otomatik kayma devam eder.
function ReviewCards({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {reviews.map((r) => (
        <figure
          key={r.name}
          className="shrink-0 w-[280px] sm:w-[300px] mr-4 bg-[#0D1225] border border-white/[0.06] rounded-xl px-4 py-4 text-center"
        >
          <div className="flex items-center justify-center gap-1.5 mb-2.5">
            {r.rating === 5 && <Yildizlar />}
            {r.source === 'google' && <GoogleGIcon size={13} />}
          </div>
          <blockquote className="text-zinc-300 text-[12.5px] leading-relaxed mb-3">
            &ldquo;{r.text}&rdquo;
          </blockquote>
          <figcaption>
            <p className="text-white font-semibold text-xs">{r.name}</p>
            {r.subtitle && <p className="text-zinc-500 text-xs mt-0.5 leading-snug">{r.subtitle}</p>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function ReviewsMarqueeInner({ title = 'Müşterilerimiz Ne Diyor?' }: { title?: string }) {
  return (
    <section className="relative py-12 sm:py-16 overflow-hidden">
      {/* Başlık ortalı ve dar; şerit ise ekranın bir ucundan diğerine tam genişlik akar. */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="flex items-center justify-center gap-2 text-blue-500 text-sm font-medium tracking-wider uppercase mb-3">
            <GoogleGIcon size={16} />
            Google Yorumları
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            {title}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-zinc-300 text-sm">
              <strong className="text-white font-semibold">5.0/5</strong> Google puanı
            </span>
          </div>
        </div>
      </div>

      <KayanSerit sure={60} ariaLabel="Müşteri yorumları" kopyala>
        <ReviewCards />
      </KayanSerit>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-500 text-blue-400 hover:text-blue-300 px-6 py-3 rounded-full text-sm font-medium transition-all"
          >
            <GoogleGIcon size={15} />
            Google&apos;daki tüm yorumlar
            <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
