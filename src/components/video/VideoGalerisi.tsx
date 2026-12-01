'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Play } from 'lucide-react'
import { KONU_ADLARI, yatayKapak, type KanalVideo, type KisaVideo, type Oynatilan } from '@/lib/youtube'
import KisaVideoKarti, { igAdresi } from './KisaVideoKarti'
import VideoOynatici from './VideoOynatici'

// /videolar: konuya göre süzülen kısa videolar (dikey ızgara) + yatay eğitim videoları. Oynatma sitede, açılan pencerede.
export default function VideoGalerisi({ shorts, yatay }: { shorts: KisaVideo[]; yatay: KanalVideo[] }) {
  const [konu, setKonu] = useState<string | null>(null)
  const [acik, setAcik] = useState<{ liste: Oynatilan[]; sira: number } | null>(null)
  const konular = useMemo(() => Object.keys(KONU_ADLARI).filter((k) => shorts.some((v) => v.konular.includes(k))), [shorts])
  const gorunen = konu ? shorts.filter((v) => v.konular.includes(konu)) : shorts
  const oynayan: Oynatilan[] = gorunen.filter((v) => v.yt).map((v) => ({ id: v.yt!, baslik: v.baslik, shorts: true }))
  const cip = (aktif: boolean) => `px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${aktif ? 'bg-blue-600 border-blue-600 text-white' : 'border-white/15 text-zinc-300 hover:border-blue-500'}`

  return (
    <>
      {shorts.length > 0 && (
        <section aria-labelledby="kisa" className="py-12 sm:py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 id="kisa" className="text-3xl sm:text-4xl font-bold text-white mb-2">Kısa videolar</h2>
            <p className="text-zinc-400 mb-6">30 saniyelik, hemen uygulanabilir ipuçları. Karta dokunun; aşağı kaydırarak sıradakine geçin.</p>
            {konular.length > 1 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button type="button" className={cip(!konu)} onClick={() => setKonu(null)}>Tümü</button>
                {konular.map((k) => <button key={k} type="button" className={cip(konu === k)} onClick={() => setKonu(k)}>{KONU_ADLARI[k]}</button>)}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {gorunen.map((v) => <KisaVideoKarti key={v.anahtar} v={v} genislik="w-full" ac={() => (v.yt ? setAcik({ liste: oynayan, sira: oynayan.findIndex((o) => o.id === v.yt) }) : window.open(igAdresi(v), '_blank', 'noopener'))} />)}
            </div>
          </div>
        </section>
      )}
      {yatay.length > 0 && (
        <section aria-labelledby="yatay" className="py-12 sm:py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 id="yatay" className="text-3xl sm:text-4xl font-bold text-white mb-2">Eğitim videoları</h2>
            <p className="text-zinc-400 mb-6">Bir konuyu adım adım anlatan, 1 dakikalık videolar.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {yatay.map((v, i) => (
                <button key={v.id} type="button" onClick={() => setAcik({ liste: yatay, sira: i })} className="group text-left" aria-label={`Videoyu izle: ${v.baslik}`}>
                  <span className="relative block aspect-video rounded-2xl overflow-hidden bg-[#13284F] ring-1 ring-black/5 shadow-[0_10px_30px_-12px_rgba(15,27,45,.45)] transition-transform duration-300 group-hover:-translate-y-1">
                    <Image src={yatayKapak(v.id)} alt="" fill sizes="(max-width: 640px) 92vw, 380px" className="object-cover" />
                    <span className="absolute left-3 bottom-3 w-11 h-11 rounded-full bg-white/95 text-[#13284F] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"><Play className="w-4 h-4 ml-0.5" fill="currentColor" /></span>
                  </span>
                  <span className="block mt-3 font-semibold leading-snug text-white">{v.baslik}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      {acik && <VideoOynatici liste={acik.liste} sira={acik.sira} kapat={() => setAcik(null)} degistir={(n) => setAcik({ ...acik, sira: n })} />}
    </>
  )
}
