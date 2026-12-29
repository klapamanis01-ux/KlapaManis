'use client'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_LUX } from './motion/ease'

type Data = { title: string; image: string | null; images?: string[]; desc?: string | null; price?: string | null }

export default function DetailModal({ data, onClose, imageOnly = false }: {
  data: Data | null
  onClose: () => void
  imageOnly?: boolean
}) {
  const [imgIdx, setImgIdx] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [dir, setDir] = useState(1)

  const allImages = data ? [data.image, ...(data.images || [])].filter(Boolean) as string[] : []
  const currentImg = allImages[imgIdx] || data?.image

  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { setImgIdx(0); setDir(1) }, [data?.title])

  useEffect(() => {
    if (!data) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && allImages.length > 1) {
        setDir(1)
        setImgIdx((i) => (i + 1) % allImages.length)
      }
      if (e.key === 'ArrowLeft' && allImages.length > 1) {
        setDir(-1)
        setImgIdx((i) => (i - 1 + allImages.length) % allImages.length)
      }
    }
    document.addEventListener('keydown', handler)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = prevOverflow
    }
  }, [data, onClose, allImages.length])

  if (!mounted) return null

  const goPrev = () => { setDir(-1); setImgIdx((i) => (i > 0 ? i - 1 : allImages.length - 1)) }
  const goNext = () => { setDir(1); setImgIdx((i) => (i < allImages.length - 1 ? i + 1 : 0)) }

  return createPortal(
    <AnimatePresence>
      {data && (
        <div
          className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center sm:p-6"
          style={{ pointerEvents: 'auto' }}
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop blur + fade */}
          <motion.div
            className="absolute inset-0 bg-[#0B150E]/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            onClick={onClose}
          />

          {/* Panel spring (bottom sheet di HP, modal tengah di desktop) */}
          <motion.div
            className={
              imageOnly
                ? 'relative z-10 w-full sm:max-w-2xl rounded-t-[28px] sm:rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] bg-[#111A13] border-t sm:border border-white/10'
                : 'relative z-10 w-full max-w-[100vw] sm:max-w-lg rounded-t-[28px] sm:rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.45)] bg-[#FAF6EE] border-t sm:border border-[#E7D9B8]'
            }
            initial={{ opacity: 0, y: 110, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.96, transition: { duration: 0.4, ease: EASE_LUX } }}
            transition={{ type: 'spring', stiffness: 190, damping: 26, mass: 1.05 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 700) onClose()
            }}
          >
            {/* Handle geser di HP */}
            <div className="sm:hidden absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-11 h-1.5 rounded-full bg-white/50 backdrop-blur pointer-events-none" />

            <div className="relative overflow-hidden bg-black/10">
              <div className={imageOnly ? 'relative w-full h-[72svh] sm:h-[72vh]' : 'relative w-full h-60 sm:h-72'}>
                <AnimatePresence initial={false} custom={dir}>
                  {currentImg ? (
                    <motion.img
                      key={currentImg + imgIdx}
                      src={currentImg}
                      alt={data.title}
                      custom={dir}
                      className="absolute inset-0 w-full h-full object-cover"
                      variants={{
                        enter: (d: number) => ({ opacity: 0, x: d > 0 ? 50 : -50, scale: 1.04 }),
                        center: { opacity: 1, x: 0, scale: 1 },
                        exit: (d: number) => ({ opacity: 0, x: d > 0 ? -50 : 50, scale: 0.98 }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.65, ease: EASE_LUX }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.2}
                      onDragEnd={(_, info) => {
                        if (allImages.length <= 1) return
                        if (info.offset.x < -55) goNext()
                        else if (info.offset.x > 55) goPrev()
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#EFE7D3] grid place-items-center text-stone-400 text-sm">No image</div>
                  )}
                </AnimatePresence>
              </div>

              {allImages.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/70 backdrop-blur text-white rounded-full w-9 h-9 grid place-items-center z-10 transition-all hover:scale-105 active:scale-95"
                  >
                    ‹
                  </button>
                  <button
                    onClick={goNext}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/45 hover:bg-black/70 backdrop-blur text-white rounded-full w-9 h-9 grid place-items-center z-10 transition-all hover:scale-105 active:scale-95"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/30 backdrop-blur px-2.5 py-1.5 rounded-full">
                    {allImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setDir(i > imgIdx ? 1 : -1); setImgIdx(i) }}
                        aria-label={`Foto ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === imgIdx ? 'w-5 bg-[#E4B862]' : 'w-1.5 bg-white/60 hover:bg-white'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {!imageOnly && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.7, ease: EASE_LUX }}
                className="px-5 py-4 pb-7 sm:pb-5"
              >
                <div className="font-serif-brand text-xl sm:text-2xl font-bold text-[#1E3124] leading-snug">{data.title}</div>
                {data.price && (
                  <div className="mt-1.5 text-sm font-extrabold text-[#B98234]">{data.price}</div>
                )}
                {data.desc && <div className="mt-2 text-sm text-[#5B564C] leading-relaxed">{data.desc}</div>}
              </motion.div>
            )}

            <button
              onClick={onClose}
              aria-label="Tutup"
              className="absolute top-3 right-3 bg-black/45 hover:bg-black/70 hover:rotate-90 text-white rounded-full w-9 h-9 grid place-items-center text-xl leading-none z-20 backdrop-blur transition-all duration-300"
            >
              ×
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
