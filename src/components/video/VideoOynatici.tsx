'use client'

import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { trackEvent } from '@/lib/tracking'
import { waLink, waMesaj } from '@/lib/whatsapp'
import type { KanalVideo } from '@/lib/youtube'

// Sitede açılan dikey oynatıcı (Reels gibi): ok tuşları, kaydırma ve yukarı/aşağı düğmeleriyle sıradaki video.
// YouTube'un çerez bırakmayan alanından (youtube-nocookie.com) ve yalnızca açılınca yüklenir.
export default function VideoOynatici({ liste, sira, kapat, degistir }: { liste: KanalVideo[]; sira: number; kapat: () => void; degistir: (n: number) => void }) {
  const v = liste[sira]
  const dokunY = useRef<number | null>(null)
  const git = useCallback((yon: 1 | -1) => {
    const n = sira + yon
    if (n >= 0 && n < liste.length) degistir(n)
  }, [sira, liste.length, degistir])

  useEffect(() => {
    const tus = (e: KeyboardEvent) => {
      if (e.key === 'Escape') kapat()
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') git(1)
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') git(-1)
    }
    const eski = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', tus)
    return () => { window.removeEventListener('keydown', tus); document.body.style.overflow = eski }
  }, [kapat, git])

  useEffect(() => { if (v) trackEvent('video_izle', { video: v.id }) }, [v])
  if (!v) return null

  const kaynak = `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1${v.shorts ? `&loop=1&playlist=${v.id}` : ''}`
  const dugme = 'w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors disabled:opacity-30'

  // Sayfanın katmanlarından (menü, yüzen düğmeler) bağımsız olsun diye doğrudan <body>'ye çizilir
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={v.baslik} className="tema-koyu fixed inset-0 z-[10000] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={kapat}
      onTouchStart={(e) => { dokunY.current = e.touches[0].clientY }}
      onTouchEnd={(e) => { const b = dokunY.current; if (b == null) return; const d = e.changedTouches[0].clientY - b; if (Math.abs(d) > 60) git(d < 0 ? 1 : -1); dokunY.current = null }}>
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 max-h-full" onClick={(e) => e.stopPropagation()}>
        <div className="hidden sm:flex flex-col gap-3">
          <button type="button" aria-label="Önceki video" className={dugme} onClick={() => git(-1)} disabled={sira === 0}><ChevronUp className="w-5 h-5" /></button>
          <button type="button" aria-label="Sonraki video" className={dugme} onClick={() => git(1)} disabled={sira === liste.length - 1}><ChevronDown className="w-5 h-5" /></button>
        </div>
        <div className="relative rounded-2xl overflow-hidden bg-black shadow-2xl" style={v.shorts ? { height: 'min(78vh, 150vw)', aspectRatio: '9 / 16' } : { width: 'min(92vw, 1000px)', aspectRatio: '16 / 9' }}>
          <iframe key={v.id} src={kaynak} title={v.baslik} className="absolute inset-0 w-full h-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          <button type="button" aria-label="Kapat" onClick={kapat} className="absolute top-2 right-2 sm:hidden w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex sm:hidden items-center gap-2 w-full">
          <button type="button" aria-label="Önceki video" className={dugme} onClick={() => git(-1)} disabled={sira === 0}><ChevronUp className="w-5 h-5" /></button>
          <a href={waLink(waMesaj(`“${v.baslik}” videonuzu izledim, bilgi almak istiyorum.`))} target="_blank" rel="noopener noreferrer"
            className="flex-1 rounded-full bg-[#25D366] text-white text-sm font-semibold text-center py-3">WhatsApp’tan yazın</a>
          <button type="button" aria-label="Sonraki video" className={dugme} onClick={() => git(1)} disabled={sira === liste.length - 1}><ChevronDown className="w-5 h-5" /></button>
        </div>
        <div className="hidden md:flex flex-col gap-3 w-60">
          <p className="text-white font-semibold leading-snug">{v.baslik}</p>
          <p className="text-zinc-400 text-sm">{sira + 1} / {liste.length} · Aşağı kaydırın ya da ok tuşlarını kullanın</p>
          <a href={waLink(waMesaj(`“${v.baslik}” videonuzu izledim, bilgi almak istiyorum.`))} target="_blank" rel="noopener noreferrer"
            className="mt-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-semibold text-center py-2.5">WhatsApp’tan yazın</a>
          <a href={v.shorts ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer"
            className="rounded-xl border border-white/30 hover:border-white/60 text-white text-sm text-center py-2.5">YouTube’da aç</a>
          <a href="https://www.instagram.com/ramsesdijital/" target="_blank" rel="noopener noreferrer"
            className="rounded-xl border border-white/30 hover:border-white/60 text-white text-sm text-center py-2.5">Instagram’da takip edin</a>
        </div>
        <button type="button" aria-label="Kapat" onClick={kapat} className={`hidden sm:flex self-start ${dugme}`}><X className="w-5 h-5" /></button>
      </div>
    </div>,
    document.body,
  )
}
