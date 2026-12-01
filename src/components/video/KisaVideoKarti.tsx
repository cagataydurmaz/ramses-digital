'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Instagram, Play } from 'lucide-react'
import { shortsKaresi, type KisaVideo } from '@/lib/youtube'

export const IG_PROFIL = 'https://www.instagram.com/ramsesdijital/'
export const igAdresi = (v: KisaVideo) => (v.ig ? `https://www.instagram.com/reel/${v.ig}/` : `${IG_PROFIL}reels/`)

// Dikey video kartı: Instagram'daki kancalı kapak. Kart aktifken (fare üstünde / telefonda ekranın ortasında)
// video YouTube'da varsa içinden kareler yumuşakça belirir (yalnızca opacity). YouTube'da yoksa karta basınca Instagram açılır.
export default function KisaVideoKarti({ v, ac, genislik = 'w-[44vw] sm:w-[210px]', tabIndex }: { v: KisaVideo; ac: () => void; genislik?: string; tabIndex?: number }) {
  const kutu = useRef<HTMLButtonElement>(null)
  const [aktif, setAktif] = useState(false)

  useEffect(() => {
    const el = kutu.current
    if (!el || !v.yt || !window.matchMedia('(hover: none)').matches) return
    const io = new IntersectionObserver(([e]) => setAktif(e.intersectionRatio > 0.85), { threshold: [0, 0.85, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [v.yt])

  return (
    <button ref={kutu} type="button" tabIndex={tabIndex} onClick={ac} onMouseEnter={() => setAktif(true)} onMouseLeave={() => setAktif(false)}
      className={`group shrink-0 snap-start text-left ${genislik}`} aria-label={`${v.yt ? 'Videoyu izle' : 'Instagram’da izle'}: ${v.baslik}`}>
      <span className="relative block aspect-[9/16] rounded-2xl overflow-hidden bg-[#13284F] ring-1 ring-black/5 shadow-[0_10px_30px_-12px_rgba(15,27,45,.45)] transition-transform duration-300 group-hover:-translate-y-1">
        <Image src={v.kapak} alt="" fill sizes="(max-width: 640px) 45vw, 210px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {aktif && v.yt && [1, 2, 3].map((n, i) => (
          <Image key={n} src={shortsKaresi(v.yt!, n as 1 | 2 | 3)} alt="" fill sizes="(max-width: 640px) 45vw, 210px"
            className="object-cover opacity-0 kv-kare" style={{ animationDelay: `${0.6 + i * 1.6}s`, animationDuration: '6.4s' }} />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
        <span className="absolute left-3 bottom-3 w-10 h-10 rounded-full bg-white/95 text-[#13284F] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
          {v.yt ? <Play className="w-4 h-4 ml-0.5" fill="currentColor" /> : <Instagram className="w-4 h-4" />}
        </span>
      </span>
      <span className="block mt-2.5 text-[13px] sm:text-sm font-semibold leading-snug text-white line-clamp-2">{v.baslik}</span>
    </button>
  )
}
