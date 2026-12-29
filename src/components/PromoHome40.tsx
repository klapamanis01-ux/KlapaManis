'use client'
import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CategoryNav from './CategoryNav'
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
  const [dir, setDir] = useState(1)
  const [tab, setTab] = useState('')
  const [paused, setPaused] = useState(false)
  const interval = Math.max(1500, Number(galleryInterval) || 3000)

  const go = useCallback((next: number, direction = 1) => {
    if (banners.length === 0) return
    setDir(direction)
    setIdx(((next % banners.length) + banners.length) % banners.length)
  }, [banners.length])

  useEffect(() => {
    if (banners.length <= 1 || paused) return
    const t = setInterval(() => go(idx + 1, 1), interval)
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
      {/* Slider dengan crossfade, Ken Burns & swipe */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={contentReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 36, scale: 0.97 }}
        transition={{ duration: 1.5, delay: contentReady ? 0.15 : 0, ease: EASE_LUX }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="w-full h-[280px] sm:h-[340px] rounded-[26px] overflow-hidden bg-[#1E3124] relative group shadow-[0_18px_44px_rgba(30,49,36,0.28)] ring-1 ring-black/5"
      >
        {banners.length > 0 ? (
          <>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={banners[idx]?.id || idx}
                custom={dir}
                className="absolute inset-0 overflow-hidden cursor-grab active:cursor-grabbing"
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80, scale: 1.05 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 1.1, ease: EASE_LUX }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55 || info.velocity.x < -450) go(idx + 1, 1)
                  else if (info.offset.x > 55 || info.velocity.x > 450) go(idx - 1, -1)
                }}
              >
                <motion.img
                  src={banners[idx].imageUrl}
                  alt={banners[idx].title || 'Gallery'}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: paused ? 1.06 : 1 }}
                  transition={{ duration: interval / 1000 + 3.5, ease: 'linear' }}
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {banners[idx]?.title && (
              <div className="absolute left-4 bottom-11 z-10 pointer-events-none">
                <span className="inline-block rounded-full bg-black/40 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
                  {banners[idx].title}
                </span>
              </div>
            )}

            {/* Indikator dot + progress */}
            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/25 backdrop-blur-md px-2.5 py-1.5 rounded-full">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i, i > idx ? 1 : -1)}
                  aria-label={`Banner ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-[#E4B862]' : 'w-1.5 bg-white/60 hover:bg-white'}`}
                />
              ))}
            </div>

            {banners.length > 1 && (
              <>
                <button
                  onClick={() => go(idx - 1, -1)}
                  aria-label="Sebelumnya"
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/35 hover:bg-black/65 backdrop-blur text-white rounded-full w-9 h-9 grid place-items-center z-10 text-lg transition-all hover:scale-110 active:scale-95 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  ‹
                </button>
                <button
                  onClick={() => go(idx + 1, 1)}
                  aria-label="Berikutnya"
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/35 hover:bg-black/65 backdrop-blur text-white rounded-full w-9 h-9 grid place-items-center z-10 text-lg transition-all hover:scale-110 active:scale-95 opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                >
                  ›
                </button>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full grid place-items-center text-white/60 text-sm p-4 text-center">
            Gallery slider — tambah beberapa foto di /home/setting/gallery
          </div>
        )}
      </motion.div>

      {/* Category nav */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 1.4, delay: contentReady ? 0.45 : 0, ease: EASE_LUX }}
        className="flex justify-center pt-1"
      >
        <CategoryNav active={tab} onSelect={selectCategory} bgColor={bgColor} />
      </motion.div>
    </div>
  )
}
