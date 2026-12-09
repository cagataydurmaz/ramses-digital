'use client'
import { useMemo, useRef, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { trackEvent } from '@/lib/tracking'

// Şirket içi yapay zekâ kullanım kuralları taslağı üretir. Tarayıcıda çalışır, hiçbir şey kaydedilmez.
// Hukuki görüş değildir; metin sayfada ve çıktıda bunu söyler.
const ARACLAR = ['ChatGPT', 'Claude', 'Gemini', 'Microsoft Copilot']
const YASAK = [
  'Müşterilere ait kişisel veriler (ad, telefon, T.C. kimlik no, adres)',
  'Çalışanlara ait kişisel veriler ve özlük bilgileri',
  'Sağlık bilgileri',
  'Finansal bilgiler (banka, kart, maaş, fiyat listeleri)',
  'Sözleşmeler ve ticari sırlar',
  'Şifreler, erişim kodları ve sistem bilgileri',
]
const ROLLER = ['Genel Müdür', 'İşletme Sahibi', 'Bilgi İşlem Sorumlusu', 'İnsan Kaynakları Sorumlusu', 'Ofis Müdürü']
const SURELER = ['3 ayda bir', '6 ayda bir', 'yılda bir']

export default function YzKurallarAraci() {
  const [sirket, setSirket] = useState('')
  const [araclar, setAraclar] = useState<string[]>(['ChatGPT'])
  const [yasak, setYasak] = useState<string[]>(YASAK)
  const [rol, setRol] = useState(ROLLER[0])
  const [sure, setSure] = useState(SURELER[1])
  const [musteriKontrol, setMusteriKontrol] = useState(true)
  const [sirketHesabi, setSirketHesabi] = useState(true)
  const [kopyalandi, setKopyalandi] = useState(false)
  const izlendi = useRef(false)
  const izle = () => { if (!izlendi.current) { izlendi.current = true; trackEvent('arac_kullanildi', { arac: 'yapay-zeka-kullanim-kurallari' }) } }
  const degistir = (liste: string[], deger: string) => (liste.includes(deger) ? liste.filter((x) => x !== deger) : [...liste, deger])

  const metin = useMemo(() => {
    const ad = sirket.trim() || '[Şirket Adı]'
    const tarih = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    const m: string[] = []
    let n = 0
    const bolum = (baslik: string, ...satirlar: string[]) => { n += 1; m.push(`${n}. ${baslik}`, ...satirlar, '') }
    m.push(`${ad} — Yapay Zekâ Araçları Kullanım Kuralları`, `Yürürlük tarihi: ${tarih}`, '')
    bolum('Amaç', 'Bu kurallar, çalışanlarımızın yapay zekâ araçlarını işte güvenli, dikkatli ve verimli kullanması için hazırlanmıştır.')
    bolum('Kullanılabilecek araçlar',
      araclar.length ? `İş için yalnızca şu araçlar kullanılır: ${araclar.join(', ')}.` : 'İş için kullanılacak araçlar sorumlu kişi tarafından belirlenir.',
      `Bu liste dışındaki bir araç, ${rol} onayı olmadan iş için kullanılmaz.`)
    if (sirketHesabi) bolum('Hesaplar', 'İş için kullanılan hesaplar şirket e-posta adresiyle açılır. Kişisel hesaplara iş bilgisi girilmez.')
    bolum('Araçlara girilmeyecek bilgiler',
      ...(yasak.length ? yasak.map((y) => `- ${y}`) : ['- (Bu bölüm şirketinize göre doldurulmalıdır.)']),
      `Bir bilginin girilip girilemeyeceğinden emin olunmadığında bilgi girilmez, sorumlu kişiye (${rol}) sorulur.`)
    bolum('Kişisel veriler',
      'Müşterilere ve çalışanlara ait kişisel veriler 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındadır.',
      'Bir metin üzerinde çalışmak gerekiyorsa kişisel veriler önce çıkarılır veya anonim hale getirilir (ör. ad yerine “Müşteri A”).')
    bolum('Çıktıların kontrolü',
      'Yapay zekânın ürettiği metin, hesap ve bilgiler kullanılmadan önce bir çalışan tarafından kontrol edilir; doğruluğundan çalışan sorumludur.',
      ...(musteriKontrol ? ['Müşteriye, resmî kuruma veya kamuya gidecek içerik ikinci bir kişinin onayı olmadan gönderilmez.'] : []))
    bolum('Bildirim', `Yasak bir bilgi yanlışlıkla bir araca girildiğinde durum hemen sorumlu kişiye (${rol}) bildirilir.`)
    bolum('Sorumlu ve güncelleme', `Bu kuralların sorumlusu: ${rol}. Kurallar ${sure} gözden geçirilir ve gerekirse güncellenir.`)
    m.push('Not: Bu metin genel bir taslaktır, hukuki görüş değildir. Yürürlüğe koymadan önce hukuk danışmanınıza kontrol ettirmeniz önerilir.')
    return m.join('\n')
  }, [sirket, araclar, yasak, rol, sure, musteriKontrol, sirketHesabi])

  const kopyala = async () => {
    izle()
    try { await navigator.clipboard.writeText(metin); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 2000) } catch {}
  }

  const girdi = 'w-full bg-[#080D18] border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500'
  const kutu = (secili: boolean) => `flex items-start gap-2.5 rounded-lg border px-3 py-2 text-sm cursor-pointer transition-colors ${secili ? 'border-blue-500/60 bg-blue-500/10 text-white' : 'border-white/10 text-zinc-400 hover:border-blue-500/40'}`

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="k-sirket" className="block text-white text-sm font-medium mb-2">Şirket adı</label>
          <input id="k-sirket" placeholder="ör. Örnek Ltd. Şti." value={sirket} onChange={(e) => { setSirket(e.target.value); izle() }} className={girdi} />
        </div>
        <div>
          <label htmlFor="k-rol" className="block text-white text-sm font-medium mb-2">Kuralların sorumlusu</label>
          <select id="k-rol" value={rol} onChange={(e) => { setRol(e.target.value); izle() }} className={girdi}>
            {ROLLER.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="text-white text-sm font-medium mb-2">İzin verilen araçlar</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ARACLAR.map((a) => (
            <label key={a} className={kutu(araclar.includes(a))}>
              <input type="checkbox" className="mt-0.5 accent-blue-600" checked={araclar.includes(a)} onChange={() => { setAraclar(degistir(araclar, a)); izle() }} /> {a}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-white text-sm font-medium mb-2">Araçlara girilmeyecek bilgiler</legend>
        <div className="grid sm:grid-cols-2 gap-2">
          {YASAK.map((y) => (
            <label key={y} className={kutu(yasak.includes(y))}>
              <input type="checkbox" className="mt-0.5 accent-blue-600" checked={yasak.includes(y)} onChange={() => { setYasak(degistir(yasak, y)); izle() }} /> {y}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-3 gap-2">
        <label className={kutu(sirketHesabi)}><input type="checkbox" className="mt-0.5 accent-blue-600" checked={sirketHesabi} onChange={() => setSirketHesabi(!sirketHesabi)} /> Yalnız şirket hesapları</label>
        <label className={kutu(musteriKontrol)}><input type="checkbox" className="mt-0.5 accent-blue-600" checked={musteriKontrol} onChange={() => setMusteriKontrol(!musteriKontrol)} /> Dışarı giden içerikte ikinci onay</label>
        <label className="flex items-center gap-2 text-sm text-zinc-400">
          <span className="shrink-0">Gözden geçirme:</span>
          <select aria-label="Gözden geçirme sıklığı" value={sure} onChange={(e) => setSure(e.target.value)} className={`${girdi} py-2`}>
            {SURELER.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-white text-sm font-medium">Taslak metin</p>
          <button type="button" onClick={kopyala} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 transition-colors">
            {kopyalandi ? <><Check size={14} /> Kopyalandı</> : <><Copy size={14} /> Metni kopyala</>}
          </button>
        </div>
        <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-zinc-300 bg-[#080D18] border border-white/10 rounded-xl p-4 max-h-[460px] overflow-y-auto">{metin}</pre>
        <p className="text-zinc-500 text-xs mt-2">Metni kopyalayıp Word’e yapıştırabilir, şirket antetinizle yazdırabilirsiniz. Bu bir taslaktır, hukuki görüş değildir.</p>
      </div>
    </div>
  )
}
