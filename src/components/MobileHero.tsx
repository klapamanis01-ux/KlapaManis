'use client'
import { motion } from 'framer-motion'
import { EASE_LUX } from './motion/ease'

export default function MobileHero({ heroImage, heightClass = 'h-[46svh]' }: { heroImage: string; heightClass?: string }) {
  return (
    <section className={`absolute top-0 left-0 right-0 ${heightClass} overflow-hidden bg-[#1E3124]`}>
      {heroImage && (
        <motion.img
          src={heroImage}
          alt="Hero"
          initial={{ scale: 1.22 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE_LUX }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1E3124]/40 via-transparent to-black/15 pointer-events-none" />
    </section>
  )
}
