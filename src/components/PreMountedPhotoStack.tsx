'use client'
import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'

// Panggung foto "pre-mounted stack" — semua elemen <img> dibuat SEKALI saat mount dan tidak pernah
// di-unmount atau dibuat ulang saat berpindah menu.
// Transisi hanya mengubah opacity wrapper (pure GPU compositing) — tanpa decode ulang DOM, tanpa filter pada layer beranimasi.
export default function PreMountedPhotoStack({ src, allSources, alt, duration = 0.75 }: {
  src: string | null
  allSources: string[]
  alt?: string
  duration?: number
}) {
  const sources = useMemo(() => {
    const list = Array.from(new Set(allSources.filter(Boolean)))
    if (src && !list.includes(src)) list.push(src)
    return list
  }, [allSources, src])

  // Pastikan semua bitmap ter-decode ke memori/GPU saat halaman baru dibuka
  useEffect(() => {
    sources.forEach((u) => {
      const im = new Image()
      im.decoding = 'sync'
      im.src = u
      if (im.decode) im.decode().catch(() => {})
    })
  }, [sources])

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#F4EDE0]">
      {/* Latar ambient blur: hanya tampil di <1024px (tablet portrait).
          Blur diletakkan pada <img> statis di dalam wrapper; yang berubah hanya opacity wrapper luar. */}
      {sources.map((u) => {
        const isActive = u === src
        return (
          <motion.div
            key={`bg-${u}`}
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration, ease: 'easeInOut' }}
            className="absolute inset-0 hidden max-[1023px]:block pointer-events-none select-none z-0"
          >
            <img
              src={u}
              alt=""
              className="w-full h-full object-cover scale-150 blur-2xl opacity-65"
              draggable={false}
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-[#FAF6EE]/30" />
          </motion.div>
        )
      })}

      {/* Lapisan foto utama: object-fit responsif murni CSS (cover di >=1024px, contain di <1024px),
          elemen tidak pernah dibuat ulang — hanya opacity wrapper yang bergerak */}
      {sources.map((u) => {
        const isActive = u === src
        return (
          <motion.div
            key={`fg-${u}`}
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration, ease: 'easeInOut' }}
            className="absolute inset-0 will-change-[opacity]"
            style={{ zIndex: isActive ? 10 : 5 }}
          >
            <img
              src={u}
              alt={isActive ? alt || '' : ''}
              aria-hidden={!isActive}
              className="w-full h-full object-cover max-[1023px]:object-contain"
              draggable={false}
              loading="eager"
              decoding="async"
            />
          </motion.div>
        )
      })}

      {sources.length === 0 && (
        <div className="absolute inset-0 grid place-items-center text-[#9A8B7A] text-sm">Foto sajian</div>
      )}
    </div>
  )
}
