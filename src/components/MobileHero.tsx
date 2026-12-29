'use client'
import { motion } from 'framer-motion'
import { EASE_LUX } from './motion/ease'

// Tinggi & posisi hero tetap mengikuti props (layout tidak berubah).
// Opsi overlay judul/tagline ditempatkan di area foto yang kosong, di atas posisi lembar krem.
export default function MobileHero({ heroImage, heightClass = 'h-[46svh]', title = '', subtitle = '' }: {
  heroImage: string
  heightClass?: string
  title?: string
  subtitle?: string
}) {
  return (
    <section className={`absolute top-0 left-0 right-0 ${heightClass} overflow-hidden bg-[#1E3124]`}>
      {heroImage && (
        <motion.img
          src={heroImage}
          alt={title || 'Hero'}
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_LUX }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/15 pointer-events-none" />

      {(title || subtitle) && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_LUX }}
          style={{ bottom: '22%' }}
          className="absolute left-5 right-5 pointer-events-none"
        >
          {title && (
            <div className="font-serif font-bold text-white leading-tight tracking-tight" style={{ fontSize: '32px', textShadow: '0 2px 16px rgba(0,0,0,0.35)' }}>
              {title}
            </div>
          )}
          {subtitle && (
            <div className="font-serif italic text-[16px] mt-1 leading-snug" style={{ color: '#F3D8A4', textShadow: '0 1px 10px rgba(0,0,0,0.4)' }}>
              {subtitle}
            </div>
          )}
          <div className="mt-2.5 h-[2px] w-12 rounded-full bg-[#E4B862]/90" />
        </motion.div>
      )}
    </section>
  )
}
