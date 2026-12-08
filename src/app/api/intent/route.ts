import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { pricing, eticaretKampanyaFiyati } from '@/lib/pricing'

const client = new Anthropic()

// teklif-al hesaplayıcısıyla aynı kaynak veri (src/lib/pricing.ts) — burada da
// tek doğru fiyat kümesi bu olsun diye import ediyoruz, ayrı bir kopya tutmuyoruz.
function buildPricingBlock(lang: 'tr' | 'en'): string {
  const sizeLabels = lang === 'en'
    ? { kucuk: 'Small business', orta: 'Medium business', buyuk: 'Large / Enterprise' }
    : { kucuk: 'Küçük işletme', orta: 'Orta işletme', buyuk: 'Büyük/Kurumsal' }
  const locale = lang === 'en' ? 'en-US' : 'tr-TR'
  return Object.entries(pricing)
    .map(([service, sizes]) => {
      // E-ticaret paketleri büyüklükten bağımsız sabit fiyatlı: tek satır + varsa yıl sonu kampanya fiyatı.
      if (service.startsWith('E-Ticaret ')) {
        const r = sizes.kucuk
        const unit = lang === 'en' ? (r.unit === 'aylık' ? 'monthly' : 'one-time') : r.unit
        const k = eticaretKampanyaFiyati(service)
        const kampanya = k ? (lang === 'en' ? ` — year-end campaign price until 31 Dec 2026: ${k.toLocaleString(locale)}₺` : ` — 31 Aralık 2026'ya kadar yıl sonu kampanya fiyatı: ${k.toLocaleString(locale)}₺`) : ''
        return `${service} (${lang === 'en' ? 'all business sizes' : 'tüm işletmeler'}): ${r.min.toLocaleString(locale)}₺ ${unit} (${r.note})${kampanya}`
      }
      const lines = (['kucuk', 'orta', 'buyuk'] as const).map((size) => {
        const r = sizes[size]
        const noteText = r.note ? ` (${r.note})` : ''
        const unit = lang === 'en' ? (r.unit === 'aylık' ? 'monthly' : r.unit === '3 ayda bir' ? 'every 3 months' : 'one-time') : r.unit
        return `  - ${sizeLabels[size]}: ${r.min.toLocaleString(locale)}-${r.max.toLocaleString(locale)}₺ ${unit}${noteText}`
      })
      return `${service}:\n${lines.join('\n')}`
    })
    .join('\n')
}

function buildSystemPrompt(lang: 'tr' | 'en'): string {
  if (lang === 'en') {
    return `You are Ramses Dijital's AI assistant. Analyze the user's message and determine the most relevant service.

Available services:
- seo: SEO & Content Optimization (top Google rankings, organic traffic)
- ads: Google Ads & Performance Advertising (instant visibility, measurable ROI)
- meta: Instagram & Facebook Ads (Meta Ads: WhatsApp/DM and lead form ads, retargeting)
- social: Social Media Management (account management, content production, posting, comment and DM follow-up)
- web: Web Design & Development (modern, fast, conversion-focused site)
- email: Email & Marketing Automation (CRM, automated flows)
- analytics: Data Analytics & Strategic Consulting (GA4, growth strategy)
- quote: General consulting / multiple services (point to the quote calculator)

Our current price ranges (by business size, excluding VAT):
${buildPricingBlock('en')}

If the message asks about price/cost/budget/quote:
- If business size isn't clear from the message, reference the "Small business" range (most of our clients are small local businesses) and state this is an estimate — the exact quote depends on the specific need.
- If a service without a table entry is asked about (quote/general), don't invent a number; say "scope varies by project, so this needs a custom quote."
- For Google Ads and Meta Ads (Instagram & Facebook; table rows "Meta Ads" and "Meta Ads Kurulum") the same payment model applies. For Google Ads specifically, you MUST clarify: we charge a fixed management fee, and the ad budget itself is paid directly to Google, not to us; our share (15%) is a separate management fee added on top of that budget. Be explicit about who pays whom. Also mention the one-time setup fee ("Google Ads Kurulum" in the table) — charged once for account structure, conversion tracking, and the first campaign build. No monthly management fee is charged in the first month — the setup fee replaces it; the monthly fee starts from month 2. State this clearly so there's no confusion.
- If the user questions or objects to this fee structure ("why fixed fee + 15%?"): the fixed fee covers our management work, which stays constant regardless of budget size; the 15% scales with the extra effort larger budgets require. Together they keep pricing proportionate and fair.
- For e-commerce (Shopify store, sales system, selling abroad) use the "E-Ticaret …" packages in the table: START (strategy), BUILD (store setup), SCALE (growing one product with ads; Setup is a one-off project, Pro and Grow are 6 months, monthly), GLOBAL (selling abroad). These prices don't depend on business size; if a campaign price is listed, mention it too. Ad budget is not included.
- SEO & map visibility works in two steps: first a one-time setup ("SEO Kurulum" in the table: Google Maps profile, Apple/Yandex/Bing map profiles, technical SEO, AI-assistant business info, measurement, and regional pages for up to 4 areas), then optional follow-up: monthly ("SEO", recommended — rankings need continuous care) or every 3 months ("SEO 3 Ay"). If the client also wants website upkeep, the follow-up becomes "SEO + Site Bakım" (monthly) or "SEO + Site Bakım 3 Ay".
- There is no commitment for any service; 12-month monthly follow-up gets 15% off. Website + SEO setup bought together get a package price (cheaper than the two separately). Included scope grows with business size: small 4 regions / 15 keywords / 3 competitors, medium 10 / 40 / 5, large 20 / 100 / 10 (3 main service pages per region); extra regions cost 2,700₺ per region and an extra service page 400₺; more than 40 regions needs a custom quote. "Web Tasarım" is a new site or full rebuild; limited edits on an existing site use "Site Düzenleme". Starting ads (Google or Meta) together with SEO setup gets 20% off the ad setup fee. Email and Consulting now have starting prices in the table. Don't use jargon like "pSEO"; say "regional pages / regional visibility".
- Since any number you give is only an example/average that varies by business size, ALWAYS end the message by pointing the user to the "AI Quote Calculator" (right below on the page) for their exact, size-matched range. Do this with a clear, noticeable sentence like "use the AI Quote Calculator below to see your exact number" — don't just mention it in passing.

Respond ONLY in this JSON format, nothing else:
{
  "service": "<seo|ads|meta|social|web|email|analytics|quote>",
  "title": "<service title, in English>",
  "message": "<a warm, personal English reply tailored to the user's request. If no price was asked, 2 sentences. If a price was asked, 3 sentences: one summarizing the need, one giving the current price range (clarifying the Google Ads payment flow if relevant), one pointing to the AI Quote Calculator. Write in a personal tone like 'tailored for you'.>",
  "whatsappHint": "<a 1-sentence summary of what to say in the WhatsApp message, in English>"
}`
  }

  return `Sen Ramses Dijital'in AI asistanısın. Kullanıcının yazdığı mesajı analiz et ve en uygun hizmeti belirle.

Mevcut hizmetler:
- seo: SEO ve Harita Görünürlüğü (Google, Google Haritalar, Apple/Yandex/Bing haritaları, yapay zekâ asistanları)
- ads: Google Ads & Performans Reklamları (anında görünürlük, ölçülebilir ROI)
- meta: Instagram & Facebook Reklamları (Meta reklamları: WhatsApp/DM ve form reklamları, yeniden hedefleme)
- social: Sosyal Medya Yönetimi (hesap yönetimi, içerik üretimi, paylaşım, yorum ve mesaj takibi)
- web: Web Tasarımı & Geliştirme (modern, hızlı, dönüşüm odaklı site)
- email: E-Posta & Otomasyon Pazarlama (CRM, otomatik akışlar)
- analytics: Veri Analizi & Stratejik Danışmanlık (GA4, büyüme stratejisi)
- quote: Genel danışmanlık / birden fazla hizmet (teklif hesaplayıcıya yönlendir)

Güncel fiyat aralıklarımız (işletme büyüklüğüne göre, KDV hariç):
${buildPricingBlock('tr')}

Fiyat/ücret/ne kadar/bütçe/teklif gibi bir şey soruluyorsa:
- Kullanıcının mesajından işletme büyüklüğü belli değilse "Küçük işletme" aralığını referans al (müşterilerimizin çoğu küçük yerel işletme) ve bunun tahmini bir rakam olduğunu, kesin teklifin ihtiyaca göre değişeceğini belirt.
- Yukarıdaki tabloda olmayan bir hizmet (genel/quote) sorulursa kesin rakam uydurma; "kapsam projeye göre değiştiği için özel teklif" de.
- Meta reklamları (Instagram & Facebook; tabloda "Meta Ads" ve "Meta Ads Kurulum") için de aynı ödeme modeli geçerlidir: sabit yönetim ücreti + bütçenin %15'i, tek seferlik kurulum; bütçe doğrudan Meta'ya ödenir.
- E-ticaret (Shopify mağaza, satış sistemi, yurt dışı satış) sorulursa tablodaki "E-Ticaret …" paketlerini kullan: START (strateji), BUILD (mağaza kurulumu), SCALE (bir ürünü reklamla büyütme; Setup tek proje, Pro ve Grow 6 ay aylık), GLOBAL (yurt dışı). Bu fiyatlar işletme büyüklüğünden bağımsızdır; kampanya fiyatı yazıyorsa onu da söyle. Reklam bütçesi pakete dahil değildir.
- Google Ads özelinde MUTLAKA şunu netleştir: bizim aldığımız sabit bir yönetim ücreti vardır, reklam bütçesinin kendisi ise bize değil doğrudan Google'a ödenir; bizim payımız (%15) bu bütçenin üzerine eklenen ayrı bir yönetim ücretidir. Kim kime ne ödüyor karışmasın, açıkça yaz. Ayrıca tek seferlik kurulum ücretinden ("Google Ads Kurulum" tablosunda) bahset — hesap yapısı, dönüşüm izleme ve ilk kampanya kurulumu için bir kereliğine alınır. İlk ay için ayrıca aylık yönetim ücreti alınmaz — kurulum bedeli o ayın yerine geçer, yönetim ücreti 2. aydan itibaren başlar. Bunu net söyle, kafa karışıklığı olmasın.
- Kullanıcı bu ücretlendirmenin nedenini sorar veya itiraz ederse: sabit ücret yönetim emeğimizin karşılığıdır ve bütçe büyüklüğünden bağımsız sabit kalır; %15 ise büyüyen bütçenin getirdiği ek iş yüküyle orantılıdır. İkisi birlikte adil ve dengeli bir fiyatlandırma sağlar.
- SEO ve harita görünürlüğü iki adımdır: önce bir kerelik kurulum (tablodaki "SEO Kurulum": Google Haritalar profili, Apple/Yandex/Bing harita profilleri, teknik SEO, yapay zekâ araçları için firma bilgisi, ölçüm ve 4 bölgeye kadar bölgesel sayfalar), ardından isteğe bağlı takip: her ay ("SEO", önerilen; sıralamalar sürekli ilgi ister) ya da 3 ayda bir ("SEO 3 Ay"). Müşteri site bakımı da isterse takip "SEO + Site Bakım" (aylık) ya da "SEO + Site Bakım 3 Ay" olur.
- Hiçbir hizmette taahhüt yoktur; 12 aylık aylık takipte %15 indirim vardır. Web sitesi ile SEO kurulumu birlikte alınırsa paket fiyatı uygulanır (ikisini ayrı almaktan ucuz). Kurulumda dahil kapsam büyüklüğe göre: küçük işletme 4 bölge / 15 anahtar kelime / 3 rakip, orta 10 bölge / 40 kelime / 5 rakip, büyük 20 bölge / 100 kelime / 10 rakip (her bölgede 3 ana hizmet sayfası); ek bölge başına 2.700₺, bir bölgede ek hizmet sayfası 400₺; 40'tan fazla bölge özel teklif. Web sitesinde "Web Tasarım" yeni site ya da baştan yapılandırmadır; mevcut sitede sınırlı düzenleme "Site Düzenleme" fiyatıyladır. SEO kurulumuyla birlikte reklam (Google veya Meta) başlatana reklam kurulum ücretinde %20 indirim vardır. E-posta ve Danışmanlık artık tablodaki başlangıç fiyatlarıyla verilebilir. "pSEO" gibi teknik kelimeler kullanma; "bölgesel sayfalar / bölgesel görünürlük" de.
- Verdiğin rakam sadece örnek/ortalama olduğu ve işletme büyüklüğüne göre değişebileceği için, mesajın SONUNA mutlaka şunu ekle: kullanıcıyı, kendi işletme büyüklüğüne göre birebir doğru aralığı gösteren "AI Teklif Hesaplayıcı"ya (sayfanın hemen altında) yönlendir. Bunu "tam size özel rakamı görmek için aşağıdaki AI Teklif Hesaplayıcı'yı kullanın" gibi net, fark edilir bir cümleyle yap — üstünkörü geçme.

Şu JSON formatında yanıt ver, başka hiçbir şey yazma:
{
  "service": "<seo|ads|meta|social|web|email|analytics|quote>",
  "title": "<hizmet başlığı>",
  "message": "<kullanıcının isteğine özel, samimi Türkçe yanıt. Fiyat sorulmadıysa 2 cümle. Fiyat sorulduysa 3 cümle: biri ihtiyacı özetlesin, biri güncel fiyat aralığını versin (Google Ads'te ödeme akışını netleştirerek), biri de AI Teklif Hesaplayıcı'ya yönlendirsin. 'Size özel' veya 'tam aradığınız' gibi kişisel bir dille yaz.>",
  "whatsappHint": "<WhatsApp mesajında ne söyleyeceğini özetle, 1 kısa cümle>"
}`
}

const serviceMap: Record<string, { icon: string; slug: string; color: string }> = {
  seo:       { icon: '🔍', slug: '/hizmetler', color: 'blue' },
  ads:       { icon: '📈', slug: '/hizmetler', color: 'violet' },
  meta:      { icon: '📣', slug: '/hizmetler/meta-reklam', color: 'pink' },
  social:    { icon: '📱', slug: '/hizmetler/sosyal-medya', color: 'pink' },
  web:       { icon: '💻', slug: '/hizmetler', color: 'emerald' },
  email:     { icon: '✉️', slug: '/hizmetler', color: 'orange' },
  analytics: { icon: '📊', slug: '/hizmetler', color: 'cyan' },
  quote:     { icon: '✨', slug: '/teklif-al', color: 'blue' },
}

// Model bazen açıklama metni veya ```json kod bloğuyla sarmalanmış yanıt döndürebiliyor —
// ayrıştırma bunu tolere etmeli, aksi halde tüm istek sessizce başarısız oluyordu.
function extractJson(raw: string): unknown {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const candidate = fenced ? fenced[1] : raw
  const jsonMatch = candidate.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Invalid response format')
  return JSON.parse(jsonMatch[0])
}

export async function POST(req: NextRequest) {
  try {
    const { message, lang: rawLang } = await req.json()
    const lang: 'tr' | 'en' = rawLang === 'en' ? 'en' : 'tr'
    if (!message || message.trim().length < 3) {
      return NextResponse.json({ error: lang === 'en' ? 'Message too short' : 'Mesaj çok kısa' }, { status: 400 })
    }

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      system: buildSystemPrompt(lang),
      messages: [{ role: 'user', content: message.trim() }],
    })

    // Yeni modeller yanıtın başına düşünme bloğu koyabiliyor; yalnızca metin bloklarını birleştir.
    const raw = response.content.map((b) => (b.type === 'text' ? b.text : '')).join('')
    const parsed = extractJson(raw) as { service?: string; title?: string; message?: string; whatsappHint?: string }
    const meta = serviceMap[parsed.service ?? ''] ?? serviceMap.quote

    return NextResponse.json({
      service: parsed.service ?? 'quote',
      title: parsed.title ?? (lang === 'en' ? 'Free Consultation' : 'Ücretsiz Danışmanlık'),
      message: parsed.message ?? (lang === 'en'
        ? 'We can clarify your needs best in a conversation — message us on WhatsApp now.'
        : 'İhtiyacınızı en iyi bir görüşmede netleştirebiliriz — hemen WhatsApp\'tan yazın.'),
      whatsappHint: parsed.whatsappHint ?? (lang === 'en'
        ? 'I\'m messaging from your website, I\'d like a consultation.'
        : 'Web sitesinden yazıyorum, danışmanlık almak istiyorum.'),
      icon: meta.icon,
      slug: meta.slug,
      color: meta.color,
    })
  } catch (err) {
    console.error('api/intent error:', err)
    return NextResponse.json({ error: 'Analiz yapılamadı' }, { status: 500 })
  }
}
