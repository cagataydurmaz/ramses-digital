'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

// Teklif hesaplayıcı sayfanın altında duruyor: JavaScript'i ilk açılışta değil,
// ziyaretçi bölüme yaklaşınca yüklenir. Bölüm başlığı ve açıklaması sunucuda
// üretilmeye devam eder (SehirTeklifBolumu); burası yalnızca etkileşimli araç.
const TeklifAlCalculator = dynamic(() => import('./TeklifAlCalculator'), { ssr: false })

export default function TembelTeklifHesaplayici() {
  const ref = useRef<HTMLDivElement>(null)
  const [goster, setGoster] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGoster(true)
          io.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={goster ? '' : 'min-h-[640px]'}>
      {goster && <TeklifAlCalculator />}
    </div>
  )
}
