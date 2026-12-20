'use client'

// Yılbaşı kar efekti (kullanıcı onayı 20 Aralık 2026: tüm sitede, hafif).
// Yalnız CSS transform/opacity animasyonu; JS yalnız tarih denetimi için.
// 3 Ocak 2027'den itibaren kendiliğinden görünmez. Tıklamayı engellemez (pointer-events: none),
// ekran okuyucudan gizli, "hareketi azalt" açıksa hiç görünmez, telefonda yarısı gösterilir.
import { useEffect, useState } from 'react'

const BITIS = Date.parse('2027-01-03T00:00:00+03:00')
const ADET = 28

// Sabit (her yüklemede aynı) ama düzensiz görünen dağılım
const TANECIKLER = Array.from({ length: ADET }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.13 + n * 13.7) + 1) / 2)
  return {
    x: (r(1) * 100).toFixed(2),
    boyut: (3 + r(2) * 5).toFixed(1),
    sure: (11 + r(3) * 12).toFixed(1),
    gecikme: (-r(4) * 23).toFixed(1),
    salinim: ((r(5) - 0.5) * 120).toFixed(0),
    saydamlik: (0.45 + r(6) * 0.45).toFixed(2),
  }
})

export default function KarEfekti() {
  const [goster, setGoster] = useState(false)
  useEffect(() => {
    if (Date.now() < BITIS) setGoster(true)
  }, [])
  if (!goster) return null
  return (
    <div className="kar-alani" aria-hidden="true">
      {TANECIKLER.map((t, i) => (
        <span
          key={i}
          className="kar-tanesi"
          style={{
            left: `${t.x}%`,
            width: `${t.boyut}px`,
            height: `${t.boyut}px`,
            animationDuration: `${t.sure}s`,
            animationDelay: `${t.gecikme}s`,
            ['--salinim' as string]: `${t.salinim}px`,
            ['--saydamlik' as string]: t.saydamlik,
          }}
        />
      ))}
    </div>
  )
}
