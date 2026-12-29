'use client'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import type { SearchItem } from './OneScreenShell'
import type { UiLabels } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

export default function MenuSearchOverlay({ items, onClose, ui }: {
  items: SearchItem[]
  onClose: () => void
  ui: UiLabels
}) {
  const { navigate } = useNavMotion()
  const [q, setQ] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', h)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const f = q.trim().toLowerCase()
  const filtered = (f ? items.filter((it) => `${it.nama} ${it.kategori}`.toLowerCase().includes(f)) : items).slice(0, 12)

  const go = (it: SearchItem) => {
    onClose()
    const slug = it.kategori.toLowerCase()
    const label = slug.charAt(0).toUpperCase() + slug.slice(1)
    navigate(`/home/kategori/${slug}`, { label })
  }

  if (!mounted) return null

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[115] flex items-start justify-center pt-16 sm:pt-24 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{ backgroundColor: 'rgba(13, 20, 16, 0.65)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-3xl p-5 shadow-[0_32px_80px_rgba(0,0,0,0.45)] border border-[#E7D9B8]"
        style={{ backgroundColor: '#FAF6EE' }}
        initial={{ opacity: 0, y: -40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -28, scale: 0.96, transition: { duration: 0.35, ease: EASE_LUX } }}
        transition={{ type: 'spring', stiffness: 200, damping: 26, mass: 1.05 }}
      >
          <div className="flex items-center gap-3 border-b-2 pb-3" style={{ borderColor: '#E8E0C8' }}>
            <motion.svg
              className="w-5 h-5 shrink-0"
              viewBox="0 0 20 20"
              fill="#B98A2F"
              animate={q ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </motion.svg>
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={ui.searchPh}
              className="w-full bg-transparent text-[#1E3124] placeholder:text-[#9A8B7A] focus:outline-none text-base"
            />
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full grid place-items-center text-[#9A8B7A] hover:text-[#1E3124] hover:bg-black/5 transition-colors text-xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="mt-3 max-h-[55vh] overflow-y-auto thin-gold-scroll space-y-1 pr-1">
            {filtered.length === 0 && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 text-center text-sm text-[#9A8B7A]"
              >
                {ui.noResult}
              </motion.p>
            )}
            {filtered.map((it, i) => {
              const hasDisc = Number(it.diskon) > 0
              const finalPrice = hasDisc ? Math.round(it.harga * (1 - Number(it.diskon) / 100)) : it.harga
              return (
                <motion.button
                  layout
                  key={it.id}
                  onClick={() => go(it)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + Math.min(i, 8) * 0.06, duration: 0.6, ease: EASE_LUX }}
                  whileHover={{ x: 4 }}
                  className="w-full flex items-center gap-3 p-2 text-left hover:bg-[#EFE7D3]/70 rounded-xl transition-colors group"
                >
                  {(it.desktopPhotoUrl || it.photoUrl) ? (
                    <img src={(it.desktopPhotoUrl || it.photoUrl) as string} alt={it.nama} className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm" loading="lazy" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-stone-200 grid place-items-center text-[9px] text-stone-400 shrink-0">No img</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-[#1E3124] truncate group-hover:text-[#B98234] transition-colors">{it.nama}</div>
                    <div className="text-[11px] text-[#9A8B7A] font-medium">{it.kategori}</div>
                  </div>
                  {Number(it.harga) !== 0 && (
                    <div className="text-xs font-extrabold text-[#1E3124]">Rp {finalPrice.toLocaleString('id-ID')}</div>
                  )}
                  <span className="text-[#B98A2F] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">→</span>
                </motion.button>
              )
            })}
          </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}
