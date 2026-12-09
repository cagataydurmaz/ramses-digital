'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { trackEvent } from '@/lib/tracking'
import { waLink, waMesaj } from '@/lib/whatsapp'

// Yapay zekâ hazırlık testi: 5 alan × 2 soru, her seçenek 0–3 puan (toplam 30). Tamamen tarayıcıda çalışır, hiçbir şey kaydedilmez.
type Alan = 'veri' | 'surec' | 'iletisim' | 'ekip' | 'yonetim'

const ALANLAR: { id: Alan; ad: string; aciklama: string }[] = [
  { id: 'veri', ad: 'Veri', aciklama: 'Bilgileriniz tek yerde ve bulunabilir mi?' },
  { id: 'surec', ad: 'Süreç', aciklama: 'Tekrarlayan işler ve onaylar belli mi?' },
  { id: 'iletisim', ad: 'Müşteri iletişimi', aciklama: 'Gelen sorular kaçmadan cevaplanıyor mu?' },
  { id: 'ekip', ad: 'Ekip', aciklama: 'Ekip yeni araçlara ne kadar açık?' },
  { id: 'yonetim', ad: 'Yönetim', aciklama: 'Kural, sorumlu ve hedef var mı?' },
]

const SORULAR: { alan: Alan; soru: string; secenekler: [string, string, string, string] }[] = [
  { alan: 'veri', soru: 'Müşteri ve satış bilgileriniz nerede duruyor?', secenekler: [
    'Kâğıtta, defterde ya da kişilerin aklında',
    'Telefonlarda ve dağınık Excel dosyalarında',
    'Herkesin eriştiği tek bir ortak tabloda',
    'Bir yazılımda (CRM, ERP, ön muhasebe programı)',
  ] },
  { alan: 'veri', soru: 'Eski bir teklifi, sözleşmeyi ya da faturayı bulmak ne kadar sürüyor?', secenekler: [
    'Çoğu zaman bulamıyoruz',
    'Yarım saatten fazla, birine sormak gerekiyor',
    'Birkaç dakika, klasörler düzenli',
    'Bir dakikadan az, arayınca çıkıyor',
  ] },
  { alan: 'surec', soru: 'İzin, satın alma, iade gibi onaylar nasıl veriliyor?', secenekler: [
    'Sözlü, kayıt kalmıyor',
    'WhatsApp veya e-postayla, mesajların arasında kayboluyor',
    'Bir Excel ya da ortak tabloda takip ediliyor',
    'Bir sistemde, kimin ne zaman onayladığı görünüyor',
  ] },
  { alan: 'surec', soru: 'Her hafta elle tekrarlanan işleri (rapor hazırlama, veri kopyalama, hatırlatma mesajı) biliyor musunuz?', secenekler: [
    'Hiç düşünmedik',
    'Var ama listesi yok',
    'Listesi var, kabaca kaç saat sürdüğünü biliyoruz',
    'Bir kısmı zaten otomatik çalışıyor',
  ] },
  { alan: 'iletisim', soru: 'Mesai dışında gelen mesaj ve aramalara ne oluyor?', secenekler: [
    'Ertesi gün fark edersek dönüyoruz',
    'Biri kendi telefonundan yetişebildiğine cevap veriyor',
    'Otomatik bir karşılama mesajı gidiyor',
    'Sık sorulara otomatik cevap gidiyor, talep kayda geçiyor',
  ] },
  { alan: 'iletisim', soru: 'Müşterilerin en sık sorduğu soruların hazır cevabı var mı?', secenekler: [
    'Yok, herkes kendi bildiği gibi cevaplıyor',
    'Aklımızda var ama yazılı değil',
    'Yazılı bir liste var',
    'Hazır cevaplar sitede, WhatsApp’ta ya da destek sisteminde kullanılıyor',
  ] },
  { alan: 'ekip', soru: 'Çalışanlarınız ChatGPT gibi yapay zekâ araçlarını kullanıyor mu?', secenekler: [
    'Kullanılmıyor ya da bilmiyoruz',
    'Bazıları kendi başına, kuralsız kullanıyor',
    'Kullanılıyor, neyin girilmeyeceği konuşuldu',
    'Ortak kurallar ve kısa bir eğitimle kullanılıyor',
  ] },
  { alan: 'ekip', soru: 'Yeni bir programa ya da uygulamaya ekip ne kadar sürede alışıyor?', secenekler: [
    'Alışmıyor, eski yönteme dönülüyor',
    'Aylar sürüyor, sürekli hatırlatma gerekiyor',
    'Birkaç haftada oturuyor',
    'Birkaç günde, ekip yeniliğe açık',
  ] },
  { alan: 'yonetim', soru: 'Müşteri ve çalışan bilgileri (KVKK kapsamındaki kişisel veriler) yapay zekâ araçlarına girerken bir kuralınız var mı?', secenekler: [
    'Hiç düşünmedik',
    'Dikkat ediyoruz ama yazılı kural yok',
    'Yazılı kural var, herkes biliyor',
    'Yazılı kural var, hangi araçların kullanılacağı da belli',
  ] },
  { alan: 'yonetim', soru: 'Şirkette yapay zekâ ve otomasyon işleriyle kim ilgileniyor?', secenekler: [
    'Kimse, vakit yok',
    'İşletme sahibi ya da yönetici, fırsat buldukça',
    'Bir çalışanın ya da ekibin görev tanımında var',
    'Hedefi ve bütçesi belli; içeriden ya da dışarıdan destekle yürüyor',
  ] },
]

const SEVIYELER = [
  { alt: 0, ad: 'Başlangıç', metin: 'Temel düzen henüz eksik. Yapay zekâdan önce bilgileri tek yere toplamak ve tekrarlanan işleri görünür kılmak en hızlı kazancı sağlar.' },
  { alt: 10, ad: 'Hazırlanıyor', metin: 'Altyapının bir kısmı hazır. Tek ve küçük bir süreçle başlamak (ör. sık sorulara otomatik cevap) en doğru adım olur.' },
  { alt: 18, ad: 'Hazır', metin: 'Verileriniz ve ekibiniz büyük ölçüde hazır. Tekrarlanan işleri otomasyona bağlayıp yapay zekâ asistanını gerçek bir işte deneyebilirsiniz.' },
  { alt: 25, ad: 'İleri', metin: 'Temel hazır. Sıradaki adım: belgelerinize soru sorulabilen kendi asistanınız ve ölçülebilir hedeflerle büyüyen otomasyonlar.' },
]

// En zayıf alana göre sonraki adım: ilgili araç ya da hizmet sayfası.
const SONRAKI: Record<Alan, { metin: string; href: string }> = {
  veri: { metin: 'Verileri tek panoda toplama: Veri Analizi ve Raporlama', href: '/hizmetler/veri-analizi' },
  surec: { metin: 'Elle yapılan işlerin size maliyetini hesaplayın: Zaman Kaybı Hesaplayıcı', href: '/araclar/zaman-kaybi-hesaplayici' },
  iletisim: { metin: 'Sitede ve WhatsApp’ta sorulara otomatik cevap: İş Akışı Otomasyonu', href: '/hizmetler/n8n-otomasyon' },
  ekip: { metin: 'Ekibiniz için yarım günlük Yapay Zekâ Atölyesi', href: '/hizmetler/dijital-donusum#atolye' },
  yonetim: { metin: 'Şirketiniz için hazır taslak: Yapay Zekâ Kullanım Kuralları Şablonu', href: '/araclar/yapay-zeka-kullanim-kurallari' },
}

const ADIMLAR: Record<Alan, string[]> = {
  veri: [
    'Müşteri ve satış bilgilerini tek bir ortak tabloya ya da basit bir CRM’e taşıyın.',
    'Teklif, sözleşme ve faturalar için tek klasör yapısı ve dosya adı kuralı belirleyin.',
    'İşe son 6 ayın kayıtlarıyla başlayın; eskiler sonra eklenebilir.',
  ],
  surec: [
    'Bir hafta boyunca elle tekrarlanan işleri ve ne kadar sürdüklerini yazın.',
    'En çok vakit alan tek işi seçin; otomasyona ilk o bağlanır.',
    'Onayları WhatsApp mesajları yerine kayıt tutan tek bir akışa alın.',
  ],
  iletisim: [
    'En sık gelen 10 soruyu ve cevabını yazılı hale getirin.',
    'WhatsApp Business’ta karşılama ve mesai dışı mesajını açın.',
    'Mesai dışında gelen talepleri sabah tek listede görecek bir düzen kurun.',
  ],
  ekip: [
    'Ekibe “yapay zekâya ne girilir, ne girilmez” diye tek sayfalık bir kural verin.',
    'Günlük işte kullanılacak 1–2 somut örnek gösterin: e-posta taslağı, toplantı özeti gibi.',
    'Yeni bir aracı önce gönüllü bir kişiyle deneyin, sonra ekibe yayın.',
  ],
  yonetim: [
    'Kişisel verilerin (ad, telefon, T.C. kimlik no, sağlık bilgisi) yapay zekâ araçlarına girilmemesi kuralını yazılı hale getirin.',
    'Bu işten sorumlu bir kişi belirleyin ve ayda bir kısa değerlendirme yapın.',
    'Tek bir ölçülebilir hedef koyun; ör. “haftada 5 saatlik elle yapılan işi azaltmak”.',
  ],
}

export default function YzHazirlikTesti() {
  const [basladi, setBasladi] = useState(false)
  const [sira, setSira] = useState(0)
  const [cevaplar, setCevaplar] = useState<(number | null)[]>(() => SORULAR.map(() => null))
  const izlendi = useRef(false)
  const kutu = useRef<HTMLDivElement>(null)

  // Soru/sonuç değişince kartın üstü ekran dışında kaldıysa karta kaydır (mobilde yeniden başlatınca SSS'de kalmasın).
  useEffect(() => {
    const el = kutu.current
    if (!basladi || !el) return
    if (el.getBoundingClientRect().top < 72) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [sira, basladi])

  const bitti = basladi && sira >= SORULAR.length

  const sec = (puan: number) => {
    if (!izlendi.current) { izlendi.current = true; trackEvent('arac_kullanildi', { arac: 'yapay-zeka-hazirlik-testi' }) }
    const yeni = [...cevaplar]
    yeni[sira] = puan
    setCevaplar(yeni)
    if (sira === SORULAR.length - 1) {
      const t = yeni.reduce<number>((s, p) => s + (p ?? 0), 0)
      trackEvent('test_tamamlandi', { arac: 'yapay-zeka-hazirlik-testi', puan: t })
    }
    setSira(sira + 1)
  }

  const bastan = () => { setCevaplar(SORULAR.map(() => null)); setSira(0); setBasladi(true) }

  if (!basladi) {
    return (
      <div>
        <h2 className="text-white text-xl font-bold mb-2">5 alanda 10 soru</h2>
        <p className="text-zinc-400 text-sm mb-5">Her soruda işletmenize en yakın seçeneği işaretleyin. Doğru ya da yanlış cevap yok; sonuçta puanınızı, alan alan durumunuzu ve ilk 3 adımı görürsünüz.</p>
        <ul className="grid sm:grid-cols-2 gap-2 mb-6">
          {ALANLAR.map((a) => (
            <li key={a.id} className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-4 py-3">
              <p className="text-white text-sm font-semibold">{a.ad}</p>
              <p className="text-zinc-500 text-xs">{a.aciklama}</p>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setBasladi(true)} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg px-6 py-3 transition-colors">
          Teste başla <ArrowRight size={16} />
        </button>
      </div>
    )
  }

  if (!bitti) {
    const s = SORULAR[sira]
    const alan = ALANLAR.find((a) => a.id === s.alan)!
    return (
      <div ref={kutu} className="scroll-mt-24">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-blue-400 font-semibold">{alan.ad}</span>
          <span className="text-zinc-500">{sira + 1} / {SORULAR.length}</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.06] mb-6 overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={SORULAR.length} aria-valuenow={sira}>
          <div className="h-full bg-blue-500 rounded-full transition-[width] duration-300" style={{ width: `${(sira / SORULAR.length) * 100}%` }} />
        </div>
        <h2 className="text-white text-lg md:text-xl font-bold mb-5 leading-snug">{s.soru}</h2>
        <div className="space-y-2.5">
          {s.secenekler.map((m, i) => (
            <button key={m} type="button" onClick={() => sec(i)}
              className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors ${cevaplar[sira] === i ? 'border-blue-500 bg-blue-500/10 text-white' : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-blue-500/60 hover:text-white'}`}>
              {m}
            </button>
          ))}
        </div>
        {sira > 0 && (
          <button type="button" onClick={() => setSira(sira - 1)} className="mt-5 inline-flex items-center gap-1.5 text-zinc-500 hover:text-white text-sm">
            <ArrowLeft size={14} /> Önceki soru
          </button>
        )}
      </div>
    )
  }

  // Sonuç
  const toplam = cevaplar.reduce<number>((s, p) => s + (p ?? 0), 0)
  const seviye = [...SEVIYELER].reverse().find((l) => toplam >= l.alt)!
  const alanPuan = ALANLAR.map((a) => ({
    ...a,
    puan: SORULAR.reduce((s, q, i) => s + (q.alan === a.id ? cevaplar[i] ?? 0 : 0), 0),
  }))
  const zayif = alanPuan.reduce((en, a) => (a.puan < en.puan ? a : en), alanPuan[0])
  const guclu = alanPuan.reduce((en, a) => (a.puan > en.puan ? a : en), alanPuan[0])
  const mesaj = waMesaj('testi çözdüm, sonucumu birlikte değerlendirmek istiyorum:', [
    `Puan: ${toplam}/30 (${seviye.ad})`,
    `En zayıf alan: ${zayif.ad}`,
    guclu.id !== zayif.id && `En güçlü alan: ${guclu.ad}`,
  ])

  return (
    <div ref={kutu} aria-live="polite" className="scroll-mt-24">
      <div className="text-center mb-7">
        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Puanınız</p>
        <p className="text-5xl font-bold text-white">{toplam}<span className="text-zinc-500 text-2xl"> / 30</span></p>
        <p className="mt-2 inline-block rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-sm font-semibold px-4 py-1">{seviye.ad}</p>
        <p className="text-zinc-300 text-sm leading-relaxed mt-4 max-w-xl mx-auto">{seviye.metin}</p>
      </div>

      <div className="space-y-3 mb-7">
        {alanPuan.map((a) => (
          <div key={a.id}>
            <div className="flex justify-between text-sm mb-1">
              <span className={a.id === zayif.id ? 'text-white font-semibold' : 'text-zinc-300'}>{a.ad}{a.id === zayif.id && <span className="text-amber-300 font-normal"> · önce burası</span>}</span>
              <span className="text-zinc-500">{a.puan} / 6</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
              <div className={`h-full rounded-full ${a.id === zayif.id ? 'bg-amber-400' : 'bg-blue-500'}`} style={{ width: `${(a.puan / 6) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-blue-500/25 bg-blue-500/[0.06] px-5 py-4 mb-6">
        <h3 className="text-white font-semibold mb-3">İlk 3 adım: {zayif.ad}</h3>
        <ol className="space-y-2 list-decimal list-inside text-zinc-300 text-sm leading-relaxed">
          {ADIMLAR[zayif.id].map((m) => <li key={m}>{m}</li>)}
        </ol>
        <Link href={SONRAKI[zayif.id].href} onClick={() => trackEvent('test_sonraki_adim', { alan: zayif.id })}
          className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-[#0D1225] border border-blue-500/30 hover:border-blue-500/60 px-4 py-3 text-sm text-white font-medium transition-colors">
          <span><span className="block text-blue-400 text-xs font-semibold uppercase tracking-wider mb-0.5">Bu alan için</span>{SONRAKI[zayif.id].metin}</span>
          <ArrowRight size={16} className="text-blue-400 shrink-0" />
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <a href={waLink(mesaj)} target="_blank" rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-5 py-3 transition-colors">
          Sonucumu WhatsApp’tan gönder
        </a>
        <button type="button" onClick={bastan} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white px-5 py-3 text-sm">
          <RotateCcw size={14} /> Testi yeniden çöz
        </button>
      </div>
      <p className="text-zinc-500 text-xs mt-3">Ortalama 2 saat içinde dönüş yapıyoruz. Bu sonuç bir öz değerlendirmedir; kesin yol haritası için süreçlerinize birlikte bakmak gerekir.</p>
    </div>
  )
}
