'use client'
import { motion } from 'framer-motion'
import { EASE_LUX } from './motion/ease'

// Hero foto murni tanpa caption/overlay tambahan — tampilkan gambar asli dari setting.
export default function MobileHero({ heroImage, heightClass = 'h-[46svh]' }: { heroImage: string; heightClass?: string }) {
  return (
    <section className={`absolute top-0 left-0 right-0 ${heightClass} overflow-hidden bg-[#1E3124]`}>
      {heroImage && (
        <motion.img
          src={heroImage}
          alt="Hero"
          initial={{ scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_LUX }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </section>
  )
}
