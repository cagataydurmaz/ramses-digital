'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { shortsKaresi, type KanalVideo } from '@/lib/youtube'

// Dikey video kartı: videonun kendi kareleri (YouTube, %25/%50/%75). Kart ekranın ortasındayken ya da
// fare üstündeyken kareler yumuşakça değişir (yalnızca opacity, CSS); diğer kareler ancak o an yüklenir.
export default function KisaVideoKarti({ v, ac, genislik = 'w-[44vw] sm:w-[210px]' }: { v: KanalVideo; ac: () => void; genislik?: string }) {
  const kutu = useRef<HTMLButtonElement>(null)
  const [aktif, setAktif] = useState(false)

  useEffect(() => {
    const el = kutu.current
    if (!el || !window.matchMedia('(hover: none)').matches) return
    const io = new IntersectionObserver(([e]) => setAktif(e.intersectionRatio > 0.85), { threshold: [0, 0.85, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <button ref={kutu} type="button" onClick={ac} onMouseEnter={() => setAktif(true)} onMouseLeave={() => setAktif(false)}
      className={`group shrink-0 snap-start text-left ${genislik}`} aria-label={`Videoyu izle: ${v.baslik}`}>
      <span className="relative block aspect-[9/16] rounded-2xl overflow-hidden bg-[#13284F] ring-1 ring-black/5 shadow-[0_10px_30px_-12px_rgba(15,27,45,.45)] transition-transform duration-300 group-hover:-translate-y-1">
        <Image src={shortsKaresi(v.id, 2)} alt="" fill sizes="(max-width: 640px) 45vw, 210px" className="object-cover" />
        {aktif && [1, 3].map((n, i) => (
          <Image key={n} src={shortsKaresi(v.id, n as 1 | 3)} alt="" fill sizes="(max-width: 640px) 45vw, 210px"
            className="object-cover opacity-0 kv-kare" style={{ animationDelay: `${i * 1.6}s` }} />
        ))}
        <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <span className="absolute left-3 bottom-3 w-10 h-10 rounded-full bg-white/95 text-[#13284F] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
        </span>
      </span>
      <span className="block mt-2.5 text-[13px] sm:text-sm font-semibold leading-snug text-white line-clamp-2">{v.baslik}</span>
    </button>
  )
}
