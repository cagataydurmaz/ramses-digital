'use client'
import { useEffect, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  AlertTriangle, BarChart3, Camera, CheckCheck, ClipboardList, Cog, Droplets, FileDown, HeartPulse, Lock,
  Mic, Paperclip, RotateCcw, ShieldCheck, Stethoscope, Wrench,
} from 'lucide-react'

// Ramak demosu: tamamen tarayıcıda çalışan, sahte verili bir canlandırma.
// Hiçbir bilgi sunucuya gönderilmez, kaydedilmez; yapay zekâ kullanılmaz (menülü akış).

type Senaryo = 'zemin' | 'kayis' | 'saglik'
type Mesaj = { id: number; kim: 'bot' | 'ben'; metin: string; foto?: Senaryo; saat: string }
type Secenek = { etiket: string; deger: string }
type Durum = 'Yeni' | 'Atandı' | 'Kapandı'
type Kayit = {
  no: string; bolum: string; tur: string; metin: string; durum: Durum; risk?: string; foto?: Senaryo
  kaza?: boolean; yeni?: boolean; sorumlu?: string; duzeltme?: string
}
type Saglik = { no: string; bolum: string; metin: string; durum: 'Yeni' | 'Görüşme planlandı' | 'Görüşüldü'; devam?: boolean; yeni?: boolean }

const SENARYO: Record<Senaryo, { etiket: string; metin: string; bolum?: string; tur?: string; risk?: string; duzeltme?: string; ikon: LucideIcon; zemin: string; foto?: string }> = {
  zemin: {
    etiket: '📷 Yağ birikintisi', metin: 'Pres 3’ün önünde yağ birikmiş, az kalsın kayıyordum.', bolum: 'Pres hattı', tur: 'Kayma / düşme', risk: 'Orta',
    duzeltme: 'Zemindeki yağ temizlendi, sızdıran hidrolik hortum değiştirildi, bölgeye kaymaz paspas kondu.',
    ikon: Droplets, zemin: 'linear-gradient(160deg,#6b7280 0%,#374151 55%,#1f2937 100%)', foto: 'Pres 3 · zemin',
  },
  kayis: {
    etiket: '📷 Korumasız kayış', metin: 'Konveyörün kayış koruması sökülmüş, kayış açıkta dönüyor.', bolum: 'Paketleme', tur: 'Makine', risk: 'Yüksek',
    duzeltme: 'Kayış koruması yerine takıldı; bakım sonrası koruma kontrolü talimata eklendi.',
    ikon: Cog, zemin: 'linear-gradient(160deg,#78716c 0%,#44403c 55%,#1c1917 100%)', foto: 'Konveyör 2 · kayış',
  },
  saglik: { etiket: '🩺 Sağlık şikâyeti', metin: 'Boyahanede çalışırken başım dönüyor, midem bulanıyor.', ikon: HeartPulse, zemin: '' },
}

const BOLUMLER = ['Pres hattı', 'Paketleme', 'Kaynak', 'Depo']
const TURLER = ['Kayma / düşme', 'Makine', 'Elektrik', 'Kimyasal']
const RISKLER = ['Düşük', 'Orta', 'Yüksek']
const SORUMLULAR = ['Bakım ekibi', 'Üretim şefi', 'Temizlik ekibi', 'Depo sorumlusu']

const ILK_KAYITLAR: Kayit[] = [
  { no: 'RK-0141', bolum: 'Depo', tur: 'Forklift / yaya', metin: 'Forklift yaya yolundan geçiyor, ayna kırık.', durum: 'Atandı', risk: 'Orta', sorumlu: 'Depo sorumlusu' },
  { no: 'RK-0140', bolum: 'Kaynak', tur: 'Elektrik', metin: 'Kaynak makinesinin kablosu yerde, yalıtımı soyulmuş.', durum: 'Kapandı', risk: 'Yüksek', sorumlu: 'Bakım ekibi' },
  { no: 'RK-0139', bolum: 'Pres hattı', tur: 'Kayma / düşme', metin: 'Pres 1 önünde su birikintisi.', durum: 'Kapandı', risk: 'Orta', sorumlu: 'Temizlik ekibi' },
  { no: 'RK-0138', bolum: 'Paketleme', tur: 'Makine', metin: 'Acil durdurma butonunun önüne palet konmuş.', durum: 'Kapandı', risk: 'Orta', sorumlu: 'Üretim şefi' },
]
const ILK_SAGLIK: Saglik[] = [{ no: 'SG-0030', bolum: 'Yemekhane', metin: 'Öğleden sonra mide bulantısı.', durum: 'Görüşüldü' }]

const HOSGELDIN =
  'Merhaba 👋 Ben Ramak, Örnek Metal A.Ş.’nin İSG bildirim hattıyım.\n\nTehlikeli bir durum ya da “az kalsın” olan bir olay gördüyseniz fotoğrafını atın, birlikte kayda geçirelim. Bilgileriniz yalnızca İSG ekibiyle paylaşılır.'

let sayac = 0
const simdi = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
const bekle = (ms: number) => new Promise((r) => setTimeout(r, ms))

function FotoKart({ s, kucuk = false }: { s: Senaryo; kucuk?: boolean }) {
  const v = SENARYO[s]
  const Ikon = v.ikon
  return (
    <div role="img" aria-label={`Temsili fotoğraf: ${v.foto || v.etiket}`} className={`relative overflow-hidden rounded-lg ${kucuk ? 'h-20 w-28' : 'h-36 w-full'}`} style={{ background: v.zemin }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(135deg,rgba(255,255,255,.08) 0 2px,transparent 2px 14px)' }} />
      {s === 'zemin' && <div className="absolute left-[18%] bottom-[16%] h-[34%] w-[58%] rounded-[50%] bg-[#0b0f14]/70 blur-[2px] ring-2 ring-[#f6c343]/30" />}
      {s === 'kayis' && <div className="absolute left-[10%] top-[44%] h-[18%] w-[80%] rounded-full bg-[#111]/70 ring-2 ring-[#f6c343]/40" />}
      <Ikon className="absolute right-2 top-2 text-[#ffffff]/80" size={kucuk ? 14 : 18} />
      {!kucuk && <span className="absolute left-2 bottom-2 rounded bg-[#000000]/55 px-1.5 py-0.5 text-[10px] text-[#ffffff]">{v.foto}</span>}
    </div>
  )
}

function Durumcip({ d }: { d: string }) {
  const r = d === 'Kapandı' || d === 'Görüşüldü' ? 'bg-[#dcfce7] text-[#166534]' : d === 'Yeni' ? 'bg-[#fee2e2] text-[#991b1b]' : 'bg-[#fef3c7] text-[#92400e]'
  return <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${r}`}>{d}</span>
}

export default function RamakDemo() {
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([])
  const [secenekler, setSecenekler] = useState<Secenek[] | null>(null)
  const [yaziyor, setYaziyor] = useState(false)
  const [senaryo, setSenaryo] = useState<Senaryo | null>(null)
  const [cevap, setCevap] = useState<{ bolum?: string; tur?: string }>({})
  const [kayitlar, setKayitlar] = useState<Kayit[]>(ILK_KAYITLAR)
  const [saglik, setSaglik] = useState<Saglik[]>(ILK_SAGLIK)
  const [secili, setSecili] = useState<string | null>(null)
  const [sekme, setSekme] = useState<'uzman' | 'hekim' | 'rapor'>('uzman')
  const [mobil, setMobil] = useState<'telefon' | 'panel'>('telefon')
  const [gorevler, setGorevler] = useState<string[]>([])
  const [bildirim, setBildirim] = useState<string | null>(null)
  const [form, setForm] = useState<{ risk?: string; sorumlu: string; duzeltme: string; foto: boolean }>({ sorumlu: 'Bakım ekibi', duzeltme: '', foto: false })
  const sohbet = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const adim = useRef('')
  const calisiyor = useRef(true)
  // Her "başla/sıfırla" yeni bir oturum numarası alır; eski oturumun bekleyen bot mesajları
  // (sıfırlama sırasında yazıyor olan) yeni sohbete karışmaz.
  const oturum = useRef(0)
  const iptal = (t: number) => !calisiyor.current || t !== oturum.current

  const ekle = (m: Omit<Mesaj, 'id' | 'saat'>) => setMesajlar((x) => [...x, { ...m, id: ++sayac, saat: simdi() }])
  // Yazıyor göstergesi + mesaj. Oturum bu arada değiştiyse false döner, hiçbir şey eklemez.
  const botYaz = async (metin: string, sonra?: Secenek[]) => {
    const t = oturum.current
    setYaziyor(true)
    await bekle(Math.min(1500, 500 + metin.length * 8))
    if (iptal(t)) return false
    setYaziyor(false)
    ekle({ kim: 'bot', metin })
    if (sonra) setSecenekler(sonra)
    return true
  }

  const basla = async () => {
    calisiyor.current = true
    oturum.current += 1
    setMesajlar([])
    setSecenekler(null)
    setYaziyor(false)
    setSenaryo(null)
    setCevap({})
    adim.current = 'senaryo'
    await botYaz(HOSGELDIN, (Object.keys(SENARYO) as Senaryo[]).map((k) => ({ etiket: SENARYO[k].etiket, deger: k })))
  }

  useEffect(() => {
    basla()
    return () => {
      calisiyor.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    sohbet.current?.scrollTo({ top: sohbet.current.scrollHeight, behavior: 'smooth' })
  }, [mesajlar, yaziyor, secenekler])

  useEffect(() => {
    if (!bildirim) return
    const t = setTimeout(() => setBildirim(null), 4500)
    return () => clearTimeout(t)
  }, [bildirim])

  const sec = async (s: Secenek) => {
    if (yaziyor) return // bot yazarken (çift dokunma) seçim alınmaz
    setSecenekler(null)
    const a = adim.current
    const t = oturum.current
    if (a === 'senaryo') {
      if (!(s.deger in SENARYO)) return
      const k = s.deger as Senaryo
      setSenaryo(k)
      ekle({ kim: 'ben', metin: SENARYO[k].metin, foto: k === 'saglik' ? undefined : k })
      if (k === 'saglik') {
        adim.current = 'saglik-devam'
        if (!(await botYaz('Geçmiş olsun 🙏 Bu bir sağlık şikâyeti. Bildiriminiz yalnızca işyeri hekimine iletilecek; amiriniz ve İSG uzmanı içeriğini görmez.'))) return
        await botYaz('Şikâyetiniz şu an devam ediyor mu?', [{ etiket: 'Evet, devam ediyor', deger: 'evet' }, { etiket: 'Hayır, geçti', deger: 'hayir' }])
      } else {
        adim.current = 'bolum'
        if (!(await botYaz('Teşekkürler 🙏 Kayda geçirmek için 3 kısa soru soracağım.'))) return
        await botYaz('1/3 · Hangi bölümdesiniz?', BOLUMLER.map((b) => ({ etiket: b, deger: b })))
      }
      return
    }
    ekle({ kim: 'ben', metin: s.etiket })
    if (a === 'bolum') {
      setCevap((c) => ({ ...c, bolum: s.deger }))
      adim.current = 'tur'
      await botYaz('2/3 · Ne tür bir tehlike?', TURLER.map((t) => ({ etiket: t, deger: t })))
    } else if (a === 'tur') {
      setCevap((c) => ({ ...c, tur: s.deger }))
      adim.current = 'yara'
      await botYaz('3/3 · Kimse yaralandı mı?', [{ etiket: 'Hayır, kimse yaralanmadı', deger: 'hayir' }, { etiket: 'Evet, yaralanan var', deger: 'evet' }])
    } else if (a === 'yara') {
      const kaza = s.deger === 'evet'
      const k = senaryo as Senaryo
      const no = `RK-${String(142 + kayitlar.length - ILK_KAYITLAR.length).padStart(4, '0')}`
      const yeni: Kayit = { no, bolum: cevap.bolum || SENARYO[k].bolum!, tur: cevap.tur || SENARYO[k].tur!, metin: SENARYO[k].metin, durum: 'Yeni', foto: k, kaza, yeni: true }
      adim.current = 'bitti'
      if (kaza) {
        if (!(await botYaz('⚠️ Bu bir iş kazası olabilir. Yaralı varsa önce ilk yardım; gerekirse 112’yi arayın. İSG uzmanına ve amirinize acil bildirim gönderildi.'))) return
      }
      if (!(await botYaz(`Kaydınız alındı ✅\nNo: ${no}\nÇözüldüğünde size buradan haber vereceğim. Teşekkürler, dikkatiniz bir kazayı önleyebilir.`))) return
      setKayitlar((x) => [yeni, ...x.map((r) => ({ ...r, yeni: false }))])
      setSecili(no)
      setSekme('uzman')
      setForm({ risk: undefined, sorumlu: 'Bakım ekibi', duzeltme: SENARYO[k].duzeltme || '', foto: false })
      setBildirim(`${no} uzman paneline düştü`)
      setSecenekler([{ etiket: '↺ Yeni bildirim deneyin', deger: 'yeniden' }])
    } else if (a === 'saglik-devam') {
      const devam = s.deger === 'evet'
      const no = `SG-${String(31 + saglik.length - ILK_SAGLIK.length).padStart(4, '0')}`
      adim.current = 'bitti'
      if (devam && !(await botYaz('Lütfen çalışmayı bırakın, temiz havaya çıkın ve amirinize haber verin. Durum ağırsa 112’yi arayın.'))) return
      if (!(await botYaz(`Bildiriminiz işyeri hekimine iletildi 🩺\nNo: ${no}\nHekim sizinle iletişime geçecek.`))) return
      setSaglik((x) => [{ no, bolum: 'Boyahane', metin: SENARYO.saglik.metin, durum: 'Yeni', devam, yeni: true }, ...x.map((r) => ({ ...r, yeni: false }))])
      setSecili(no)
      setSekme('hekim')
      setBildirim(`${no} yalnızca hekim paneline düştü`)
      setSecenekler([{ etiket: '↺ Yeni bildirim deneyin', deger: 'yeniden' }])
    } else if (a === 'bitti' && s.deger === 'yeniden') {
      setMesajlar((x) => x.slice(0, -1))
      basla()
    }
  }

  const kapat = async (no: string) => {
    const k = kayitlar.find((r) => r.no === no)
    if (!k || k.durum === 'Kapandı') return // aynı kayıt iki kez kapatılmaz
    setKayitlar((x) => x.map((r) => (r.no === no ? { ...r, durum: 'Kapandı', risk: form.risk || SENARYO[k.foto as Senaryo]?.risk, sorumlu: form.sorumlu, duzeltme: form.duzeltme } : r)))
    setGorevler((g) => [`Risk değerlendirmesini gözden geçirin: ${k.bolum} · ${k.tur.toLowerCase()} (${no})`, ...g])
    setBildirim('Çalışana “çözüldü” mesajı gitti')
    await bekle(700)
    ekle({ kim: 'bot', metin: `✅ ${no} numaralı bildiriminiz çözüldü.\n${form.duzeltme || 'Gerekli düzeltme yapıldı.'}\nDikkatiniz için teşekkürler!` })
  }

  const hekimPlanla = async (no: string) => {
    if (saglik.find((r) => r.no === no)?.durum !== 'Yeni') return
    setSaglik((x) => x.map((r) => (r.no === no ? { ...r, durum: 'Görüşme planlandı' } : r)))
    setBildirim('Çalışana randevu mesajı gitti')
    await bekle(700)
    ekle({ kim: 'bot', metin: `🩺 ${no}: İşyeri hekimi sizi bugün 14:00’te revirde bekliyor. Bu mesajı yalnızca siz görüyorsunuz.` })
  }

  const raporIndir = () => {
    const w = window.open('', '_blank')
    if (!w) {
      setBildirim('Tarayıcı yeni pencereyi engelledi. Açılır pencerelere izin verip tekrar deneyin.')
      return
    }
    const satirlar = kayitlar.map((r) => `<tr><td>${r.no}</td><td>${r.bolum}</td><td>${r.tur}</td><td>${r.risk || '-'}</td><td>${r.durum}</td></tr>`).join('')
    w.document.write(`<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Ramak · Örnek aylık rapor</title><style>body{font-family:system-ui,sans-serif;color:#0F1B2D;padding:32px;max-width:760px;margin:auto}h1{font-size:22px;margin:0}p{color:#475569}table{width:100%;border-collapse:collapse;margin-top:16px;font-size:13px}td,th{border:1px solid #e2e8f0;padding:6px 8px;text-align:left}th{background:#eff6ff}.k{display:flex;gap:12px;margin-top:16px}.k div{flex:1;border:1px solid #e2e8f0;border-radius:10px;padding:10px}.k b{font-size:22px;display:block}.n{margin-top:24px;font-size:11px;color:#64748b}</style></head><body><h1>Ramak · Aylık ramak kala raporu</h1><p>Örnek Metal A.Ş. · Kasım 2026 · ÖRNEK VERİ</p><div class="k"><div><b>46</b>bildirim</div><div><b>41</b>kapandı</div><div><b>2,1 gün</b>ort. kapanma</div><div><b>3</b>tekrar eden risk</div></div><h3>Bu demodaki kayıtlar</h3><table><tr><th>No</th><th>Bölüm</th><th>Tür</th><th>Risk</th><th>Durum</th></tr>${satirlar}</table><h3>Risk değerlendirmesine aktarılacak konular</h3><ul>${gorevler.map((g) => `<li>${g}</li>`).join('') || '<li>Pres hattı · kayma riski (3 kayıt)</li><li>Depo · forklift–yaya yolu (2 kayıt)</li>'}</ul><p class="n">Bu rapor İSG uzmanının ve işyeri hekiminin incelemesinin, onaylı defterin ve risk değerlendirmesinin yerine geçmez; bu çalışmalara girdi sağlar. Sağlık bildirimlerinin içeriği bu rapora alınmaz.</p></body></html>`)
    w.document.close()
    setTimeout(() => w.print(), 300)
  }

  const kayit = kayitlar.find((r) => r.no === secili)
  const sKayit = saglik.find((r) => r.no === secili)
  const acik = kayitlar.filter((r) => r.durum !== 'Kapandı').length

  return (
    <div className="relative">
      {/* Mobil sekmeler */}
      <div className="lg:hidden flex gap-2 mb-4 justify-center">
        {(['telefon', 'panel'] as const).map((m) => (
          <button key={m} type="button" aria-pressed={mobil === m} onClick={() => setMobil(m)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${mobil === m ? 'bg-[#2563EB] text-[#ffffff]' : 'bg-[#ffffff] text-[#0F1B2D] ring-1 ring-[#cbd5e1]'}`}>
            {m === 'telefon' ? '📱 Çalışanın telefonu' : '🖥️ İSG paneli'}
          </button>
        ))}
      </div>

      {bildirim && (
        <button
          type="button"
          onClick={() => {
            setMobil('panel')
            // Mobilde panel telefonun yerine gelir; kullanıcı sohbetin dibindeyse panel başı ekran dışında kalmasın.
            if (window.matchMedia('(max-width: 1023px)').matches) setTimeout(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
          }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#0F1B2D] text-[#ffffff] px-4 py-2.5 text-sm font-semibold shadow-xl animate-[rk-belir_.3s_ease-out]">
          🔔 {bildirim}
        </button>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 lg:gap-8 items-start">
        {/* TELEFON */}
        <div className={`${mobil === 'telefon' ? 'block' : 'hidden'} lg:block`}>
          <div className="mx-auto w-full max-w-[360px] rounded-[2.6rem] bg-[#0b0f19] p-2.5 shadow-[0_30px_80px_-25px_rgba(15,27,45,.55)]">
            <div className="relative flex h-[640px] flex-col overflow-hidden rounded-[2.1rem] bg-[#efeae2]">
              <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-[#000000]" />
              <div className="flex items-center gap-2.5 bg-[#ffffff] px-4 pb-2.5 pt-9 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-[#ffffff]"><ShieldCheck size={18} /></span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold leading-tight text-[#111b21]">Ramak · Örnek Metal</p>
                  <p className="text-[11px] text-[#667781]">{yaziyor ? 'yazıyor…' : 'İSG bildirim hattı · işletme hesabı'}</p>
                </div>
              </div>
              <div ref={sohbet} aria-live="polite" className="flex-1 space-y-2 overflow-y-auto px-3 py-3" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.035) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
                <p className="mx-auto w-fit rounded-md bg-[#fff8c5] px-2.5 py-1 text-center text-[10.5px] text-[#54656f]">🔒 Demo · gerçek veri girilmez, hiçbir şey kaydedilmez</p>
                {mesajlar.map((m) => (
                  <div key={m.id} className={`flex ${m.kim === 'ben' ? 'justify-end' : 'justify-start'} animate-[rk-belir_.25s_ease-out]`}>
                    <div className={`max-w-[82%] rounded-xl px-2.5 py-1.5 text-[13px] leading-snug shadow-sm ${m.kim === 'ben' ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-[#ffffff]'} text-[#111b21]`}>
                      {m.foto && <div className="mb-1.5 w-56 max-w-full"><FotoKart s={m.foto} /></div>}
                      <p className="whitespace-pre-line">{m.metin}</p>
                      <p className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#667781]">{m.saat}{m.kim === 'ben' && <CheckCheck size={13} className="text-[#53bdeb]" />}</p>
                    </div>
                  </div>
                ))}
                {yaziyor && (
                  <div className="flex justify-start">
                    <div className="flex gap-1 rounded-xl rounded-tl-sm bg-[#ffffff] px-3 py-3 shadow-sm">
                      {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#8696a0]" style={{ animation: `rk-nokta 1s ${i * 0.15}s infinite` }} />)}
                    </div>
                  </div>
                )}
                {secenekler && !yaziyor && (
                  <div className="ml-0 mr-6 space-y-1.5 animate-[rk-belir_.25s_ease-out]">
                    {secenekler.map((s) => (
                      <button key={s.deger} type="button" onClick={() => sec(s)} className="block w-full rounded-xl bg-[#ffffff] px-3 py-2 text-center text-[13px] font-semibold text-[#00a884] shadow-sm ring-1 ring-[#e9edef] hover:bg-[#f0fdf4] transition-colors">
                        {s.etiket}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2.5">
                <div className="flex flex-1 items-center gap-2 rounded-full bg-[#ffffff] px-3 py-2 text-[13px] text-[#8696a0]"><Paperclip size={15} /> Mesaj <Camera size={15} className="ml-auto" /></div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00a884] text-[#ffffff]"><Mic size={16} /></span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] text-[#64748b]">Seçeneklere dokunarak bir bildirim gönderin.</p>
        </div>

        {/* PANEL */}
        <div ref={panel} className={`${mobil === 'panel' ? 'block' : 'hidden'} lg:block scroll-mt-24`}>
          <div className="overflow-hidden rounded-2xl bg-[#ffffff] shadow-[0_20px_60px_-30px_rgba(15,27,45,.45)] ring-1 ring-[#e2e8f0]">
            <div className="flex flex-wrap items-center gap-3 border-b border-[#e2e8f0] bg-[#13284F] px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-[#ffffff]"><ShieldCheck size={16} /></span>
              <div className="mr-auto">
                <p className="text-[14px] font-semibold text-[#ffffff]">Ramak Paneli</p>
                <p className="text-[11px] text-[#bfd2f5]">Örnek Metal A.Ş. · Gebze</p>
              </div>
              <div className="flex gap-1 rounded-lg bg-[#0F2143] p-1">
                {([['uzman', 'İSG uzmanı', ClipboardList], ['hekim', 'İşyeri hekimi', Stethoscope], ['rapor', 'Aylık rapor', BarChart3]] as const).map(([k, t, I]) => (
                  <button key={k} type="button" aria-pressed={sekme === k} onClick={() => setSekme(k)} className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12px] font-semibold transition-colors ${sekme === k ? 'bg-[#ffffff] text-[#13284F]' : 'bg-[#0F2143] text-[#bfd2f5] hover:text-[#ffffff]'}`}>
                    <I size={13} /> {t}
                  </button>
                ))}
              </div>
            </div>

            {sekme === 'uzman' && (
              <div className="p-4 md:p-5">
                <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4">
                  {[['Açık kayıt', String(acik)], ['Bu ay', String(kayitlar.length + 38)], ['Ort. kapanma', '2,1 gün']].map(([t, v]) => (
                    <div key={t} className="rounded-xl bg-[#f1f5f9] px-3 py-2.5">
                      <p className="text-[11px] text-[#64748b]">{t}</p>
                      <p className="text-lg font-bold text-[#0F1B2D]">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.15fr] gap-4">
                  <div className="space-y-1.5">
                    {kayitlar.map((r) => (
                      <button key={r.no} type="button" onClick={() => { setSecili(r.no); setForm({ risk: r.risk, sorumlu: r.sorumlu || 'Bakım ekibi', duzeltme: r.duzeltme || (r.foto ? SENARYO[r.foto].duzeltme || '' : ''), foto: false }) }}
                        className={`w-full rounded-xl px-3 py-2.5 text-left ring-1 transition-colors ${secili === r.no ? 'bg-[#eff6ff] ring-[#2563EB]' : 'bg-[#ffffff] ring-[#e2e8f0] hover:bg-[#f8fafc]'} ${r.yeni ? 'animate-[rk-parla_1.2s_ease-out_2]' : ''}`}>
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-bold text-[#0F1B2D]">{r.no}</span>
                          {r.kaza && <AlertTriangle size={13} className="text-[#dc2626]" />}
                          <span className="ml-auto"><Durumcip d={r.durum} /></span>
                        </div>
                        <p className="mt-0.5 truncate text-[12px] text-[#475569]">{r.bolum} · {r.tur}</p>
                      </button>
                    ))}
                    {saglik.filter((s) => s.durum === 'Yeni').map((s) => (
                      <div key={s.no} className="flex items-center gap-2 rounded-xl bg-[#f8fafc] px-3 py-2.5 text-[12px] text-[#64748b] border border-dashed border-[#cbd5e1]">
                        <Lock size={13} /> {s.no} · Sağlık bildirimi · içerik yalnızca hekimde
                      </div>
                    ))}
                  </div>

                  <div>
                    {!kayit ? (
                      <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-xl bg-[#f8fafc] p-6 text-center ring-1 ring-[#e2e8f0]">
                        <ClipboardList className="text-[#94a3b8]" />
                        <p className="mt-2 text-[13px] text-[#64748b]"><span className="lg:hidden">“Çalışanın telefonu” sekmesinden</span><span className="hidden lg:inline">Soldaki telefondan</span> bir bildirim gönderin; kayıt burada açılır.</p>
                      </div>
                    ) : (
                      <div className="rounded-xl ring-1 ring-[#e2e8f0] p-3.5 animate-[rk-belir_.3s_ease-out]">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-[#0F1B2D]">{kayit.no}</p>
                          <Durumcip d={kayit.durum} />
                          <span className="ml-auto text-[11px] text-[#64748b]">{kayit.bolum}</span>
                        </div>
                        {kayit.kaza && (
                          <div className="mt-2 rounded-lg bg-[#fef2f2] p-2.5 text-[12px] leading-snug text-[#991b1b] ring-1 ring-[#fecaca]">
                            <b>İş kazası olabilir.</b> Yaralanma varsa SGK’ya 3 iş günü içinde bildirim gerekir (5510 sayılı Kanun md. 13). Ramak bildirimi kendisi göndermez; işveren yapar.
                          </div>
                        )}
                        {kayit.foto && <div className="mt-2.5"><FotoKart s={kayit.foto} /></div>}
                        <p className="mt-2 text-[13px] text-[#334155]">“{kayit.metin}”</p>
                        <p className="mt-1 text-[11.5px] text-[#64748b]">Tür: {kayit.tur}</p>

                        {kayit.durum === 'Kapandı' ? (
                          <div className="mt-3 rounded-lg bg-[#f0fdf4] p-2.5 text-[12.5px] text-[#166534] ring-1 ring-[#bbf7d0]">
                            <p className="font-semibold flex items-center gap-1.5"><CheckCheck size={14} /> Kapandı · Risk: {kayit.risk || '-'} · {kayit.sorumlu}</p>
                            {kayit.duzeltme && <p className="mt-1 text-[#14532d]">{kayit.duzeltme}</p>}
                          </div>
                        ) : (
                          <div className="mt-3 space-y-2.5">
                            <div>
                              <p className="text-[11.5px] font-semibold text-[#334155] mb-1">Risk seviyesi <span className="font-normal text-[#64748b]">(uzman karar verir)</span></p>
                              <div className="flex gap-1.5">
                                {RISKLER.map((r) => {
                                  const oneri = kayit.foto && SENARYO[kayit.foto].risk === r
                                  return (
                                    <button key={r} type="button" onClick={() => setForm((f) => ({ ...f, risk: r }))} className={`flex-1 rounded-lg px-2 py-1.5 text-[12px] font-semibold ring-1 transition-colors ${form.risk === r ? 'bg-[#13284F] text-[#ffffff] ring-[#13284F]' : 'bg-[#ffffff] text-[#334155] ring-[#cbd5e1]'}`}>
                                      {r}{oneri && form.risk !== r ? ' · öneri' : ''}
                                    </button>
                                  )
                                })}
                              </div>
                            </div>
                            <label className="block">
                              <span className="text-[11.5px] font-semibold text-[#334155]">Sorumlu</span>
                              <select value={form.sorumlu} onChange={(e) => setForm((f) => ({ ...f, sorumlu: e.target.value }))} className="mt-1 w-full rounded-lg bg-[#ffffff] px-2.5 py-1.5 text-[13px] text-[#0F1B2D] ring-1 ring-[#cbd5e1]">
                                {SORUMLULAR.map((s) => <option key={s}>{s}</option>)}
                              </select>
                            </label>
                            <label className="block">
                              <span className="text-[11.5px] font-semibold text-[#334155]">Düzeltici faaliyet</span>
                              <textarea value={form.duzeltme} onChange={(e) => setForm((f) => ({ ...f, duzeltme: e.target.value }))} rows={2} className="mt-1 w-full rounded-lg bg-[#ffffff] px-2.5 py-1.5 text-[12.5px] text-[#0F1B2D] ring-1 ring-[#cbd5e1]" />
                            </label>
                            <button type="button" onClick={() => setForm((f) => ({ ...f, foto: !f.foto }))} className={`flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold ring-1 ${form.foto ? 'bg-[#f0fdf4] text-[#166534] ring-[#bbf7d0]' : 'bg-[#ffffff] text-[#334155] ring-[#cbd5e1]'}`}>
                              <Wrench size={13} /> {form.foto ? 'Düzeltme fotoğrafı eklendi ✓' : 'Düzeltme fotoğrafı ekle'}
                            </button>
                            <button type="button" disabled={!form.risk} onClick={() => kapat(kayit.no)} className="w-full rounded-lg bg-[#16a34a] px-3 py-2.5 text-[13px] font-bold text-[#ffffff] hover:bg-[#15803d] transition-colors disabled:cursor-not-allowed disabled:opacity-50">
                              {form.risk ? 'Kapat ve çalışana bildir' : 'Önce risk seviyesini seçin'}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                    {gorevler.length > 0 && (
                      <div className="mt-3 rounded-xl bg-[#eff6ff] p-3 ring-1 ring-[#bfdbfe] animate-[rk-belir_.3s_ease-out]">
                        <p className="text-[12px] font-bold text-[#1e3a8a]">Uzmanın görevleri</p>
                        {gorevler.map((g) => <p key={g} className="mt-1 text-[12px] text-[#1e40af]">☐ {g}</p>)}
                        <p className="mt-1.5 text-[10.5px] text-[#475569]">Ramak kaladan sonra risk değerlendirmesi gözden geçirilir (Risk Değerlendirmesi Yönetmeliği md. 12).</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {sekme === 'hekim' && (
              <div className="p-4 md:p-5">
                <p className="mb-3 flex items-center gap-1.5 rounded-lg bg-[#f5f3ff] px-3 py-2 text-[12px] text-[#5b21b6]"><Lock size={13} /> Bu sekmeyi yalnızca işyeri hekimi görür. Sağlık bilgisi amir ve işverenle paylaşılmaz.</p>
                <div className="space-y-2">
                  {saglik.map((s) => (
                    <div key={s.no} className={`rounded-xl p-3 ring-1 ${s.yeni ? 'bg-[#faf5ff] ring-[#c4b5fd]' : 'bg-[#ffffff] ring-[#e2e8f0]'}`}>
                      <div className="flex items-center gap-2">
                        <HeartPulse size={15} className="text-[#7c3aed]" />
                        <span className="text-[12.5px] font-bold text-[#0F1B2D]">{s.no}</span>
                        <span className="text-[12px] text-[#64748b]">{s.bolum}</span>
                        <span className="ml-auto"><Durumcip d={s.durum} /></span>
                      </div>
                      <p className="mt-1.5 text-[13px] text-[#334155]">“{s.metin}”</p>
                      {s.devam && <p className="mt-1 text-[12px] font-semibold text-[#b91c1c]">Çalışan şikâyetin sürdüğünü bildirdi.</p>}
                      {s.durum === 'Yeni' && (
                        <button type="button" onClick={() => hekimPlanla(s.no)} className="mt-2.5 w-full rounded-lg bg-[#7c3aed] px-3 py-2 text-[12.5px] font-bold text-[#ffffff] hover:bg-[#6d28d9] transition-colors">
                          Revirde görüşme planla ve çalışana yaz
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {!sKayit && saglik.length === ILK_SAGLIK.length && (
                  <p className="mt-3 text-center text-[12px] text-[#64748b]">Telefondan “Sağlık şikâyeti” örneğini deneyin.</p>
                )}
              </div>
            )}

            {sekme === 'rapor' && (
              <div className="p-4 md:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <p className="font-bold text-[#0F1B2D]">Kasım 2026 · örnek veri</p>
                  <button type="button" onClick={raporIndir} className="ml-auto flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-[12px] font-semibold text-[#ffffff] hover:bg-[#1d4ed8]"><FileDown size={14} /> PDF olarak al</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {[['46', 'bildirim'], ['41', 'kapandı'], ['2,1 gün', 'ort. kapanma'], ['3', 'tekrar eden risk']].map(([v, t]) => (
                    <div key={t} className="rounded-xl bg-[#f1f5f9] px-3 py-2.5"><p className="text-lg font-bold text-[#0F1B2D]">{v}</p><p className="text-[11px] text-[#64748b]">{t}</p></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[12px] font-semibold text-[#334155] mb-2">Türe göre</p>
                    {[['Kayma / düşme', 16], ['Makine', 12], ['Forklift / yaya', 9], ['Elektrik', 6], ['Kimyasal', 3]].map(([t, n]) => (
                      <div key={t as string} className="mb-1.5">
                        <div className="flex justify-between text-[11.5px] text-[#475569]"><span>{t}</span><span>{n}</span></div>
                        <div className="h-2 rounded-full bg-[#e2e8f0]"><div className="h-2 rounded-full bg-[#2563EB]" style={{ width: `${((n as number) / 16) * 100}%` }} /></div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-[#334155] mb-2">Tekrar eden riskler</p>
                    {['Pres hattı · zemin kayganlığı (5 kayıt)', 'Depo · forklift–yaya yolu (4 kayıt)', 'Paketleme · makine koruyucuları (3 kayıt)'].map((t) => (
                      <p key={t} className="mb-1.5 rounded-lg bg-[#fff7ed] px-2.5 py-1.5 text-[12px] text-[#9a3412] ring-1 ring-[#fed7aa]">↻ {t}</p>
                    ))}
                    <p className="mt-2 text-[11px] text-[#64748b]">Sağlık bildirimleri yalnızca sayı olarak raporlanır, içerik rapora girmez.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-[12px] text-[#64748b]">Ramak; uzmanın ve hekimin incelemesinin, onaylı defterin ve risk değerlendirmesinin yerine geçmez, onlara düzenli kayıt sağlar.</p>
          <div className="mt-2 text-center">
            <button type="button" onClick={() => { setKayitlar(ILK_KAYITLAR); setSaglik(ILK_SAGLIK); setGorevler([]); setSecili(null); setSekme('uzman'); setBildirim(null); setForm({ sorumlu: 'Bakım ekibi', duzeltme: '', foto: false }); basla() }} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2563EB]">
              <RotateCcw size={13} /> Demoyu sıfırla
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes rk-belir{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@keyframes rk-nokta{0%,80%,100%{opacity:.3}40%{opacity:1}}@keyframes rk-parla{0%{box-shadow:0 0 0 0 rgba(37,99,235,.5)}100%{box-shadow:0 0 0 10px rgba(37,99,235,0)}}`}</style>
    </div>
  )
}
