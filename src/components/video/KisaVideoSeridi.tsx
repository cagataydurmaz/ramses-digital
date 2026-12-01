'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { KisaVideo } from '@/lib/youtube'
import KayanSerit from '@/components/KayanSerit'
import KisaVideoKarti, { igAdresi } from './KisaVideoKarti'
import VideoOynatici from './VideoOynatici'

const SEKTOR_KONULARI = ['guzellik', 'dis', 'sac-ekimi', 'emlak']

// "30 saniyede dijital pazarlama" kısa video şeridi (ana sayfa, sektör sayfaları, blog).
// Liste ekrana yaklaşınca /api/kisa-videolar'dan gelir (sayfanın ilk yüklemesine yük bindirmez).
// konu verilirse önce o konunun videoları, yetmezse en yeniler eklenir. Hiç video yoksa bölüm görünmez.
export default function KisaVideoSeridi({
  ust = 'Kısa videolar',
  baslik = '30 saniyede dijital pazarlama',
  aciklama = 'Her gün yeni bir ipucu. Karta dokunun, video burada oynasın.',
  konu,
  adet = 10,
  enAz = 3,
  akan = true,
}: { ust?: string; baslik?: string; aciklama?: string; konu?: string; adet?: number; enAz?: number; akan?: boolean }) {
  const kutu = useRef<HTMLElement>(null)
  const serit = useRef<HTMLDivElement>(null)
  const [liste, setListe] = useState<KisaVideo[] | null>(null)
  const [acik, setAcik] = useState<number | null>(null)

  useEffect(() => {
    const el = kutu.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      fetch('/api/kisa-videolar', { cache: 'no-cache' }).then((r) => r.json()).then((shorts: KisaVideo[]) => {
        // konu="genel": sektöre özel olmayan videolar (ör. avukat sayfasında güzellik videosu çıkmasın)
        const sektorel = (v: KisaVideo) => v.konular.some((k) => SEKTOR_KONULARI.includes(k))
        const ilgili = konu && konu !== 'genel' ? shorts.filter((v) => v.konular.includes(konu)) : []
        const digerleri = shorts.filter((v) => !ilgili.includes(v) && (!konu || !sektorel(v)))
        setListe([...ilgili, ...digerleri].slice(0, adet))
      }).catch(() => setListe([]))
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [konu, adet])

  if (liste && liste.length < enAz) return null
  // Sitede oynayabilenler (YouTube'da açık olanlar); oynatıcıda aşağı/yukarı bunlar arasında gezilir
  const oynayan = (liste ?? []).filter((v) => v.yt).map((v) => ({ id: v.yt!, baslik: v.baslik, shorts: true }))
  const ac = (v: KisaVideo) => (v.yt ? setAcik(oynayan.findIndex((o) => o.id === v.yt)) : window.open(igAdresi(v), '_blank', 'noopener'))
  const akisListesi = liste && liste.length ? Array.from({ length: Math.ceil(7 / liste.length) }).flatMap(() => liste) : []
  const kaydir = (yon: 1 | -1) => serit.current?.scrollBy({ left: yon * 460, behavior: 'smooth' })

  return (
    <section ref={kutu} aria-labelledby="kisa-videolar" className="py-12 sm:py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-blue-500 text-sm font-medium tracking-wider uppercase mb-2">{ust}</p>
            <h2 id="kisa-videolar" className="text-3xl sm:text-4xl font-bold text-white mb-2">{baslik}</h2>
            <p className="text-zinc-400">{aciklama}</p>
          </div>
          <div className={`${akan ? 'hidden' : 'hidden sm:flex'} items-center gap-2 shrink-0`}>
            <button type="button" aria-label="Geri kaydır" onClick={() => kaydir(-1)} className="w-11 h-11 rounded-full border border-white/15 text-white hover:border-blue-500 hover:text-blue-500 flex items-center justify-center transition-colors"><ChevronLeft className="w-5 h-5" /></button>
            <button type="button" aria-label="İleri kaydır" onClick={() => kaydir(1)} className="w-11 h-11 rounded-full border border-white/15 text-white hover:border-blue-500 hover:text-blue-500 flex items-center justify-center transition-colors"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </div>
        {liste && akan ? (
          // Sola doğru kendiliğinden akar; tutup kaydırılabilir, fare üstündeyken durur (KayanSerit).
          // Döngü kesintisiz olsun diye liste en az ~7 karta tamamlanır ve iki kez verilir (ikinci kopya ekran okuyucuya gizli).
          <div className="-mx-6">
            <KayanSerit sure={Math.max(28, akisListesi.length * 6)} ariaLabel="Kısa videolar">
              {[0, 1].map((kopya) => (
                <div key={kopya} className="flex gap-3 sm:gap-4 pl-3 sm:pl-4 pb-2" aria-hidden={kopya === 1 || undefined}>
                  {akisListesi.map((v, i) => <KisaVideoKarti key={`${kopya}-${i}`} v={v} tabIndex={kopya === 1 ? -1 : undefined} ac={() => ac(v)} />)}
                </div>
              ))}
            </KayanSerit>
          </div>
        ) : (
          <div ref={serit} className="kv-serit flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-2">
            {liste
              ? liste.map((v) => <KisaVideoKarti key={v.anahtar} v={v} ac={() => ac(v)} />)
              : Array.from({ length: 5 }).map((_, i) => <span key={i} className="shrink-0 w-[44vw] sm:w-[210px] aspect-[9/16] rounded-2xl bg-white/5 animate-pulse" />)}
          </div>
        )}
        <div className="mt-5 flex justify-center sm:justify-start">
          <Link href="/videolar" className="inline-flex items-center gap-2 text-blue-500 font-semibold hover:gap-3 transition-all">Tüm videolar <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
      {acik !== null && acik >= 0 && <VideoOynatici liste={oynayan} sira={acik} kapat={() => setAcik(null)} degistir={setAcik} />}
    </section>
  )
}
