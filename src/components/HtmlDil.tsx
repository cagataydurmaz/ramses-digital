'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Kök layout'ta <html lang="tr"> sabit. İngilizce sayfada (/en) sayfa dilini "en" yapar,
// başka sayfaya geçince "tr"ye döndürür. İlk açılış için layout <head> içindeki küçük betik de aynı işi yapar.
export default function HtmlDil() {
  const yol = usePathname()
  useEffect(() => {
    document.documentElement.lang = yol === '/en' ? 'en' : 'tr'
  }, [yol])
  return null
}
