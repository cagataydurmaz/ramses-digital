'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Sparkles, MessageCircle, Phone, Receipt, X } from 'lucide-react'
import { trackEvent, trackLead } from '@/lib/tracking'
import { waMesaj, whatsappAc } from '@/lib/whatsapp'

// Akıllı davet balonları (29 Kasım 2026, kullanıcı onaylı önizleme).
// Kurallar: aynı anda tek balon, ziyaret başına en fazla bir tane, dokunulmazsa 25 sn sonra kendiliğinden kapanır,
// kapatılınca/tıklanınca 7 gün çıkmaz,
// ekranı kaplamaz (Google'ın telefonda cezalandırdığı tam ekran açılır pencere değildir).
// Sıra: 2. ziyarette "Sizi arayalım" (10 sn) > hizmet sayfasında "Fiyat al" (25 sn / sayfanın yarısı)
// > diğer sayfalarda asistan balonu (15 sn / sayfanın yarısı); masaüstünde çıkış niyetinde "Ayrılmadan önce".
// Yalnızca küçük zamanlayıcılar ve pasif dinleyiciler; animasyon transform/opacity.

type Tur = 'asistan' | 'cikis' | 'arayalim' | 'fiyat'

const KAPALI_ANAHTAR = 'balon-kapali-ts'
const OTURUM_ANAHTAR = 'balon-gosterildi'
const ZIYARET_ANAHTAR = 'ziyaret-sayisi'
const YEDI_GUN = 7 * 24 * 60 * 60 * 1000
const HARIC = /^\/(teklif-al|iletisim|gizlilik|cerez|kvkk|araclar\/)/
const HIZMET = /(seo|google-ads|web-tasarim|dijital-pazarlama|reklam-ajansi|yazilim-ajansi|^\/hizmetler|^\/sektorler)/

function konuAdi(yol: string) {
  if (typeof document === 'undefined') return ''
  const ad = document.title.split(' | ')[0].split(' – ')[0].split(' — ')[0].trim()
  if (/google-ads/.test(yol)) return `${ad.replace(/ Google Ads.*$/i, '')} Google Ads`.trim()
  if (/web-tasarim/.test(yol)) return `${ad.replace(/ Web Tasarım.*$/i, '')} web sitesi`.trim()
  if (/-seo$/.test(yol)) return `${ad.replace(/ SEO.*$/i, '')} SEO`.trim()
  return ''
}

export default function AkilliBalon() {
  const yol = usePathname() || '/'
  const [tur, setTur] = useState<Tur | null>(null)
  const [telefon, setTelefon] = useState('')
  const [hata, setHata] = useState('')
  const gosterildi = useRef(false)
  const etkilesim = useRef(false)

  // Profesyonel sitelerdeki gibi: dokunulmazsa 25 sn sonra kendiliğinden kapanır (7 gün yasağı koymaz,
  // sonraki ziyarette tekrar çıkabilir). Fare üstündeyken ya da numara yazılırken kapanmaz.
  useEffect(() => {
    if (!tur) return
    const t = setTimeout(() => {
      if (etkilesim.current) return
      trackEvent('balon_zaman_asimi', { tur })
      setTur(null)
    }, 25000)
    return () => clearTimeout(t)
  }, [tur])

  useEffect(() => {
    if (HARIC.test(yol)) return
    // Önizleme/test: ?balon=asistan|cikis|arayalim|fiyat balonu hemen gösterir
    const zorla = new URLSearchParams(window.location.search).get('balon') as Tur | null
    if (zorla && ['asistan', 'cikis', 'arayalim', 'fiyat'].includes(zorla)) {
      setTur(zorla)
      return
    }
    let ziyaret = 1
    try {
      const k = Number(localStorage.getItem(KAPALI_ANAHTAR) || 0)
      if (k && Date.now() - k < YEDI_GUN) return
      if (sessionStorage.getItem(OTURUM_ANAHTAR)) return
      if (!sessionStorage.getItem('ziyaret-sayildi')) {
        sessionStorage.setItem('ziyaret-sayildi', '1')
        localStorage.setItem(ZIYARET_ANAHTAR, String(Number(localStorage.getItem(ZIYARET_ANAHTAR) || 0) + 1))
      }
      ziyaret = Number(localStorage.getItem(ZIYARET_ANAHTAR) || 1)
    } catch {
      return
    }

    const goster = (t: Tur) => {
      if (gosterildi.current) return
      gosterildi.current = true
      try {
        sessionStorage.setItem(OTURUM_ANAHTAR, t)
      } catch {}
      setTur(t)
      trackEvent('balon_gosterildi', { tur: t })
      temizle()
    }

    const zamanlayicilar: ReturnType<typeof setTimeout>[] = []
    let kaydirmaTuru: Tur | null = null
    const kaydirma = () => {
      if (!kaydirmaTuru) return
      const oran = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight
      if (oran > 0.5) goster(kaydirmaTuru)
    }
    const cikis = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) goster('cikis')
    }
    const temizle = () => {
      zamanlayicilar.forEach(clearTimeout)
      window.removeEventListener('scroll', kaydirma)
      document.removeEventListener('mouseout', cikis)
    }

    if (ziyaret >= 2) {
      zamanlayicilar.push(setTimeout(() => goster('arayalim'), 10000))
    } else if (HIZMET.test(yol)) {
      kaydirmaTuru = 'fiyat'
      zamanlayicilar.push(setTimeout(() => goster('fiyat'), 25000))
    } else {
      kaydirmaTuru = 'asistan'
      zamanlayicilar.push(setTimeout(() => goster('asistan'), 15000))
    }
    if (kaydirmaTuru) window.addEventListener('scroll', kaydirma, { passive: true })
    if (window.matchMedia('(min-width: 768px) and (pointer: fine)').matches) document.addEventListener('mouseout', cikis)
    return temizle
  }, [yol])

  const kapat = (eylem: 'kapat' | 'tikla' = 'kapat') => {
    try {
      localStorage.setItem(KAPALI_ANAHTAR, String(Date.now()))
    } catch {}
    if (tur) trackEvent(eylem === 'tikla' ? 'balon_tiklandi' : 'balon_kapatildi', { tur })
    setTur(null)
  }

  if (!tur) return null
  const konu = konuAdi(yol)

  const icerik: Record<Tur, { renk: string; ikon: JSX.Element; baslik: string; metin: string }> = {
    asistan: {
      renk: 'bg-indigo-500',
      ikon: <Sparkles size={17} />,
      baslik: konu ? `${konu} fiyatını merak ediyor musunuz?` : 'Size en uygun hizmeti birlikte bulalım',
      metin: 'Asistanımız ihtiyacınızı sorup tahmini fiyatı 30 saniyede çıkarsın.',
    },
    cikis: {
      renk: 'bg-[#25D366]',
      ikon: <MessageCircle size={17} />,
      baslik: 'Ayrılmadan önce: ücretsiz site analizi',
      metin: "Sitenizin adresini WhatsApp'tan gönderin, durumunu inceleyip size dönelim.",
    },
    arayalim: {
      renk: 'bg-blue-600',
      ikon: <Phone size={17} />,
      baslik: 'Tekrar hoş geldiniz. Sizi arayalım mı?',
      metin: 'Numaranızı bırakın, uygun olduğunuz saatte kısaca görüşelim.',
    },
    fiyat: {
      renk: 'bg-amber-500',
      ikon: <Receipt size={17} />,
      baslik: konu ? `${konu} için size özel fiyat` : 'Size özel fiyat 30 saniyede',
      metin: 'Birkaç soruyu yanıtlayın, ihtiyacınıza uygun teklif hemen hazırlansın.',
    },
  }
  const c = icerik[tur]

  const asistanAc = () => {
    kapat('tikla')
    window.dispatchEvent(new Event('asistan-ac'))
  }
  const whatsappAnaliz = () => {
    kapat('tikla')
    trackLead('whatsapp')
    whatsappAc(waMesaj('Ücretsiz site analizi', [], 'Sitemin adresini paylaşıyorum, inceleyebilir misiniz?'), 'Ayrılmadan önce balonu')
  }
  const fiyatAl = () => {
    kapat('tikla')
    const hedef = document.getElementById('teklif-hesapla')
    if (hedef) hedef.scrollIntoView({ behavior: 'smooth' })
    else window.location.href = '/teklif-al'
  }
  const fiyatWhatsapp = () => {
    kapat('tikla')
    trackLead('whatsapp')
    whatsappAc(waMesaj('Fiyat bilgisi', [konu && `Konu: ${konu}`], 'Bana uygun fiyatı öğrenebilir miyim?'), 'Fiyat balonu')
  }
  const arayin = (e: React.FormEvent) => {
    e.preventDefault()
    const rakam = telefon.replace(/\D/g, '')
    if (rakam.length < 10) {
      setHata('Lütfen geçerli bir telefon numarası yazın.')
      return
    }
    kapat('tikla')
    trackLead('geri_arama')
    whatsappAc(waMesaj('Geri arama talebi', [`Telefon: ${telefon}`], 'Uygun olduğunuzda beni arayabilir misiniz?'), 'Sizi arayalım balonu')
  }

  const birincil = 'flex-1 text-center text-[13px] font-semibold rounded-xl px-3 py-2.5 transition-colors'

  return (
    <div
      role="dialog"
      aria-label={c.baslik}
      onMouseEnter={() => (etkilesim.current = true)}
      onFocus={() => (etkilesim.current = true)}
      onTouchStart={() => (etkilesim.current = true)}
      className="akilli-balon fixed z-40 left-3 right-3 bottom-[calc(140px+env(safe-area-inset-bottom))] md:left-auto md:right-6 md:bottom-[164px] md:w-[340px] bg-white text-[#0f1b2d] rounded-2xl p-4 pr-9 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] border border-slate-200"
    >
      <button type="button" onClick={() => kapat()} aria-label="Kapat" className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-slate-600">
        <X size={16} />
      </button>
      <div className="flex gap-3 items-start">
        <span className={`${c.renk} w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0`} aria-hidden>
          {c.ikon}
        </span>
        <div>
          <p className="text-[14px] font-semibold leading-snug">{c.baslik}</p>
          <p className="text-[12.5px] text-slate-600 mt-1 leading-relaxed">{c.metin}</p>
        </div>
      </div>
      {tur === 'asistan' && (
        <div className="flex gap-2 mt-3">
          <button type="button" onClick={asistanAc} className={`${birincil} bg-blue-600 hover:bg-blue-700 text-white`}>Asistana sor</button>
        </div>
      )}
      {tur === 'cikis' && (
        <div className="flex gap-2 mt-3">
          <button type="button" onClick={whatsappAnaliz} className={`${birincil} bg-[#25D366] hover:bg-[#1ebe5b] text-white`}>WhatsApp'tan yaz</button>
        </div>
      )}
      {tur === 'fiyat' && (
        <div className="flex gap-2 mt-3">
          <button type="button" onClick={fiyatAl} className={`${birincil} bg-blue-600 hover:bg-blue-700 text-white`}>Fiyat al</button>
          <button type="button" onClick={fiyatWhatsapp} className={`${birincil} bg-[#25D366] hover:bg-[#1ebe5b] text-white`}>WhatsApp</button>
        </div>
      )}
      {tur === 'arayalim' && (
        <form onSubmit={arayin} className="mt-3">
          <div className="flex gap-2">
            <input
              aria-label="Telefon numaranız"
              type="tel"
              inputMode="tel"
              value={telefon}
              onChange={(e) => {
                setTelefon(e.target.value)
                setHata('')
              }}
              placeholder="05xx xxx xx xx"
              className="flex-1 min-w-0 bg-slate-100 rounded-xl px-3 py-2.5 text-[14px] text-[#0f1b2d] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="text-[13px] font-semibold rounded-xl px-4 bg-blue-600 hover:bg-blue-700 text-white">Arayın</button>
          </div>
          {hata && <p className="text-[12px] text-red-600 mt-1.5">{hata}</p>}
        </form>
      )}
    </div>
  )
}
