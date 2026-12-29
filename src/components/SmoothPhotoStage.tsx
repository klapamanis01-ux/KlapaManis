'use client'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Panggung foto double-buffer yang mulus (dipakai desktop & mobile untuk pergantian foto):
// - Semua foto terkait di-preload + decode di awal ke memori browser.
// - Foto dasar (baseSrc) SELALU tampil penuh (opacity 1) — tidak ada celah kosong atau kedip meredup.
// - Foto baru (topSrc) berada di atasnya dan baru mulai fade-in setelah selesai dimuat.
// - Saat fade selesai 100%, foto dasar diganti lalu lapisan atas dibersihkan secara tak terlihat.
export default function SmoothPhotoStage({ src, allSources = [], alt, className = '', duration = 0.8 }: {
  src: string | null
  allSources?: string[]
  alt?: string
  className?: string
  duration?: number
}) {
  const [baseSrc, setBaseSrc] = useState<string | null>(src)
  const [topSrc, setTopSrc] = useState<string | null>(null)
  const [topKey, setTopKey] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const topImgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    allSources.forEach((u) => {
      if (!u) return
      const im = new Image()
      im.decoding = 'async'
      im.src = u
      if (im.decode) im.decode().catch(() => {})
    })
  }, [allSources.join('|')])

  useEffect(() => {
    if (!src) return
    if (src === baseSrc && !topSrc) return
    setIsReady(false)
    setTopSrc(src)
    setTopKey((k) => k + 1)
  }, [src])

  useEffect(() => {
    const el = topImgRef.current
    if (topSrc && el && el.complete && el.naturalWidth > 0) {
      setIsReady(true)
    }
  }, [topSrc, topKey])

  return (
    <div className={`overflow-hidden bg-[#EFE7D8] ${className}`}>
      {baseSrc && (
        <img
          src={baseSrc}
          alt={alt || ''}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      )}
      {topSrc && (
        <motion.img
          ref={topImgRef}
          key={topKey}
          src={topSrc}
          alt={alt || ''}
          onLoad={() => setIsReady(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: isReady ? 1 : 0 }}
          transition={{ duration, ease: [0.4, 0, 0.2, 1] }}
          onAnimationComplete={() => {
            if (isReady) {
              setBaseSrc(topSrc)
              setTopSrc(null)
            }
          }}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      )}
      {!baseSrc && !topSrc && (
        <div className="absolute inset-0 grid place-items-center text-[#9A8B7A] text-sm">Foto sajian</div>
      )}
    </div>
  )
}
