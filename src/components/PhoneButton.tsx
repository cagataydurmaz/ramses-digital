'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'

// Masaüstünde üç düğme sağ altta tek sütunda durur (30 Kasım 2026): altta WhatsApp, ortada asistan, üstte arama.
// Etiketler yalnızca CSS ile (opacity/transform); asistan etiketi hep görünür, diğerleri üzerine gelince.
export default function PhoneButton() {
  const en = usePathname() === '/en'
  return (
    <motion.a
      href="tel:+905355601936"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="group hidden md:flex fixed bottom-[160px] right-6 z-40 w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/30 transition-colors"
      aria-label={en ? 'Call now' : 'Hemen ara'}
    >
      <Phone size={24} className="text-white fill-white" />
      <span aria-hidden className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white border border-slate-200 text-[#0f1b2d] text-xs font-semibold px-3 py-1.5 shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-[opacity,transform] duration-200">{en ? 'Call now' : 'Hemen arayın'}</span>
    </motion.a>
  )
}
