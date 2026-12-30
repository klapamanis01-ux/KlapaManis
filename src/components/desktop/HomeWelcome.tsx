'use client'
import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import LightHeader from './LightHeader'
import PreMountedPhotoStack from '../PreMountedPhotoStack'
import MenuSearchOverlay from './MenuSearchOverlay'
import type { SearchItem } from './OneScreenShell'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

// Home desktop: editorial krem + foto diagonal sinematik dengan koreografi masuk per elemen.
export default function HomeWelcome({ title, brandSub, tagline, description, location, signature, note, avatars, photo, videoUrl, reservasiHref, searchItems, scriptFont, bg, ui, fonts, logoUrl }: {
  title: string
  brandSub: string
  tagline: string
  description: string
  location: string
  signature: string
  note: string
  avatars: string[]
  photo: string
  videoUrl: string
  reservasiHref: string
  searchItems: SearchItem[]
  scriptFont: string
  bg: string
  ui: UiLabels
  fonts: DesktopFonts
  logoUrl: string
}) {
  const { navigate, prefetch, contentReady } = useNavMotion()
  const [searchOpen, setSearchOpen] = useState(false)
  const [playVideo, setPlayVideo] = useState(false)

  // Parallax halus untuk foto kanan mengikuti gerakan mouse
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.8 })
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.8 })
  const imgX = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const imgY = useTransform(sy, [-0.5, 0.5], [-10, 10])


  return (
    <div data-device="desktop" className={`h-[100dvh] w-full overflow-hidden relative flex flex-col ${fonts.sans}`} style={{ background: bg }}>
      <LightHeader brandTitle={title} brandSub={brandSub} active="home" searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} fonts={fonts} logoUrl={logoUrl} />

      <div className="flex-1 min-h-0 w-full relative flex">
        {/* Kiri: konten editorial */}
        <div className="w-[55%] h-full flex flex-col pl-[5%] pr-6 xl:pr-10 pt-1 pb-5 relative z-10">
          <div className="flex-1 min-h-0 flex flex-col justify-center">
            {/* Eyebrow dengan garis emas menggambar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={contentReady ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.9, delay: contentReady ? 0.04 : 0, ease: EASE_LUX }}
              className="flex items-center gap-3"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={contentReady ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.9, delay: contentReady ? 0.07 : 0, ease: EASE_LUX }}
                className="h-[2px] w-8 origin-left rounded-full bg-[#C08A3E]"
              />
              <span className="text-[11px] xl:text-[12px] font-bold tracking-[0.32em]" style={{ color: '#B98A2F' }}>
                {brandSub || 'RUMAH MAKAN'}
              </span>
            </motion.div>

            {/* Judul utama dengan mask reveal */}
            <div className="overflow-hidden mt-2 py-1 -my-1">
              <motion.h1
                initial={{ y: '112%' }}
                animate={contentReady ? { y: '0%' } : { y: '112%' }}
                transition={{ duration: 1.05, delay: contentReady ? 0.08 : 0, ease: EASE_LUX }}
                className={`${fonts.serif} font-bold text-[#1E3124] leading-[1.04] tracking-tight`}
                style={{ fontSize: 'clamp(44px, 5.6vw, 86px)', textShadow: '0 2px 12px rgba(30,49,36,0.06)' }}
              >
                {title || 'Klapa Manis'}
              </motion.h1>
            </div>

            {tagline && (
              <div className="overflow-hidden mt-1 py-0.5">
                <motion.div
                  initial={{ y: '108%' }}
                  animate={contentReady ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 1.0, delay: contentReady ? 0.14 : 0, ease: EASE_LUX }}
                  className={`${fonts.serif} font-medium italic leading-[1.16]`}
                  style={{ color: '#8A5A2B', fontSize: 'clamp(20px, 2.5vw, 38px)' }}
                >
                  {tagline}
                </motion.div>
              </div>
            )}

            {description && (
              <motion.p
                initial={{ opacity: 0, y: 26 }}
                animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
                transition={{ duration: 0.9, delay: contentReady ? 0.2 : 0, ease: EASE_LUX }}
                className="mt-4 text-[13px] xl:text-[14px] leading-relaxed text-[#1E3124]/70 max-w-md line-clamp-3"
              >
                {description}
              </motion.p>
            )}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{ duration: 0.9, delay: contentReady ? 0.26 : 0, ease: EASE_LUX }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <motion.button
                whileHover={{ y: -4, boxShadow: '0 16px 36px rgba(192,138,62,0.4)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                onClick={() => navigate('/home/kategori/makanan', { label: 'Makanan' })}
                onMouseEnter={() => prefetch('/home/kategori/makanan')}
                className="btn-shine group flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-extrabold text-white shadow-[0_10px_26px_rgba(192,138,62,0.28)]"
                style={{ backgroundColor: '#C08A3E' }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 3v7a2 2 0 002 2h2a2 2 0 002-2V3" />
                  <path d="M7 3v18" />
                  <path d="M17 3c-2 2-2.5 5-2.5 8H18v10" />
                  <path d="M17 3h1v8" />
                </svg>
                {ui.viewMenu}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              </motion.button>

              {videoUrl && (
                <motion.button
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                  onClick={() => setPlayVideo(true)}
                  className="group flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-extrabold text-[#1E3124] bg-white/60 border border-[#D8C9A8] hover:bg-white/90 transition-colors"
                >
                  <span className="inline-grid place-items-center w-6 h-6 rounded-full text-white bg-[#C08A3E] transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-2.5 h-2.5 ml-0.5" viewBox="0 0 12 12" fill="currentColor"><path d="M3 2l8 4-8 4V2z" /></svg>
                  </span>
                  {ui.videoBtn}
                </motion.button>
              )}
            </motion.div>

            {/* Avatars + note */}
            {(avatars.length > 0 || note) && (
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                transition={{ duration: 0.85, delay: contentReady ? 0.32 : 0, ease: EASE_LUX }}
                className="mt-6 flex items-center gap-4"
              >
                {avatars.length > 0 && (
                  <div className="flex -space-x-3">
                    {avatars.slice(0, 5).map((a, i) => (
                      <motion.img
                        key={i}
                        src={a}
                        alt=""
                        initial={{ opacity: 0, y: 10 }}
                        animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                        whileHover={{ y: -4, transition: { duration: 0.3, ease: EASE_LUX } }}
                        transition={{ duration: 0.7, ease: EASE_LUX, delay: contentReady ? 0.3 + i * 0.05 : 0 }}
                        className="w-10 h-10 xl:w-11 xl:h-11 rounded-full object-cover border-2 border-white shadow-md cursor-pointer"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
                {note && <p className="text-[12px] xl:text-[13px] font-semibold text-[#1E3124]/80 max-w-[220px] leading-snug">{note}</p>}
              </motion.div>
            )}
          </div>

          {/* Footer kiri */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.9, delay: contentReady ? 0.36 : 0, ease: EASE_LUX }}
            className="flex flex-wrap items-center justify-between gap-3 pt-2 shrink-0"
          >
            {location && (
              <span className="flex items-center gap-2 text-[12px] xl:text-[13px] font-semibold text-[#1E3124]/75">
                <svg className="w-4 h-4 shrink-0 text-[#C08A3E]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
                {location}
              </span>
            )}
            {signature && (
              <span className={`${scriptFont} text-[24px] xl:text-[28px] leading-none`} style={{ color: '#B98A2F' }}>
                {signature}
              </span>
            )}
          </motion.div>
        </div>

        {/* Kanan: foto diagonal dengan Ken Burns + parallax */}
        <div
          className="w-[45%] h-full relative"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            mx.set((e.clientX - r.left) / r.width - 0.5)
            my.set((e.clientY - r.top) / r.height - 0.5)
          }}
          onMouseLeave={() => { mx.set(0); my.set(0) }}
        >
          {/* Landscape & laptop (>=1024px): bingkai diagonal asli dengan parallax & Ken Burns */}
          <div className="absolute inset-0 hidden lg:block overflow-hidden" style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}>
            {photo ? (
              <motion.div className="absolute inset-0" style={{ x: imgX, y: imgY }}>
                <motion.img
                  src={photo}
                  alt=""
                  initial={{ scale: 1.26 }}
                  animate={{ scale: 1.06 }}
                  transition={{ duration: 2.3, ease: EASE_LUX }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ) : (
              <div className="w-full h-full grid place-items-center bg-stone-200 text-stone-400 text-sm p-6 text-center">
                Tambah foto suasana di Setting → Gallery
              </div>
            )}
            <motion.div
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(15,25,18,0.25) 0%, transparent 35%, transparent 80%, rgba(255,255,255,0.04) 100%)' }}
            />
          </div>

          {/* Tablet portrait (<1024px): foto utuh tanpa terpotong (Cara A) di dalam bingkai krem 3D, tanpa diagonal & parallax */}
          <div className="lg:hidden absolute inset-0 px-2 pr-6 py-8 flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 1.0, ease: EASE_LUX }}
              className="relative w-full h-full max-h-[700px]"
            >
              {/* Bayangan lantai lembut */}
              <div
                className="absolute -bottom-3 left-[10%] right-[6%] h-10 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at center, rgba(118, 88, 42, 0.24) 0%, transparent 78%)', filter: 'blur(8px)' }}
              />
              {/* Sisi tebal bawah krem */}
              <div
                className="absolute inset-x-0 top-0 -bottom-[14px] rounded-[34px] bg-gradient-to-b from-[#EFE5D2] to-[#E6D9C1] pointer-events-none border border-[#E4D8C2]"
                style={{ boxShadow: '0 24px 46px -24px rgba(105, 78, 38, 0.26)' }}
              />
              {/* Permukaan bingkai krem */}
              <div
                className="relative z-10 w-full h-full rounded-[34px] p-[16px] pb-[18px] flex flex-col"
                style={{
                  background: 'linear-gradient(145deg, #FFFEFB 0%, #FCF9F2 55%, #F5EEE0 100%)',
                  boxShadow: 'inset 0 2px 2px rgba(255,255,255,1), inset 0 -2px 4px rgba(150,118,68,0.10)',
                }}
              >
                <div
                  className="relative w-full flex-1 min-h-0 overflow-hidden rounded-[24px]"
                  style={{ boxShadow: '0 0 0 1px #DFD3BB' }}
                >
                  <PreMountedPhotoStack
                    src={photo || null}
                    allSources={photo ? [photo] : []}
                    alt={title || 'Klapa Manis'}
                    duration={0.8}
                  />
                  <div className="absolute inset-0 pointer-events-none z-20 rounded-[24px]" style={{ boxShadow: 'inset 0 12px 22px -10px rgba(72, 50, 18, 0.2)' }} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Aksi kecil di sudut foto (opsional quick search tetap ada di header) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: contentReady ? 0.38 : 0, ease: EASE_LUX }}
            className="absolute bottom-7 right-7 z-10 hidden xl:block"
          >
            <button
              onClick={() => setSearchOpen(true)}
              className="group flex items-center gap-3 rounded-full bg-white/85 hover:bg-white backdrop-blur-md px-4 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-all duration-300"
            >
              <span className="text-xs font-bold text-[#1E3124]">Temukan menu favoritmu</span>
              <span className="w-6 h-6 rounded-full bg-[#C08A3E] text-white grid place-items-center text-xs transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Overlay pencarian */}
      <AnimatePresence>
        {searchOpen && <MenuSearchOverlay items={searchItems} onClose={() => setSearchOpen(false)} ui={ui} />}
      </AnimatePresence>

      {/* Modal video */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {playVideo && videoUrl && (
            <motion.div
              className="fixed inset-0 z-[115] grid place-items-center p-4 sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ backgroundColor: 'rgba(11, 21, 14, 0.82)', backdropFilter: 'blur(12px)' }}
              onClick={() => setPlayVideo(false)}
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.94, y: 20, opacity: 0, transition: { duration: 0.38 } }}
                transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                className="relative z-10 w-full max-w-3xl rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/10"
              >
                <video src={videoUrl} controls autoPlay className="w-full max-h-[80vh]" />
                <button
                  onClick={() => setPlayVideo(false)}
                  className="absolute top-3 right-3 bg-black/55 hover:bg-black/80 hover:rotate-90 text-white rounded-full w-9 h-9 grid place-items-center text-xl leading-none transition-all duration-300 backdrop-blur"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
