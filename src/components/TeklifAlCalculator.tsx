'use client'

import { useEffect, useRef, useState } from 'react'
import { trackEvent, trackLead } from '@/lib/tracking'
import {
  ShoppingCart,
  MapPin,
  Building2,
  Rocket,
  Search,
  TrendingUp,
  Share2,
  Monitor,
  Mail,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Loader2,
  CheckCircle2,
  Store,
  Building,
  Landmark,
  MessageCircle,
  AlertTriangle,
  Gift,
  Megaphone,
} from 'lucide-react'
import CalendlyButton from '@/components/CalendlyButton'
import { estimateQuote, businessSizeLabels, pricing, kampanyalar, KAMPANYA_KURALI, EK_BOLGE_UCRETI, EK_HIZMET_SAYFASI, DAHIL_BOLGE, KAPSAM, SOSYAL_PAKETLER, BOYUT_PAKET, eticaretEkUrunUcreti, eticaretKampanyaFiyati, ETICARET_SATIS_PAYI, type BusinessSize, type SosyalPaket } from '@/lib/pricing'
import { ETICARET_GRUPLARI, ETICARET_PAKETLERI, eticaretAnahtar } from '@/lib/eticaretPaketleri'
import { waMesaj, waLink } from '@/lib/whatsapp'

const WHATSAPP_NUMBER = '905355601936'

const businessTypes = [
  { id: 'eticaret', label: 'E-Ticaret', icon: ShoppingCart, desc: 'Online mağaza veya marketplace' },
  { id: 'yerel', label: 'Yerel İşletme', icon: MapPin, desc: 'Restoran, klinik, mağaza vb.' },
  { id: 'kurumsal', label: 'Kurumsal', icon: Building2, desc: 'B2B veya büyük ölçekli firma' },
  { id: 'startup', label: 'Startup', icon: Rocket, desc: 'Yeni kurulan veya büyüyen girişim' },
]

const businessSizes: { id: BusinessSize; icon: typeof Store; desc: string }[] = [
  { id: 'kucuk', icon: Store, desc: '1-10 çalışan · tek şehir/bölgede hizmet' },
  { id: 'orta', icon: Building, desc: '10-50 çalışan · birden fazla şehirde hizmet' },
  { id: 'buyuk', icon: Landmark, desc: '50+ çalışan veya Türkiye geneli/kurumsal' },
]

const serviceOptions = [
  { id: 'SEO', label: 'SEO ve Harita Görünürlüğü', icon: Search },
  { id: 'Google Ads', label: 'Google Ads', icon: TrendingUp },
  { id: 'Meta Ads', label: 'Instagram & Facebook Reklamları', icon: Megaphone },
  { id: 'Sosyal Medya', label: 'Sosyal Medya Yönetimi', icon: Share2 },
  { id: 'Web Tasarım', label: 'Web Sitesi Tasarımı', icon: Monitor },
  { id: 'E-Ticaret', label: 'E-Ticaret Paketleri', icon: ShoppingCart },
  { id: 'E-posta', label: 'E-posta & Otomasyon', icon: Mail },
  { id: 'Danışmanlık', label: 'Veri & Danışmanlık', icon: BarChart3 },
]

// Rapor başlığı, fiyat kalemleri ve WhatsApp özeti için okunur adlar. SEO seçimi
// kurulum + seçilen takip anahtarlarına açılır (bkz. effectiveServices).
const serviceLabels: Record<string, string> = {
...Object.fromEntries(serviceOptions.map((s) => [s.id, s.label])),
  'SEO Kurulum': 'SEO ve Harita Görünürlüğü Kurulumu (Tek Seferlik)',
  'SEO': 'SEO Takip (Her Ay)',
  'SEO 3 Ay': 'SEO Takip (3 Ayda Bir)',
  'SEO + Site Bakım': 'SEO + Site Bakım (Her Ay)',
  'SEO + Site Bakım 3 Ay': 'SEO + Site Bakım (3 Ayda Bir)',
  'Site Düzenleme': 'Mevcut Site Düzenleme',
  'Google Ads Kurulum': 'Google Ads Kurulum (Tek Seferlik)',
  'Meta Ads Kurulum': 'Instagram & Facebook Reklam Kurulumu (Tek Seferlik)',
  ...Object.fromEntries(ETICARET_PAKETLERI.map((p) => [eticaretAnahtar(p), `E-Ticaret ${p.ad} Paketi`])),
}

// Fiyatın karşılığında ne aldığını göstermek için — "sadece rakam" hissini kırmak amaçlı.
// 'Google Ads Kurulum' effectiveServices'e otomatik eklenir (bkz. yukarısı), bu yüzden
// "Kampanya kurulumu" artık aylık 'Google Ads' kapsamında değil, ayrı tek seferlik kalemde.
const serviceIncludes: Record<string, string[]> = {
  'SEO Kurulum': ['Google Haritalar profili: kategori, hizmetler, fotoğraf ve yorum toplama düzeni', 'Apple, Yandex ve Bing haritalarında profil', 'Teknik SEO ve anahtar kelime / rakip analizi', 'ChatGPT, Gemini gibi yapay zekâ araçları için firma bilgisi', 'Ölçüm: Analytics ve Search Console (size de erişim)'],
  'SEO': ['Google, Apple, Yandex ve Bing’de sıra ve profil kontrolü', 'Rakip takibi ve gerekli düzeltmeler', 'Haritalarda paylaşım ve yorumlara yanıt', 'Her ay yeni içerik veya sayfa iyileştirmesi', 'Aylık rapor ve danışmanlık görüşmesi'],
  'SEO 3 Ay': ['Tüm haritalarda sıra ve profil kontrolü', 'Rakip karşılaştırması', 'Gerekli düzeltmeler ve güncellemeler', 'Rapor ve danışmanlık görüşmesi'],
  'SEO + Site Bakım': ['SEO Takip’teki her şey', 'Yeni proje, fotoğraf ve içeriklerin siteye eklenmesi', 'Güvenlik, hız ve yedek kontrolü', 'Alan adı ve SSL takibi'],
  'SEO + Site Bakım 3 Ay': ['SEO Takip’teki her şey (3 ayda bir)', 'Biriken içerik ve fotoğrafların siteye eklenmesi', 'Güvenlik, hız ve yedek kontrolü', 'Alan adı ve SSL takibi'],
  'Google Ads': ['Haftalık optimizasyon', 'Negatif kelime ve teklif yönetimi', 'Aylık performans raporu'],
  'Google Ads Kurulum': ['Hesap yapısı kurulumu', 'Dönüşüm izleme (conversion tracking)', 'İlk kampanya kurulumu'],
  'Meta Ads': ['Kitle ve bütçe yönetimi', 'Reklam görselleri ve metinleri', 'Test ve optimizasyon', 'Aylık performans raporu'],
  'Meta Ads Kurulum': ['Reklam hesabı ve işletme portföyü düzenlemesi', 'Pixel ve dönüşüm ölçümü', 'İlk kampanyaların kurulumu'],
  'Sosyal Medya': ['Hesap yönetimi ve paylaşım', 'Post, story ve reels üretimi', 'İçerik takvimi', 'Yorum ve mesaj takibi'],
  'Web Tasarım': ['Yeni site ya da mevcut sitenin baştan yapılandırılması', 'Her hizmet için ayrı sayfa', 'Ara, WhatsApp ve teklif bölümü', 'Mobil uyum ve hız optimizasyonu'],
  'Site Düzenleme': ['Birkaç sayfada metin ve görsel güncellemesi', 'Hız ve mobil görünüm düzeltmeleri', 'Ara ve WhatsApp düğmelerinin eklenmesi', 'Temel SEO düzeltmeleri'],
  'E-posta': ['E-posta listesi ve abone formu kurulumu', 'Markanıza uygun e-posta şablonları', 'Hoş geldin ve hatırlatma gibi otomatik akışlar', 'Açılma ve tıklama ölçümü'],
  'Danışmanlık': ['Google Analytics (GA4) ve dönüşüm ölçümü kurulumu', 'Mevcut verilerin analizi', 'Size özel büyüme ve kanal stratejisi raporu', 'Sonuçların anlatıldığı görüşme'],
  ...Object.fromEntries(ETICARET_PAKETLERI.map((p) => [eticaretAnahtar(p), p.dahil])),
}

function applyInline(text: string): string {
  return text
  .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
  .replace(/\*([^*]+?)\*/g, '<em class="text-zinc-300 not-italic">$1</em>')
  .replace(/`(.+?)`/g, '<code class="bg-white/[0.06] px-1.5 py-0.5 rounded text-blue-300 text-xs font-mono">$1</code>')
}

function buildTable(rows: string[]): string {
  const isseparator = (r: string) => /^\|[\s\-|]+\|$/.test(r.replace(/\s/g, ''))
  const dataRows = rows.filter(r => !isseparator(r))
  if (dataRows.length === 0) return ''
  const parseRow = (row: string) => row.split('|').map(c => c.trim()).filter(Boolean)
  const headers = parseRow(dataRows[0])
  const bodyRows = dataRows.slice(1)
  const headerHtml = headers.map(h =>
    `<th class="text-left text-zinc-400 font-medium text-xs py-2.5 px-3 whitespace-nowrap">${applyInline(h)}</th>`
  ).join('')
  const bodyHtml = bodyRows.map(row => {
    const cells = parseRow(row)
    return `<tr class="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors">
      ${cells.map((c, idx) =>
        `<td class="py-2.5 px-3 text-xs ${idx === 0 ? 'text-zinc-200 font-medium' : 'text-zinc-400'}">${applyInline(c)}</td>`
      ).join('')}
    </tr>`
  }).join('')
  return `<div class="overflow-x-auto my-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
    <table class="w-full border-collapse">
      <thead><tr class="border-b border-white/[0.08]">${headerHtml}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
  </div>`
}

function renderMarkdown(text: string): string {
  const lines = text.split('\n')
  let html = ''
  let i = 0

  while (i < lines.length) {
    const raw = lines[i]
    const trimmed = raw.trim()

    if (!trimmed) { i++; continue }

    if (trimmed === '---') {
      html += `<div class="my-5 border-t border-white/[0.06]"></div>`
      i++; continue
    }

    if (trimmed.startsWith('|')) {
      const rows: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i].trim()); i++ }
      html += buildTable(rows)
      continue
    }

    if (trimmed.startsWith('### ')) {
      html += `<h4 class="text-white font-semibold text-sm mt-5 mb-2">${applyInline(trimmed.slice(4))}</h4>`
      i++; continue
    }

    if (trimmed.startsWith('## ')) {
      html += `<h3 class="text-white font-bold text-base mt-6 mb-2">${applyInline(trimmed.slice(3))}</h3>`
      i++; continue
    }

    if (trimmed.startsWith('> ')) {
      html += `<div class="bg-blue-500/8 border border-blue-500/20 rounded-xl px-4 py-3 my-4 text-sm text-zinc-300 leading-relaxed">${applyInline(trimmed.slice(2))}</div>`
      i++; continue
    }

    if (trimmed.startsWith('✅')) {
      const items: string[] = []
      while (i < lines.length) {
        const t = lines[i].trim()
        if (t === '•') { i++; continue }
        if (t.startsWith('✅')) {
          items.push(`<li class="flex items-start gap-2.5">
            <span class="text-green-400 shrink-0 mt-0.5 text-sm">✅</span>
            <span class="text-zinc-300 text-sm leading-relaxed">${applyInline(t.slice(1).trim())}</span>
          </li>`)
          i++
        } else break
      }
      if (items.length) html += `<ul class="space-y-2.5 my-3">${items.join('')}</ul>`
      continue
    }

    if (trimmed === '•') { i++; continue }

    if (/^[-*] /.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) {
        items.push(`<li class="flex items-start gap-2 text-sm text-zinc-300 leading-relaxed">
          <span class="text-blue-400 shrink-0 mt-2 w-1 h-1 rounded-full bg-blue-400 inline-block"></span>
          <span>${applyInline(lines[i].trim().slice(2))}</span>
        </li>`)
        i++
      }
      html += `<ul class="space-y-2 my-3">${items.join('')}</ul>`
      continue
    }

    const firstCode = trimmed.codePointAt(0) ?? 0
    if (firstCode > 0x1F000) {
      html += `<h3 class="text-white font-bold text-base mt-2 mb-2">${applyInline(trimmed)}</h3>`
      i++; continue
    }

    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
      html += `<div class="bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 my-3 text-white font-semibold text-sm text-center">${trimmed.slice(1, -1)}</div>`
      i++; continue
    }

    html += `<p class="text-zinc-400 text-sm leading-relaxed mb-2">${applyInline(trimmed)}</p>`
    i++
  }

  return html
}

export default function TeklifAlCalculator() {
  const [step, setStep] = useState(1)
  const [businessType, setBusinessType] = useState('')
  const [businessSize, setBusinessSize] = useState<BusinessSize | ''>('')
  const [services, setServices] = useState<string[]>([])
  // SEO seçildiğinde kurulum her zaman bir kerelik; sonrasında takip: her ay / 3 ayda bir / şimdilik yok.
  const [seoTakip, setSeoTakip] = useState<'aylik' | 'uc' | 'yok'>('aylik')
  // Takibe site bakımı da eklensin mi (içerik ekleme, güvenlik, yedek)?
  const [siteBakim, setSiteBakim] = useState(false)
  // Sosyal medya paketi: null = işletme büyüklüğüne göre önerilen paket (küçük → Başlangıç vb.).
  const [smPaket, setSmPaket] = useState<SosyalPaket | null>(null)
  // Bölgesel görünürlük: kaç bölgede (ilçe/semt/sanayi bölgesi) görünmek istiyor? İlk DAHIL_BOLGE kurulumda dahil.
  // 0 = kuruluma dahil olan kadar (büyüklüğe göre 4 / 10 / 20).
  const [bolgeSayisi, setBolgeSayisi] = useState(0)
  // Web sitesi: yeni site / kapsamlı yeniden yapılanma mı, mevcut sitede sınırlı düzenleme mi?
  const [webMod, setWebMod] = useState<'yeni' | 'duzenleme'>('yeni')
  // E-ticaret paketi (START, BUILD, SCALE Setup/Pro/Grow, GLOBAL Setup/Pro/Grow) ve SCALE/GLOBAL'de ana ürün dışındaki ürün sayısı.
  const [etPaket, setEtPaket] = useState('scale-setup')
  const [ekUrun, setEkUrun] = useState(0)
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDone, setIsDone] = useState(false)

  // Yarıda kalan teklif (30 Kasım 2026): seçimler tarayıcıda 7 gün saklanır; ziyaretçi dönünce kaldığı adımdan sürer.
  // AkilliBalon bu kaydı görünce "Teklifiniz yarıda kaldı" balonunu gösterir. Teklif hesaplanınca kayıt silinir.
  const yuklendi = useRef(false)
  const sonKayit = useRef('')
  useEffect(() => {
    try {
      const k = JSON.parse(localStorage.getItem('teklif-yarim') || 'null')
      if (k?.ts && Date.now() - k.ts < 7 * 24 * 60 * 60 * 1000 && k.step >= 1 && k.step <= 4) {
        setBusinessType(k.businessType || '')
        setBusinessSize(k.businessSize || '')
        setServices(Array.isArray(k.services) ? k.services : [])
        const takip = k.seoTakip === 'uc' || k.seoTakip === 'yok' ? k.seoTakip : 'aylik'
        setSeoTakip(takip)
        setSiteBakim(k.siteBakim === true)
        const et = ETICARET_PAKETLERI.some((p) => p.id === k.etPaket) ? k.etPaket : 'scale-setup'
        setEtPaket(et)
        setStep(k.step)
        // Geri yüklenen kayıt yeniden yazılmasın: tarih yalnızca ziyaretçi bir şey değiştirince yenilenir.
        sonKayit.current = JSON.stringify({ step: k.step, businessType: k.businessType || '', businessSize: k.businessSize || '', services: Array.isArray(k.services) ? k.services : [], seoTakip: takip, siteBakim: k.siteBakim === true, etPaket: et })
      }
    } catch {}
    yuklendi.current = true
  }, [])
  useEffect(() => {
    if (!yuklendi.current) return
    try {
      const bos = !businessType && !businessSize && services.length === 0
      if (step >= 5 || (bos && sonKayit.current)) {
        localStorage.removeItem('teklif-yarim')
        sonKayit.current = ''
        return
      }
      if (bos) return
      const kayit = JSON.stringify({ step, businessType, businessSize, services, seoTakip, siteBakim, etPaket })
      if (kayit === sonKayit.current) return
      sonKayit.current = kayit
      localStorage.setItem('teklif-yarim', JSON.stringify({ ts: Date.now(), step, businessType, businessSize, services, seoTakip, siteBakim, etPaket }))
    } catch {}
  }, [step, businessType, businessSize, services, seoTakip, siteBakim, etPaket])

  const toggleService = (id: string) => {
    setServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  // Fiyatlandırma için gerçek pricing.ts anahtarları (3 Aralık 2026 modeli):
  // SEO → bir kerelik 'SEO Kurulum' + seçilen takip; Google/Meta reklamı → aylık yönetim + tek seferlik kurulum.
  const seoTakipAnahtari = seoTakip === 'yok' ? null
    : seoTakip === 'aylik' ? (siteBakim ? 'SEO + Site Bakım' : 'SEO')
    : (siteBakim ? 'SEO + Site Bakım 3 Ay' : 'SEO 3 Ay')
  const aktifEt = ETICARET_PAKETLERI.find((p) => p.id === etPaket) ?? ETICARET_PAKETLERI[0]
  const etAnahtar = services.includes('E-Ticaret') ? eticaretAnahtar(aktifEt) : null
  const effectiveServices = services.flatMap((s) =>
    s === 'E-Ticaret' ? [eticaretAnahtar(aktifEt)]
      : s === 'Google Ads' ? ['Google Ads', 'Google Ads Kurulum']
      : s === 'Meta Ads' ? ['Meta Ads', 'Meta Ads Kurulum']
      : s === 'SEO' ? (seoTakipAnahtari ? ['SEO Kurulum', seoTakipAnahtari] : ['SEO Kurulum'])
      : s === 'Web Tasarım' && webMod === 'duzenleme' ? ['Site Düzenleme']
      : [s]
  )
  const dahilBolge = DAHIL_BOLGE[businessSize || 'kucuk']
  const ekBolge = services.includes('SEO') && bolgeSayisi > 0 ? Math.max(0, bolgeSayisi - dahilBolge) : 0
  const ekBolgeTutar = ekBolge * EK_BOLGE_UCRETI
  // SCALE/GLOBAL'de ana ürün dışındaki her ürün tek seferlik ek ücret (bkz. eticaretEkUrunUcreti).
  const ekUrunBirim = etAnahtar ? eticaretEkUrunUcreti(etAnahtar) : 0
  const ekUrunSayi = ekUrunBirim > 0 ? ekUrun : 0
  const ekUrunTutar = ekUrunSayi * ekUrunBirim
  const ekTekSeferlik = ekBolgeTutar + ekUrunTutar
  // Kullanıcıya/AI'ya/WhatsApp'a giden okunur liste (reklam kurulumları ayrıca yazılmaz).
  const displayServices = effectiveServices.filter((s) => s !== 'Google Ads Kurulum' && s !== 'Meta Ads Kurulum')
  const aktifPaket: SosyalPaket = smPaket ?? BOYUT_PAKET[businessSize || 'kucuk']
  const fiyatBoyutlari: Record<string, BusinessSize> = { 'Sosyal Medya': SOSYAL_PAKETLER[aktifPaket].boyut }
  const etiket = (s: string) => s === 'Sosyal Medya' ? `Sosyal Medya Yönetimi (${SOSYAL_PAKETLER[aktifPaket].ad})` : serviceLabels[s] ?? s

  const handleSubmit = async () => {
    if (!businessType || !businessSize || services.length === 0) return
    setIsLoading(true)
    setStep(5)
    setResult('')
    setIsDone(false)

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessType, businessSize: businessSizeLabels[businessSize], services: displayServices.map((s) => etiket(s)), websiteUrl }),
      })

      if (!response.body) throw new Error('No body')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        setResult((prev) => prev + decoder.decode(value))
      }
      setIsDone(true)
      trackEvent('teklif_hesaplandi', { hizmet_sayisi: displayServices.length })
      window.fbq?.('track', 'Lead', { content_name: 'AI Teklif Al' })
    } catch {
      setResult('Bir hata oluştu. Lütfen tekrar deneyin.')
      setIsDone(true)
    } finally {
      setIsLoading(false)
    }
  }

  const reset = () => {
    setStep(1)
    setBusinessType('')
    setBusinessSize('')
    setServices([])
    setSeoTakip('aylik')
    setSiteBakim(false)
    setSmPaket(null)
    setBolgeSayisi(0)
    setWebMod('yeni')
    setEtPaket('scale-setup')
    setEkUrun(0)
    setWebsiteUrl('')
    setResult('')
    setIsDone(false)
  }

  const canProceed =
    (step === 1 && businessType) ||
    (step === 2 && businessSize) ||
    (step === 3 && services.length > 0) ||
    step === 4

  const whatsappHref = (() => {
    const businessTypeLabel = businessTypes.find((bt) => bt.id === businessType)?.label ?? businessType
    const sizeLabel = businessSize ? businessSizeLabels[businessSize] : ''
    const fiyat: string[] = []
    if (businessSize) {
      const est = estimateQuote(effectiveServices, businessSize, fiyatBoyutlari)
      const aralik = (a: number, b: number) => a === b ? a.toLocaleString('tr-TR') : `${a.toLocaleString('tr-TR')}–${b.toLocaleString('tr-TR')}`
      if (est.monthlyMax > 0) fiyat.push(`aylık ~${aralik(est.monthlyMin, est.monthlyMax)}₺`)
      if (est.oneTimeMax + ekTekSeferlik > 0) fiyat.push(`tek seferlik ~${aralik(est.oneTimeMin + ekTekSeferlik, est.oneTimeMax + ekTekSeferlik)}₺`)
      if (ekUrunSayi > 0) fiyat.push(`${ekUrunSayi} ek ürün`)
      const etK = etAnahtar ? eticaretKampanyaFiyati(etAnahtar) : null
      if (etAnahtar && etK) fiyat.push(`e-ticaret paketi yıl sonu kampanyasıyla ${etK.toLocaleString('tr-TR')}₺${pricing[etAnahtar].kucuk.unit === 'aylık' ? '/ay' : ''}`)
      if (services.includes('SEO')) fiyat.push(`${bolgeSayisi > 0 ? bolgeSayisi : `${dahilBolge}'e kadar`} bölge`)
      const uc = seoTakipAnahtari && pricing[seoTakipAnahtari][businessSize].unit === '3 ayda bir' ? pricing[seoTakipAnahtari][businessSize] : null
      if (uc) fiyat.push(`3 ayda bir ~${uc.min.toLocaleString('tr-TR')}₺`)
    }
    return waLink(
      waMesaj('teklif hesaplayıcınızı kullandım, detayları konuşmak istiyorum:', [
        `İşletme: ${businessTypeLabel}${sizeLabel ? ` (${sizeLabel})` : ''}`,
        `Hizmetler: ${displayServices.map((s) => etiket(s)).join(', ')}`,
        websiteUrl && `Web sitem: ${websiteUrl}`,
        fiyat.length > 0 && `Tahmin: ${fiyat.join(', ')}`,
      ]),
    )
  })()

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      {step < 5 && (
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-2">
            {['İşletme Tipi', 'Büyüklük', 'Hizmetler', 'Web Sitesi'].map((label, i) => (
              <div
                key={label}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${
                  step > i + 1 ? 'text-blue-400' : step === i + 1 ? 'text-white' : 'text-zinc-600'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    step > i + 1
                      ? 'bg-blue-500 text-white'
                      : step === i + 1
                      ? 'bg-white text-black'
                      : 'bg-white/10 text-zinc-400'
                  }`}
                >
                  {step > i + 1 ? '✓' : i + 1}
                </span>
                <span className="hidden sm:block">{label}</span>
              </div>
            ))}
          </div>
          <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 4) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="bg-[#0D1225] border border-white/[0.06] rounded-2xl p-4 sm:p-6">
        <>
          {/* Step 1: Business Type */}
          {step === 1 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">İşletme Tipinizi Seçin</h3>
              <p className="text-zinc-400 text-sm mb-4">Size en uygun paketi hazırlayabilmemiz için işletme tipinizi seçin.</p>
              <div className="grid grid-cols-2 gap-2.5">
                {businessTypes.map((bt) => {
                  const Icon = bt.icon
                  const selected = businessType === bt.id
                  return (
                    <button
                      key={bt.id}
                      onClick={() => setBusinessType(bt.id)}
                      className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border text-left transition-all ${
                        selected
                          ? 'border-blue-500/60 bg-blue-500/10'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <Icon size={18} className={`hidden sm:block shrink-0 ${selected ? 'text-blue-400' : 'text-zinc-400'}`} />
                      <span className="min-w-0">
                        <span className={`flex items-center gap-1.5 font-semibold text-sm ${selected ? 'text-white' : 'text-zinc-300'}`}>
                          <Icon size={15} className={`sm:hidden shrink-0 ${selected ? 'text-blue-400' : 'text-zinc-400'}`} />
                          {bt.label}
                        </span>
                        <span className="block text-zinc-500 text-[11px] sm:text-xs leading-snug mt-1 sm:mt-0.5">{bt.desc}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 2: Business Size */}
          {step === 2 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">İşletmenizin Büyüklüğü</h3>
              <p className="text-zinc-400 text-sm mb-4">Fiyat aralığını doğru hesaplayabilmemiz için gerekli.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {businessSizes.map((bs) => {
                  const Icon = bs.icon
                  const selected = businessSize === bs.id
                  return (
                    <button
                      key={bs.id}
                      onClick={() => setBusinessSize(bs.id)}
                      className={`flex items-center sm:items-start gap-3 px-3.5 py-3 rounded-xl border text-left transition-all ${
                        selected
                          ? 'border-blue-500/60 bg-blue-500/10'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      <Icon size={18} className={`shrink-0 sm:mt-0.5 ${selected ? 'text-blue-400' : 'text-zinc-400'}`} />
                      <span className="min-w-0">
                        <span className={`block font-semibold text-sm ${selected ? 'text-white' : 'text-zinc-300'}`}>{businessSizeLabels[bs.id]}</span>
                        <span className="block text-zinc-500 text-xs mt-0.5">{bs.desc}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 3: Services */}
          {step === 3 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">İhtiyacınız Olan Hizmetler</h3>
              <p className="text-zinc-400 text-sm mb-4">Birden fazla seçebilirsiniz.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {serviceOptions.map((svc) => {
                  const Icon = svc.icon
                  const selected = services.includes(svc.id)
                  return (
                    <button
                      key={svc.id}
                      onClick={() => toggleService(svc.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 pr-7 rounded-xl border text-left transition-all relative ${
                        selected
                          ? 'border-blue-500/60 bg-blue-500/10'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20'
                      }`}
                    >
                      {selected && (
                        <CheckCircle2
                          size={14}
                          className="absolute top-1/2 -translate-y-1/2 right-2.5 text-blue-400"
                        />
                      )}
                      <Icon size={16} className={`shrink-0 ${selected ? 'text-blue-400' : 'text-zinc-400'}`} />
                      <span className={`text-xs font-medium leading-snug ${selected ? 'text-white' : 'text-zinc-400'}`}>{svc.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Web sitesi seçildiyse: yeni site mi, mevcut sitede sınırlı düzenleme mi? */}
              {services.includes('Web Tasarım') && (
                <div className="mt-4 p-3 sm:p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <p className="text-zinc-300 text-xs font-medium mb-3">Web sitesi için ne gerekiyor?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {([
                      { id: 'yeni', ad: 'Yeni site ya da baştan düzenleme', alt: 'Her hizmetin ayrı sayfası olan, hızlı ve yeni bir yapı' },
                      { id: 'duzenleme', ad: 'Mevcut sitede küçük düzenleme', alt: 'Birkaç sayfa, metin/görsel, hız ve mobil düzeltmeleri' },
                    ] as const).map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setWebMod(o.id)}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          webMod === o.id ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/[0.06] bg-transparent hover:border-white/20'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${webMod === o.id ? 'text-white' : 'text-zinc-400'}`}>{o.ad}</p>
                        <p className="text-zinc-500 text-xs leading-relaxed">{o.alt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SEO seçildiyse: kurulum bir kerelik; sonrasında takip sıklığı */}
              {services.includes('SEO') && (
                <div className="mt-4 p-3 sm:p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <p className="text-zinc-300 text-xs font-medium mb-1">SEO ve harita görünürlüğü: önce bir kerelik kurulum yapılır.</p>
                  <p className="text-zinc-500 text-xs mb-3">Kurulumdan sonra takip ister misiniz?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {([
                      { id: 'aylik', ad: 'Her ay', alt: 'Önerilen: sıranız düşmeden önlem alınır' },
                      { id: 'uc', ad: '3 ayda bir', alt: 'Düzenli kontrol, daha düşük maliyet' },
                      { id: 'yok', ad: 'Şimdilik yok', alt: 'Yalnızca kurulum' },
                    ] as const).map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setSeoTakip(o.id)}
                        className={`p-3 rounded-lg border text-left transition-all ${
                          seoTakip === o.id ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/[0.06] bg-transparent hover:border-white/20'
                        }`}
                      >
                        <p className={`text-xs font-semibold mb-1 ${seoTakip === o.id ? 'text-white' : 'text-zinc-400'}`}>{o.ad}</p>
                        <p className="text-zinc-500 text-xs leading-relaxed">{o.alt}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-zinc-400 text-xs">Kaç bölgede (ilçe, semt, sanayi bölgesi) görünmek istiyorsunuz?</span>
                    <select
                      value={bolgeSayisi}
                      onChange={(e) => setBolgeSayisi(Number(e.target.value))}
                      className="bg-[#111827] border border-white/[0.1] rounded-lg px-2 py-1 text-xs text-white"
                    >
                      {[0, ...[6, 8, 10, 15, 20, 30, 40].filter((n) => n > dahilBolge)].map((n) => (
                        <option key={n} value={n}>{n === 0 ? `1–${dahilBolge} (kuruluma dahil)` : `${n} bölge`}</option>
                      ))}
                    </select>
                  </div>
                  {seoTakip !== 'yok' && (
                    <label className="mt-3 flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={siteBakim}
                        onChange={(e) => setSiteBakim(e.target.checked)}
                        className="mt-0.5 accent-blue-500"
                      />
                      <span className="text-zinc-400 text-xs leading-relaxed">
                        <span className="text-zinc-200 font-medium">Site bakımı da dahil olsun</span> (yeni proje ve içerik ekleme, güvenlik, hız ve yedek kontrolü)
                      </span>
                    </label>
                  )}
                </div>
              )}

              {/* E-ticaret seçildiyse: paket (START, BUILD, SCALE, GLOBAL) ve SCALE/GLOBAL'de model + ek ürün */}
              {services.includes('E-Ticaret') && (() => {
                const aktifGrup = ETICARET_GRUPLARI.find((g) => g.paketler.some((p) => p.id === aktifEt.id)) ?? ETICARET_GRUPLARI[0]
                const varyant = Math.max(0, aktifGrup.paketler.findIndex((p) => p.id === aktifEt.id))
                return (
                  <div className="mt-4 p-3 sm:p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                    <p className="text-zinc-300 text-xs font-medium mb-3">E-ticaret paketinizi seçin:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {ETICARET_GRUPLARI.map((g) => {
                        const secili = g.id === aktifGrup.id
                        return (
                          <button
                            key={g.id}
                            onClick={() => setEtPaket(g.paketler[Math.min(varyant, g.paketler.length - 1)].id)}
                            className={`p-3 rounded-lg border text-left transition-all ${
                              secili ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/[0.06] bg-transparent hover:border-white/20'
                            }`}
                          >
                            <p className={`text-xs font-semibold mb-0.5 ${secili ? 'text-white' : 'text-zinc-400'}`}>{g.ad}</p>
                            <p className="text-zinc-500 text-[11px] leading-snug">{g.aciklama}</p>
                          </button>
                        )
                      })}
                    </div>
                    {aktifGrup.paketler.length > 1 && (
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {aktifGrup.paketler.map((p) => {
                          const secili = p.id === aktifEt.id
                          return (
                            <button
                              key={p.id}
                              onClick={() => setEtPaket(p.id)}
                              className={`p-2.5 sm:p-3 rounded-lg border text-left transition-all ${
                                secili ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/[0.06] bg-transparent hover:border-white/20'
                              }`}
                            >
                              {/* Mobilde grup adı tekrar yazılmaz (yalnız Setup/Pro/Grow), 3 düğme tek satıra sığsın */}
                              <p className={`text-xs font-semibold mb-0.5 ${secili ? 'text-white' : 'text-zinc-400'}`}>
                                <span className="hidden sm:inline">{aktifGrup.ad} </span>{p.ad.replace(`${aktifGrup.ad} `, '')}
                                {p.one && <span className="hidden sm:inline ml-1.5 text-[10px] text-blue-300">{p.etiket}</span>}
                              </p>
                              <p className="text-zinc-500 text-[11px] leading-snug">{p.sure}</p>
                            </button>
                          )
                        })}
                      </div>
                    )}
                    <p className="text-zinc-400 text-[11px] mt-2.5 leading-relaxed">{aktifEt.ozet}</p>
                    {eticaretEkUrunUcreti(eticaretAnahtar(aktifEt)) > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-zinc-400 text-xs">Ana ürün dışında kaç ürün daha?</span>
                        <select
                          value={ekUrun}
                          onChange={(e) => setEkUrun(Number(e.target.value))}
                          className="bg-[#111827] border border-white/[0.1] rounded-lg px-2 py-1 text-xs text-white"
                        >
                          {[0, 1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>{n === 0 ? 'Yok, tek ürün' : `${n} ek ürün`}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    <p className="text-zinc-500 text-[11px] mt-2">Reklam bütçesi pakete dahil değildir; doğrudan reklam platformuna, sizin kartınızdan ödenir.</p>
                  </div>
                )
              })()}

              {/* Sosyal medya seçildiyse: paket (büyüklüğe göre önerilen işaretli gelir) */}
              {services.includes('Sosyal Medya') && (
                <div className="mt-4 p-3 sm:p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <p className="text-zinc-300 text-xs font-medium mb-3">Sosyal medya paketinizi seçin:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(Object.keys(SOSYAL_PAKETLER) as SosyalPaket[]).map((id) => {
                      const pk = SOSYAL_PAKETLER[id]
                      const secili = aktifPaket === id
                      return (
                        <button
                          key={id}
                          onClick={() => setSmPaket(id)}
                          className={`p-3 rounded-lg border text-left transition-all ${
                            secili ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/[0.06] bg-transparent hover:border-white/20'
                          }`}
                        >
                          <p className={`text-xs font-semibold mb-0.5 ${secili ? 'text-white' : 'text-zinc-400'}`}>
                            {pk.ad}{id === 'profesyonel' && <span className="ml-1.5 text-[10px] text-blue-300">Önerilen</span>}
                          </p>
                          <p className="text-zinc-500 text-[11px] mb-1.5">{pk.kimin}</p>
                          <ul className="space-y-0.5">
                            {pk.icerik.slice(0, 3).map((m) => (
                              <li key={m} className="text-zinc-400 text-[11px] leading-snug">• {m}</li>
                            ))}
                          </ul>
                        </button>
                      )
                    })}
                  </div>
                  <p className="text-zinc-500 text-[11px] mt-2">Reklam bütçesi pakete dahil değildir; reklam yönetimini ayrıca seçebilirsiniz.</p>
                </div>
              )}
            </div>
          )}

          {/* Step 4: URL */}
          {step === 4 && (
            <div>
              <h3 className="text-white font-bold text-lg mb-1">Web Siteniz</h3>
              <p className="text-zinc-400 text-sm mb-4">
                Opsiyoneldir. Girmeniz durumunda daha kişiselleştirilmiş bir teklif alırsınız.
              </p>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://sirketiniz.com"
                className="w-full bg-[#111827] border border-white/[0.06] rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-700 focus:outline-none focus:border-blue-500/50 transition-colors text-sm mb-4"
              />
              <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl p-4">
                <p className="text-zinc-400 text-xs leading-relaxed">
                  <strong className="text-white">Özet:</strong> {businessType} işletmesi ({businessSize && businessSizeLabels[businessSize]}) için{' '}
                  <strong className="text-blue-400">{services.join(', ')}</strong> hizmetleri.
                </p>
              </div>
            </div>
          )}

          {/* Step 5: Result */}
          {step === 5 && (
            <div>
              {isLoading && !result && (
                <div className="py-12 flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                    <Sparkles size={22} className="text-blue-400 animate-pulse" />
                  </div>
                  <div className="text-center">
                    <p className="text-white font-semibold">AI teklifiniz hazırlanıyor...</p>
                    <p className="text-zinc-400 text-sm mt-1">Bu birkaç saniye sürebilir</p>
                  </div>
                  <div className="flex gap-1.5">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {result && (
                <div>
                  {/* Report header */}
                  <div className="flex items-start justify-between gap-3 mb-5 pb-5 border-b border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-violet-500/10 rounded-xl flex items-center justify-center shrink-0">
                        <Sparkles size={18} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold">AI Teklif Raporu</p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span className="bg-white/[0.06] text-zinc-400 text-xs px-2 py-0.5 rounded-full capitalize">{businessType}</span>
                          <span className="bg-blue-500/10 text-blue-400 text-xs px-2 py-0.5 rounded-full">{services.length} hizmet</span>
                          {websiteUrl && <span className="bg-white/[0.06] text-zinc-400 text-xs px-2 py-0.5 rounded-full truncate max-w-[120px]">{websiteUrl.replace(/https?:\/\//, '')}</span>}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 mt-1">
                      {!isDone
                        ? <span className="flex items-center gap-1.5 text-blue-400 text-xs"><Loader2 size={12} className="animate-spin" />Hazırlanıyor</span>
                        : <span className="flex items-center gap-1.5 text-green-400 text-xs"><CheckCircle2 size={12} />Tamamlandı</span>
                      }
                    </div>
                  </div>

                  {/* Teklifin hangi hizmet(ler) için hazırlandığı en üstte net yazsın —
                      kullanıcı raporu okumadan önce fiyatın neyi kapsadığını görmeli. */}
                  {displayServices.length > 0 && (
                    <p className="text-zinc-400 text-xs mb-5 -mt-2">
                      <span className="text-zinc-500">Seçilen hizmetler: </span>
                      <span className="text-zinc-200 font-medium">
                        {displayServices.map((s) => etiket(s)).join(', ')}
                      </span>
                    </p>
                  )}

                  {/* Rendered content */}
                  <div
                    className="leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(result) }}
                  />

                  {/* Tahmini fiyat aralığı — src/lib/pricing.ts'teki güncel fiyatlarımızdan hesaplanır */}
                  {isDone && businessSize && (() => {
                    const est0 = estimateQuote(effectiveServices, businessSize, fiyatBoyutlari)
                    const est = { ...est0, oneTimeMin: est0.oneTimeMin + ekTekSeferlik, oneTimeMax: est0.oneTimeMax + ekTekSeferlik }
                    const hasAny = est.monthlyMin > 0 || est.oneTimeMin > 0
                    if (!hasAny) return null
                    const fmt = (n: number) => n.toLocaleString('tr-TR')
                    // Birden fazla hizmet seçiliyse toplam rakamın altında hangi hizmetin
                    // ne kadarını oluşturduğu görünsün — "hangi ücrete hangisi dahil" net olsun.
                    const priceItems = effectiveServices
                    .map((s) => ({ s, range: pricing[s]?.[fiyatBoyutlari[s] ?? businessSize] }))
                    .filter((x): x is { s: string; range: NonNullable<typeof x.range> } => !!x.range)
                    const monthlyItems = priceItems.filter((x) => x.range.unit === 'aylık')
                    const oneTimeItems = priceItems.filter((x) => x.range.unit === 'tek seferlik')
                    return (
                      <div className="mt-6 bg-gradient-to-br from-blue-500/10 to-violet-500/5 border border-blue-500/20 rounded-2xl p-6">
                        <p className="text-blue-400 text-xs font-medium uppercase tracking-wider mb-3">Tahmini Fiyat Aralığı</p>
                        <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
                          {est.monthlyMax > 0 && (
                            <div>
                              <p className="text-2xl font-bold text-white">
                                {fmt(est.monthlyMin)}{est.monthlyMax !== est.monthlyMin ? `–${fmt(est.monthlyMax)}` : ''}₺
                                <span className="text-sm font-normal text-zinc-500 ml-1">/ay</span>
                              </p>
                              {monthlyItems.length > 0 && (
                                <ul className="mt-1.5 space-y-0.5">
                                  {monthlyItems.map(({ s, range }) => (
                                    <li key={s} className="text-zinc-500 text-xs">
                                      {etiket(s)}: {fmt(range.min)}{range.max !== range.min ? `–${fmt(range.max)}` : ''}₺/ay
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {est.hasAdSpendShare && (
                                <>
                                  <p className="text-zinc-500 text-xs mt-1">+ reklam bütçenizin %15&apos;i (yönetim ücretimiz)</p>
                                  <p className="text-zinc-600 text-xs mt-1.5 leading-relaxed">
                                    Örnek: {effectiveServices.includes('Google Ads') ? (effectiveServices.includes('Meta Ads') ? 'Google ve Meta’ya toplam' : 'Google’a') : 'Meta’ya (Instagram & Facebook)'} aylık 20.000₺ reklam bütçesi ayırırsanız, bizim payımız +3.000₺ olur (20.000 × %15). Bu 20.000₺ bize ödenmez — doğrudan sizin {effectiveServices.includes('Google Ads') && !effectiveServices.includes('Meta Ads') ? 'Google' : effectiveServices.includes('Google Ads') ? 'Google ve Meta' : 'Meta'} reklam hesabınızdan gider, sadece 3.000₺&apos;lik kısım bizim yönetim ücretimizdir.
                                  </p>
                                  <p className="text-zinc-600 text-xs mt-1.5 leading-relaxed">
                                    Sabit ücret, yönetim emeğimizin karşılığıdır; %15&apos;lik pay ise bütçe büyüdükçe artan iş yüküyle orantılıdır — ikisi birlikte dengeli ve şeffaf bir fiyatlandırma sağlar.
                                  </p>
                                </>
                              )}
                            </div>
                          )}
                          {est.oneTimeMax > 0 && (
                            <div>
                              <p className="text-2xl font-bold text-white">
                                {fmt(est.oneTimeMin)}{est.oneTimeMax !== est.oneTimeMin ? `–${fmt(est.oneTimeMax)}` : ''}₺
                                <span className="text-sm font-normal text-zinc-500 ml-1">tek seferlik</span>
                              </p>
                              {(oneTimeItems.length > 0 || ekTekSeferlik > 0) && (
                                <ul className="mt-1.5 space-y-0.5">
                                  {oneTimeItems.map(({ s, range }) => (
                                    <li key={s} className="text-zinc-500 text-xs">
                                      {etiket(s)}: {fmt(range.min)}{range.max !== range.min ? `–${fmt(range.max)}` : ''}₺
                                    </li>
                                  ))}
                                  {ekBolge > 0 && (
                                    <li className="text-zinc-500 text-xs">Ek bölgeler ({ekBolge} × {fmt(EK_BOLGE_UCRETI)}₺): {fmt(ekBolgeTutar)}₺</li>
                                  )}
                                  {ekUrunSayi > 0 && (
                                    <li className="text-zinc-500 text-xs">Ek ürün ({ekUrunSayi} × {fmt(ekUrunBirim)}₺, her biri 3 başlangıç kreatifi dahil): {fmt(ekUrunTutar)}₺</li>
                                  )}
                                </ul>
                              )}
                            </div>
                          )}
                        </div>
                        {/* 3 ayda bir takip toplamlara eklenmez, ayrı satırda gösterilir */}
                        {seoTakipAnahtari && pricing[seoTakipAnahtari][businessSize].unit === '3 ayda bir' && (
                          <p className="text-zinc-300 text-sm mt-4">
                            <span className="text-white font-semibold">{serviceLabels[seoTakipAnahtari]}:</span> {fmt(pricing[seoTakipAnahtari][businessSize].min)}₺ / kontrol
                          </p>
                        )}
                        {services.includes('SEO') && seoTakip === 'yok' && (
                          <p className="text-zinc-400 text-xs mt-4 leading-relaxed">
                            <span className="text-white font-semibold">Kurulumdan sonra takip önerilir:</span> her ay {fmt(pricing['SEO'][businessSize].min)}{pricing['SEO'][businessSize].max !== pricing['SEO'][businessSize].min ? `–${fmt(pricing['SEO'][businessSize].max)}` : ''}₺ ya da 3 ayda bir {fmt(pricing['SEO 3 Ay'][businessSize].min)}₺. Google ve rakipler sürekli değişir; takip, kurulumla kazanılan görünürlüğü korur.
                          </p>
                        )}
                        {etAnahtar && (
                          <p className="text-zinc-400 text-xs mt-4 leading-relaxed">
                            <span className="text-white font-semibold">E-ticaret paketi:</span> {aktifEt.sure}.
                            {ETICARET_SATIS_PAYI[etAnahtar] && ` Aylık ücrete ek olarak gerçekleşen satış başına ${ETICARET_SATIS_PAYI[etAnahtar]} pay alınır.`}
                            {' '}Reklam bütçesi pakete dahil değildir; doğrudan reklam platformuna, sizin kartınızdan ödenir.
                          </p>
                        )}
                        {est.unpriced.length > 0 && (
                          <p className="text-zinc-500 text-xs mt-4">
                            {est.unpriced.join(', ')} kapsamı projeye göre değiştiği için görüşmede netleştirilir.
                          </p>
                        )}

                        {/* Kampanyalar — seçilen hizmetlere göre */}
                        {(() => {
                          const kl = kampanyalar(effectiveServices, businessSize).slice(0, 4)
                          if (!kl.length) return null
                          return (
                            <div className="mt-5 pt-5 border-t border-white/[0.08]">
                              <p className="text-emerald-400 text-xs font-medium uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                <Gift size={13} /> Size Uygun Kampanyalar
                              </p>
                              <div className="grid sm:grid-cols-2 gap-3">
                                {kl.map((k) => (
                                  <div key={k.baslik} className="bg-emerald-500/[0.07] border border-emerald-500/25 rounded-xl p-3.5">
                                    <p className="text-white text-sm font-semibold mb-1">{k.baslik}</p>
                                    <p className="text-zinc-400 text-xs leading-relaxed">{k.detay}</p>
                                    {k.indirimli && (
                                      <p className="text-emerald-300 text-xs font-semibold mt-2">
                                        {k.baslik.startsWith('Site + SEO') ? 'Paket fiyatı' : 'İndirimli'}: {fmt(k.indirimli.min)}{k.indirimli.max !== k.indirimli.min ? `–${fmt(k.indirimli.max)}` : ''}₺{k.indirimli.birim}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                              <p className="text-zinc-500 text-[11px] mt-2.5">{KAMPANYA_KURALI}</p>
                            </div>
                          )
                        })()}

                        {/* Bu fiyata dahil olanlar — karşılığı görünür olsun */}
                        {effectiveServices.some((s) => serviceIncludes[s]) && (
                          <div className="mt-5 pt-5 border-t border-white/[0.08]">
                            <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider mb-3">Bu Ücrete Dahil Olanlar</p>
                            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                              {effectiveServices.filter((s) => serviceIncludes[s]).map((s) => (
                                <div key={s}>
                                  <p className="text-white text-xs font-semibold mb-1.5">{etiket(s)}</p>
                                  {s === 'SEO Kurulum' && (
                                    <p className="text-blue-300/90 text-xs mb-1.5 leading-relaxed">{businessSizeLabels[businessSize]} kapsamı: {KAPSAM[businessSize].sehir}, {KAPSAM[businessSize].kelime} anahtar kelime, {KAPSAM[businessSize].rakip} rakip takibi; bölgeyle yapılan aramalar (ör. “Ostim asma kat”) için {DAHIL_BOLGE[businessSize]} bölgeye kadar, her bölgede 3 ana hizmet sayfası. Ek bölge: bölge başına {fmt(EK_BOLGE_UCRETI)}₺; bir bölgede ek hizmet sayfası: {fmt(EK_HIZMET_SAYFASI)}₺. 40'tan fazla bölge için özel teklif.</p>
                                  )}
                                  {['SEO', 'SEO 3 Ay', 'SEO + Site Bakım', 'SEO + Site Bakım 3 Ay'].includes(s) && (
                                    <p className="text-blue-300/90 text-xs mb-1.5">{KAPSAM[businessSize].kelime} anahtar kelime ve {KAPSAM[businessSize].rakip} rakip takip edilir.</p>
                                  )}
                                  {(s === 'Google Ads Kurulum' || s === 'Meta Ads Kurulum') && (
                                    <p className="text-amber-400/80 text-xs mb-1.5">Tek seferlik — ilk ay için ayrıca yönetim ücreti alınmaz, yönetim ücreti 2. aydan başlar.</p>
                                  )}
                                  <ul className="space-y-1">
                                    {(s === 'Sosyal Medya' ? SOSYAL_PAKETLER[aktifPaket].icerik : serviceIncludes[s]).map((item) => (
                                      <li key={item} className="flex items-start gap-1.5 text-zinc-500 text-xs">
                                        <CheckCircle2 size={11} className="text-blue-400 mt-0.5 shrink-0" />
                                        {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <p className="text-zinc-500 text-xs mt-4">
                          Bunlar tahmini fiyatlarımızdır, kesin teklif değildir — size özel net teklif için görüşelim.
                        </p>
                      </div>
                    )
                  })()}

                  {isDone && (
                    <div className="mt-8 pt-6 border-t border-white/[0.06]">
                      <p className="text-zinc-400 text-sm mb-4">
                        Teklifinizi beğendiniz mi? Bilgilerinizi WhatsApp&apos;tan bize gönderin, ya da randevu alıp detayları konuşalım.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => { trackLead('whatsapp_hesaplayici'); window.fbq?.('track', 'Lead', { content_name: 'AI Teklif Al — WhatsApp' }) }}
                          className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-full text-sm font-semibold transition-colors"
                        >
                          <MessageCircle size={16} /> WhatsApp&apos;tan Gönder
                        </a>
                        <CalendlyButton
                          label="Randevu Al"
                          variant="primary"
                          className="justify-center"
                        />
                        <button
                          onClick={reset}
                          className="px-6 py-3.5 border border-white/10 hover:border-white/20 text-zinc-400 hover:text-white rounded-full text-sm transition-all"
                        >
                          Yeni Teklif Hesapla
                        </button>
                      </div>
                      <p className="text-zinc-500 text-xs mt-3">Ortalama 2 saat içinde dönüş yapıyoruz.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </>

        {/* Navigation */}
        {step < 5 && (
          <div className="flex items-center justify-between mt-5">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="flex items-center gap-2 text-zinc-400 hover:text-white disabled:opacity-0 disabled:pointer-events-none text-sm transition-colors"
            >
              <ChevronLeft size={16} /> Geri
            </button>

            {step < 4 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canProceed}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all"
              >
                Devam <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all"
              >
                <Sparkles size={14} /> Teklif Oluştur
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
