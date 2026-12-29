'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DetailModal from '../DetailModal'
import LightHeader from './LightHeader'
import type { SearchItem } from './OneScreenShell'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

export type GalleryPhoto = { id: number; imageUrl: string; title: string | null; deskripsi: string | null }

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_LUX } },
}

export default function GalleryLight({ brandTitle, brandSub, brandTagline, bg, eyebrow, title1, title2, titleFallback, description, items, location, searchItems, reservasiHref, ui, fonts, coverPhotoProp, logoUrl }: {
  brandTitle: string
  brandSub: string
  brandTagline: string
  bg: string
  eyebrow: string
  title1: string
  title2: string
  titleFallback: string
  description: string
  items: GalleryPhoto[]
  location: string
  searchItems: SearchItem[]
  reservasiHref: string
  ui: UiLabels
  fonts: DesktopFonts
  coverPhotoProp?: string
  logoUrl: string
}) {
  const { contentReady } = useNavMotion()
  const [zoom, setZoom] = useState<GalleryPhoto | null>(null)

  const visible = items.slice(0, 6)
  const autoCover = visible.length > 0 ? visible[0] : null
  const cover: (GalleryPhoto & { imageUrl: string }) | null = coverPhotoProp
    ? { id: -1, imageUrl: coverPhotoProp, title: null, deskripsi: null }
    : autoCover

  return (
    <div data-device="desktop" className={`h-[100dvh] w-full overflow-hidden relative flex flex-col ${fonts.sans}`} style={{ background: bg }}>
      <LightHeader brandTitle={brandTitle} brandSub={brandSub} active="gallery" searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} fonts={fonts} logoUrl={logoUrl} />

      <div className="flex-1 min-h-0 w-full relative flex">
        <div className="w-[66%] h-full flex flex-col pl-[5%] pr-5 xl:pr-8 pb-5">
          <div className="flex-1 min-h-0 flex flex-col pt-3 xl:pt-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 1.3, delay: contentReady ? 0.05 : 0, ease: EASE_LUX }}
              className="flex items-center gap-3 shrink-0"
            >
              <span className="h-[2px] w-7 rounded-full bg-[#C08A3E]" />
              <span className="text-[11px] xl:text-[12px] font-bold tracking-[0.32em]" style={{ color: '#B98A2F' }}>{eyebrow}</span>
            </motion.div>

            <div className="overflow-hidden mt-1.5 shrink-0 py-0.5">
              <motion.h1
                initial={{ y: '110%' }}
                animate={contentReady ? { y: '0%' } : { y: '110%' }}
                transition={{ duration: 1.6, delay: contentReady ? 0.1 : 0, ease: EASE_LUX }}
                className={`${fonts.serif} font-bold leading-[1.14]`}
                style={{ fontSize: 'clamp(20px, 2.3vw, 33px)' }}
              >
                {(title1 || title2) ? (
                  <>
                    {title1 && <span className="block text-[#1E3124]">{title1}</span>}
                    {title2 && <span className="block" style={{ color: '#8A5A2B' }}>{title2}</span>}
                  </>
                ) : (
                  <span className="block text-[#1E3124]">{titleFallback}</span>
                )}
              </motion.h1>
            </div>

            {description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 1.4, delay: contentReady ? 0.35 : 0, ease: EASE_LUX }}
                className="mt-2 leading-relaxed max-w-xl shrink-0 line-clamp-2"
                style={{ fontSize: 13.5, color: '#5B564C' }}
              >
                {description}
              </motion.p>
            )}

            <div className="mt-3 xl:mt-4 flex-1 min-h-0">
              {items.length === 0 ? (
                <motion.div
                  initial="hidden"
                  animate={contentReady ? 'visible' : 'hidden'}
                  variants={fadeUpVariants}
                  className="rounded-2xl border bg-white/70 p-6 text-center text-sm text-[#9A8B7A]"
                  style={{ borderColor: '#EEE8D8' }}
                >
                  {ui.noResult}
                </motion.div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate={contentReady ? 'visible' : 'hidden'}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.42, delayChildren: 0.5 } },
                  }}
                  className="grid grid-cols-3 grid-rows-2 gap-3 xl:gap-4 h-full"
                >
                  {visible.map((it) => (
                    <motion.button
                      key={it.id}
                      variants={{
                        hidden: { opacity: 0, y: 56, scale: 0.94 },
                        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.5, ease: EASE_LUX } },
                      }}
                      onClick={() => setZoom(it)}
                      whileHover={{ y: -5, transition: { duration: 0.35, ease: EASE_LUX } }}
                      whileTap={{ scale: 0.975 }}
                      className="group rounded-2xl overflow-hidden border text-left relative min-h-0 max-h-[250px] self-start h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E]"
                      style={{
                        borderColor: '#EFE7D3',
                        backgroundColor: '#FCF6E8',
                        boxShadow: '0 6px 0 rgba(30,49,36,0.06), 0 16px 30px rgba(30,49,36,0.12), inset 0 1px 0 rgba(255,255,255,0.85)',
                      }}
                    >
                      <img
                        src={it.imageUrl}
                        alt={it.title || ''}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
                      <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/25 backdrop-blur text-white grid place-items-center text-sm opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </span>
                      {it.title && (
                        <div className="absolute bottom-0 inset-x-0 p-3 pr-8 text-left">
                          <div className="text-[12px] xl:text-[13px] font-extrabold text-white truncate transition-transform duration-300 group-hover:-translate-y-0.5" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>
                            {it.title}
                          </div>
                          {it.deskripsi && (
                            <div className="text-[10px] text-white/80 truncate mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {it.deskripsi}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={contentReady ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.2, delay: contentReady ? 0.75 : 0 }}
              className="flex items-center gap-4 pt-3 shrink-0"
            >
              {location && (
                <span className="flex items-center gap-1.5 font-semibold shrink-0 whitespace-nowrap" style={{ fontSize: 12.5, color: 'rgba(30,49,36,0.72)' }}>
                  <svg className="w-3.5 h-3.5 shrink-0 text-[#C08A3E]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                  </svg>
                  {location}
                </span>
              )}
              <span className="h-px w-12 shrink-0" style={{ backgroundColor: '#C08A3E' }} />
              <span className="min-w-0">
                <span className="block text-[12px] font-bold text-[#B98A2F] truncate">{brandTitle || 'Klapa Manis'}</span>
                {brandTagline && <span className="block text-[11px] text-[#1E3124]/60 truncate">{brandTagline}</span>}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Kanan: foto unggulan diagonal */}
        <div className="w-[34%] h-full relative">
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}>
            <AnimatePresence initial={false}>
              {cover ? (
                <motion.button
                  key={cover.imageUrl}
                  onClick={() => setZoom(cover)}
                  className="absolute inset-0 w-full h-full block group cursor-zoom-in"
                  aria-label="Perbesar foto"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1.02 }}
                  exit={{ opacity: 0, transition: { duration: 0.4 } }}
                  transition={{
                    opacity: { duration: 1.1, ease: EASE_LUX },
                    scale: { duration: 2.0, ease: EASE_LUX },
                  }}
                >
                  <img src={cover.imageUrl} alt={cover.title || ''} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </motion.button>
              ) : (
                <motion.div
                  key="empty-gallery"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center bg-stone-200 text-stone-400 text-sm p-6 text-center"
                >
                  Foto gallery tampil di sini
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <DetailModal
        data={zoom ? { title: zoom.title || '', image: zoom.imageUrl, desc: zoom.deskripsi } : null}
        onClose={() => setZoom(null)}
        imageOnly
      />
    </div>
  )
}
