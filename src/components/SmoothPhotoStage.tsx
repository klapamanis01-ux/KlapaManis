'use client'
import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

// Panggung foto double-buffer yang mulus (dipakai desktop & mobile untuk pergantian foto):
// - Semua foto terkait di-preload + decode di awal ke memori browser.
// - Foto dasar (baseSrc) SELALU tampil penuh (opacity 1) — tidak ada celah kosong atau kedip meredup.
// - Foto baru (topSrc) berada di atasnya dan baru mulai fade-in setelah selesai dimuat.
// - Saat fade selesai 100%, foto dasar diganti lalu lapisan atas dibersihkan secara tak terlihat.
export default function SmoothPhotoStage({ src, allSources = [], alt, className = '', duration = 0.8, fit = 'cover', showBlurredBg = false }: {
  src: string | null
  allSources?: string[]
  alt?: string
  className?: string
  duration?: number
  fit?: 'cover' | 'contain'
  showBlurredBg?: boolean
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

  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover'

  return (
    <div className={`overflow-hidden bg-[#F5EEE2] ${className}`}>
      {/* Latar foto blur lembut berpadu krem tipis (warna lembut foto tetap terlihat, tidak jadi bidang polos) */}
      {showBlurredBg && baseSrc && (
        <>
          <img
            src={baseSrc}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-150 blur-3xl opacity-85 pointer-events-none select-none"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EE]/30 via-[#FAF6EE]/20 to-[#FAF6EE]/30 pointer-events-none" />
        </>
      )}

      {baseSrc && (
        <img
          src={baseSrc}
          alt={alt || ''}
          style={fit === 'contain' ? { filter: 'drop-shadow(0 12px 22px rgba(60, 40, 15, 0.22))' } : undefined}
          className={`absolute inset-0 w-full h-full z-10 ${fitClass}`}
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
          className={`absolute inset-0 w-full h-full z-10 ${fitClass}`}
          draggable={false}
        />
      )}
      {!baseSrc && !topSrc && (
        <div className="absolute inset-0 grid place-items-center text-[#9A8B7A] text-sm">Foto sajian</div>
      )}
    </div>
  )
}
