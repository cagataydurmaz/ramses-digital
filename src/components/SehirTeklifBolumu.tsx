import TeklifAlCalculator from '@/components/TeklifAlCalculator'
import SehirTeklifCerceve from '@/components/SehirTeklifCerceve'

// Şehir sayfalarında açık fiyat tablosu yerine AI teklif hesaplayıcı: ziyaretçi
// kendi işletmesine göre tahmini teklifi görür, iletişime geçmeye yönlendirilir.
export default function SehirTeklifBolumu({ place }: { place: string }) {
  return (
    <SehirTeklifCerceve place={place}>
      <TeklifAlCalculator />
    </SehirTeklifCerceve>
  )
}
