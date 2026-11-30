'use client'
import { useEffect, useRef, useState } from 'react'

// Telefonda ana sayfa üst bölümünde, puan satırının altında kayan hizmet şeridi (30 Kasım 2026).
// Masaüstünde kartlar arka plan videosunun içinde, başlığın iki yanında durur; telefonda içerik tüm genişliği
// kapladığı için aynı kartlar burada koyu cam bir kutunun içinde yatay şerit olarak geçer (video kutu renginde).
// Sayfa yüklendikten sonra atanır (ilk açılış hızını etkilemez); "hareketi azalt" ve veri tasarrufunda yalnızca poster.
export default function HeroHizmetSeridi() {
  const video = useRef<HTMLVideoElement>(null)
  const [oynuyor, setOynuyor] = useState(false)

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (window.matchMedia('(min-width: 768px)').matches) return
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) return
    let io: IntersectionObserver | undefined
    const baslat = () => {
      v.src = '/video/hero-serit-mobil.mp4'
      v.muted = true
      v.addEventListener('playing', () => setOynuyor(true), { once: true })
      v.play()?.catch(() => {})
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play()?.catch(() => {})
        else v.pause()
      })
      io.observe(v)
    }
    let zamanlayici: number | undefined
    const yuklenince = () => {
      zamanlayici = window.setTimeout(baslat, 1200)
    }
    if (document.readyState === 'complete') yuklenince()
    else window.addEventListener('load', yuklenince, { once: true })
    return () => {
      window.removeEventListener('load', yuklenince)
      window.clearTimeout(zamanlayici)
      io?.disconnect()
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="md:hidden relative mt-6 aspect-[3/1] overflow-hidden pointer-events-none rounded-2xl border border-blue-500/30 bg-[#0A1124] shadow-[0_0_24px_rgba(59,130,246,0.18)]"
    >
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${oynuyor ? 'opacity-0' : 'opacity-100'}`}
        style={{ backgroundImage: "url('/video/hero-serit-poster.jpg')" }}
      />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${oynuyor ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
