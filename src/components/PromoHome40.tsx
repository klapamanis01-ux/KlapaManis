'use client'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import CategoryNav from './CategoryNav'
import SmoothPhotoStage from './SmoothPhotoStage'
import { useNavMotion } from './motion/NavigationProvider'
import { EASE_LUX } from './motion/ease'

type Banner = { id: number; imageUrl: string; title: string | null }

export default function PromoHome40({ banners, galleryTransition = 'acak', galleryInterval = '3000', bgColor = '#FAF7F2' }: {
  banners: Banner[]
  galleryTransition?: string
  galleryInterval?: string
  bgColor?: string
}) {
  const { navigate, contentReady } = useNavMotion()
  const [idx, setIdx] = useState(0)
  const [tab, setTab] = useState('')
  const [paused, setPaused] = useState(false)
  // Interval minimal 2500ms agar pergantian tidak terlalu cepat/terburu-buru
  const interval = Math.max(2500, Number(galleryInterval) || 3000)

  const bannerUrls = useMemo(() => banners.map((b) => b.imageUrl).filter(Boolean), [banners])

  const go = useCallback((next: number) => {
    if (banners.length === 0) return
    setIdx(((next % banners.length) + banners.length) % banners.length)
  }, [banners.length])

  useEffect(() => {
    if (banners.length <= 1 || paused) return
    const t = setInterval(() => go(idx + 1), interval)
    return () => clearInterval(t)
  }, [banners.length, idx, interval, paused, go])

  const selectCategory = (v: string) => {
    setTab(v.toLowerCase())
    const lower = v.toLowerCase()
    if (lower === 'gallery') navigate('/home/gallery', { label: 'Gallery' })
    else if (lower === 'contact us') navigate('/home/contact', { label: 'Contact' })
    else navigate(`/home/kategori/${lower}`, { label: v })
  }

  return (
    <div className="w-full flex flex-col max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-[calc(1.5rem+env(safe-area-inset-bottom))] gap-4">
      {/* Bingkai krem tipis — ukuran luar tetap w-full h-[280px] (posisi & tinggi layout tidak berubah) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.85, delay: contentReady ? 0.08 : 0, ease: EASE_LUX }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="w-full h-[280px] sm:h-[340px] rounded-[28px] p-[6px] relative"
        style={{
          background: 'linear-gradient(145deg, #FFFEFB 0%, #F7F0E2 100%)',
          boxShadow: '0 5px 0 #E6DBC6, 0 20px 40px -22px rgba(105, 78, 38, 0.3), inset 0 1px 1px rgba(255,255,255,1)',
          border: '1px solid #EFE5D3',
        }}
      >
        <div className="w-full h-full rounded-[22px] overflow-hidden relative bg-[#EFE7D8]">
          <SmoothPhotoStage
            src={banners[idx]?.imageUrl || null}
            allSources={bannerUrls}
            alt={banners[idx]?.title || 'Gallery'}
            className="absolute inset-0"
            duration={0.85}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

          {/* Lapisan gestur swipe transparan di atas gambar — tidak menggerakkan bingkai luarnya */}
          <motion.div
            className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -450) go(idx + 1)
              else if (info.offset.x > 60 || info.velocity.x > 450) go(idx - 1)
            }}
          />

          {banners[idx]?.title && (
            <div className="absolute left-3.5 bottom-11 z-20 pointer-events-none">
              <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold text-white bg-black/35 backdrop-blur">
                {banners[idx].title}
              </span>
            </div>
          )}

          {/* Indikator dot */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 px-2.5 py-1.5 rounded-full bg-black/25 backdrop-blur-md">
            {banners.map((_, i) => (
              <button
                key={i}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => go(i)}
                aria-label={`Banner ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-[#E4B862]' : 'w-1.5 bg-white/70'}`}
              />
            ))}
          </div>

          {banners.length > 1 && (
            <>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => go(idx - 1)}
                aria-label="Foto sebelumnya"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full text-[#1E3124] text-xl grid place-items-center transition-transform duration-200 active:scale-90"
                style={{ backgroundColor: 'rgba(255,253,248,0.92)', boxShadow: '0 3px 0 rgba(216,192,154,0.9), 0 8px 16px -8px rgba(0,0,0,0.25)' }}
              >
                ‹
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => go(idx + 1)}
                aria-label="Foto berikutnya"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full text-[#1E3124] text-xl grid place-items-center transition-transform duration-200 active:scale-90"
                style={{ backgroundColor: 'rgba(255,253,248,0.92)', boxShadow: '0 3px 0 rgba(216,192,154,0.9), 0 8px 16px -8px rgba(0,0,0,0.25)' }}
              >
                ›
              </button>
            </>
          )}
        </div>
      </motion.div>

      {/* Category nav — posisi & urutan tetap sama */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.8, delay: contentReady ? 0.2 : 0, ease: EASE_LUX }}
        className="flex justify-center pt-1"
      >
        <CategoryNav active={tab} onSelect={selectCategory} bgColor={bgColor} />
      </motion.div>
    </div>
  )
}
