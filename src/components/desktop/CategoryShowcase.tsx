'use client'
import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import PreMountedPhotoStack from '../PreMountedPhotoStack'
import LightHeader from './LightHeader'
import type { DesktopTab } from './DesktopTopBar'
import type { SearchItem } from './OneScreenShell'
import { type Dish, dishPhoto } from './DishCarousel'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

// Halaman kategori desktop Company Profile:
// - Tanpa harga & tanpa badge diskon, klik menu TIDAK membuka popup (hanya memilih foto).
// - Frame foto 3D berbahan krem senada background (bentuk 3D statis — tidak goyang).
// - Pergantian berurutan dari menu pertama ke berikutnya (otomatis lembut + bisa manual ‹ › / klik chip).
// - Chip menu adaptif agar jumlah menu sedikit (2-3) tidak menyisakan ruang kosong besar.



export default function CategoryShowcase({ brandTitle, brandSub, brandTagline, active, bg, eyebrow, title1, title2, titleFallback, description, items, location, signature, scriptFont, fonts, searchItems, reservasiHref, ui, coverPhotoProp, logoUrl, frameVariant = 'arch', maxItems = 6 }: {
  brandTitle: string
  brandSub: string
  brandTagline: string
  active: DesktopTab
  bg: string
  eyebrow: string
  title1: string
  title2: string
  titleFallback: string
  description: string
  items: Dish[]
  location: string
  signature: string
  scriptFont: string
  fonts: DesktopFonts
  searchItems: SearchItem[]
  reservasiHref: string
  ui: UiLabels
  coverPhotoProp?: string
  logoUrl: string
  frameVariant?: 'arch' | 'stacked'
  maxItems?: number
}) {
  const { contentReady } = useNavMotion()
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => { setActiveIdx(0) }, [active, items.length])

  const visible = items.slice(0, maxItems)
  const count = visible.length
  const safeIdx = Math.min(activeIdx, Math.max(0, count - 1))
  const currentDish = visible[safeIdx]
  const currentPhoto = (currentDish ? dishPhoto(currentDish) : null) || coverPhotoProp || null
  const allPhotoSources = useMemo(() => {
    const list = items.map((it) => dishPhoto(it)).filter((u): u is string => Boolean(u))
    if (coverPhotoProp && !list.includes(coverPhotoProp)) list.push(coverPhotoProp)
    return list
  }, [items, coverPhotoProp])

  // Interval autoplay dibuat lebih tenang agar setiap foto sempat dinikmati dengan crossfade lembut
  const autoplayDelay = 5000

  // Pergantian otomatis berurutan dari menu pertama ke berikutnya; berhenti sementara saat disentuh/hover
  useEffect(() => {
    if (count <= 1 || paused || !contentReady) return
    const t = setInterval(() => {
      setActiveIdx((i) => (i + 1) % count)
    }, autoplayDelay)
    return () => clearInterval(t)
  }, [count, paused, contentReady, safeIdx])

  const step = (delta: number) => {
    if (count === 0) return
    setActiveIdx((i) => (((i + delta) % count) + count) % count)
  }

  // Chip krem bertepi tebal (3D tonal krem)
  const chipShadow = (isActive: boolean) =>
    isActive
      ? '0 6px 0 #DAC9A8, 0 18px 30px -16px rgba(105, 78, 38, 0.26), inset 0 1px 1px rgba(255,255,255,1)'
      : '0 4px 0 #E8DEC9, 0 10px 22px -14px rgba(105, 78, 38, 0.18), inset 0 1px 1px rgba(255,255,255,0.95)'

  const renderChipInner = (it: Dish, size: 'large' | 'medium' | 'compact', isActive: boolean) => {
    const thumb = dishPhoto(it)
    const thumbClass = size === 'large'
      ? 'w-16 h-16 rounded-2xl'
      : size === 'medium'
        ? 'w-14 h-14 rounded-2xl'
        : 'w-16 h-16 lg:w-11 lg:h-11 rounded-2xl lg:rounded-full'
    const nameClass = size === 'large'
      ? 'text-[19px]'
      : size === 'medium'
        ? 'text-[17px]'
        : 'text-[20px] lg:text-[14px] xl:text-[15px]'
    return (
      <>
        {thumb ? (
          <img
            src={thumb}
            alt={it.nama}
            className={`${thumbClass} object-cover shrink-0 ring-1 ring-[#E6DBC7]`}
            loading="lazy"
          />
        ) : (
          <div className={`${thumbClass} bg-[#EFE7D8] shrink-0`} />
        )}
        <div className="flex-1 min-w-0 text-left">
          <div className={`${fonts.serif} ${nameClass} font-semibold leading-snug truncate transition-colors duration-300 ${isActive ? 'text-[#8A5A2B]' : 'text-[#1E3124]'}`}>
            {it.nama}
          </div>
          {it.deskripsi && size !== 'compact' ? (
            <div className="text-[12px] text-[#6E675B] line-clamp-1 mt-0.5 leading-relaxed">{it.deskripsi}</div>
          ) : it.deskripsi ? (
            <div className="text-[13.5px] lg:text-[11px] text-[#6E675B] line-clamp-2 lg:line-clamp-1 mt-1 leading-snug">{it.deskripsi}</div>
          ) : null}
        </div>
        {isActive && <span className="w-2 h-2 rounded-full bg-[#C08A3E] shrink-0 ml-1" />}
      </>
    )
  }

  const innerRadius = frameVariant === 'arch' ? 'rounded-t-[160px] xl:rounded-t-[192px] rounded-b-[20px] max-[1023px]:rounded-t-[108px]' : 'rounded-[22px]'
  const outerRadius = frameVariant === 'arch' ? 'rounded-t-[176px] xl:rounded-t-[208px] rounded-b-[32px] max-[1023px]:rounded-t-[126px]' : 'rounded-[32px]'

  return (
    <div data-device="desktop" className={`h-[100dvh] w-full overflow-hidden relative flex flex-col ${fonts.sans}`} style={{ background: bg }}>
      <LightHeader brandTitle={brandTitle} brandSub={brandSub} active={active} searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} fonts={fonts} logoUrl={logoUrl} />

      <div
        className="flex-1 min-h-0 w-full relative flex"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Kiri: judul editorial + chip menu krem adaptif */}
        <div className="w-[54%] lg:w-[55%] h-full flex flex-col pl-[4.5%] lg:pl-[5%] pr-4 lg:pr-5 xl:pr-9 pt-2 pb-5 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.85, delay: contentReady ? 0.03 : 0, ease: EASE_LUX }}
            className="flex items-center gap-3 shrink-0"
          >
            <span className="h-[2px] w-8 rounded-full bg-[#C08A3E]" />
            <span className="text-[13px] lg:text-[11px] xl:text-[12px] font-bold tracking-[0.3em] text-[#B98A2F] uppercase">{eyebrow}</span>
          </motion.div>

          <div className="mt-2 shrink-0">
            {(title1 || title2) ? (
              <>
                <div className="overflow-hidden py-0.5">
                  <motion.h1
                    initial={{ y: '108%' }}
                    animate={contentReady ? { y: '0%' } : { y: '108%' }}
                    transition={{ duration: 0.95, delay: contentReady ? 0.06 : 0, ease: EASE_LUX }}
                    className={`${fonts.serif} font-bold text-[#1E3124] leading-[1.1] text-[34px] lg:text-[clamp(26px,2.6vw,37px)]`}
                  >
                    {title1 || titleFallback}
                  </motion.h1>
                </div>
                {title2 && (
                  <div className="overflow-hidden py-0.5">
                    <motion.div
                      initial={{ y: '108%' }}
                      animate={contentReady ? { y: '0%' } : { y: '108%' }}
                      transition={{ duration: 0.95, delay: contentReady ? 0.13 : 0, ease: EASE_LUX }}
                      className={`${fonts.serif} italic font-medium leading-[1.15] text-[36px] lg:text-[clamp(27px,2.8vw,39px)]`}
                      style={{ color: '#8A5A2B' }}
                    >
                      {title2}
                    </motion.div>
                  </div>
                )}
              </>
            ) : (
              <h1 className={`${fonts.serif} font-bold text-[#1E3124] text-3xl`}>{titleFallback}</h1>
            )}
          </div>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.85, delay: contentReady ? 0.18 : 0, ease: EASE_LUX }}
              className="mt-3 text-[16px] lg:text-[13px] xl:text-[14px] leading-relaxed text-[#5B564C] line-clamp-3 lg:line-clamp-2 max-w-lg shrink-0"
            >
              {description}
            </motion.p>
          )}

          {/* Chip adaptif menurut jumlah menu: sedikit -> besar & lapang, banyak -> grid 2 kolom rapat */}
          {count === 0 ? (
            <div className="flex-1 grid place-items-center text-sm text-[#9A8B7A]">{ui.noResult}</div>
          ) : count <= 2 ? (
            <motion.div
              initial="hidden"
              animate={contentReady ? 'visible' : 'hidden'}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } } }}
              className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-4 content-center py-4"
            >
              {visible.map((it, i) => {
                const isActive = i === safeIdx
                return (
                  <motion.button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUX } } }}
                    style={{ backgroundColor: isActive ? '#FFFDF9' : '#FBF7EE', boxShadow: chipShadow(isActive) }}
                    className={`rounded-[28px] border border-[#EFE6D3] p-3.5 flex flex-col items-stretch text-left gap-3 transition-transform duration-300 ${isActive ? '-translate-y-1' : 'hover:-translate-y-0.5'}`}
                  >
                    {dishPhoto(it) ? (
                      <img src={dishPhoto(it)!} alt={it.nama} className="w-full h-32 rounded-2xl object-cover ring-1 ring-[#E6DBC7]" loading="lazy" />
                    ) : (
                      <div className="w-full h-32 rounded-2xl bg-[#EFE7D8]" />
                    )}
                    <div className="px-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className={`${fonts.serif} text-[19px] xl:text-[21px] font-semibold leading-snug truncate ${isActive ? 'text-[#8A5A2B]' : 'text-[#1E3124]'}`}>{it.nama}</div>
                        {isActive && <span className="w-2 h-2 rounded-full bg-[#C08A3E] shrink-0" />}
                      </div>
                      {it.deskripsi && <p className="mt-1 text-[12px] text-[#6E675B] line-clamp-2 leading-relaxed">{it.deskripsi}</p>}
                    </div>
                  </motion.button>
                )
              })}
            </motion.div>
          ) : count === 3 ? (
            <motion.div
              initial="hidden"
              animate={contentReady ? 'visible' : 'hidden'}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } } }}
              className="flex-1 min-h-0 flex flex-col justify-center gap-4 py-3"
            >
              {visible.map((it, i) => {
                const isActive = i === safeIdx
                return (
                  <motion.button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_LUX } } }}
                    style={{ backgroundColor: isActive ? '#FFFDF9' : '#FBF7EE', boxShadow: chipShadow(isActive) }}
                    className={`rounded-[26px] border border-[#EFE6D3] px-5 py-4 flex items-center gap-4 transition-transform duration-300 ${isActive ? '-translate-y-0.5' : 'hover:-translate-y-0.5'}`}
                  >
                    {renderChipInner(it, 'medium', isActive)}
                  </motion.button>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              animate={contentReady ? 'visible' : 'hidden'}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
              className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-3.5 content-center py-3"
            >
              {visible.map((it, i) => {
                const isActive = i === safeIdx
                return (
                  <motion.button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_LUX } } }}
                    style={{ backgroundColor: isActive ? '#FFFDF9' : '#FBF7EE', boxShadow: chipShadow(isActive) }}
                    className={`rounded-[22px] border border-[#EFE6D3] px-4 py-4 lg:px-3.5 lg:py-3 flex items-center gap-4 lg:gap-3 transition-transform duration-300 ${isActive ? '-translate-y-0.5' : 'hover:-translate-y-0.5'}`}
                  >
                    {renderChipInner(it, 'compact', isActive)}
                  </motion.button>
                )
              })}
            </motion.div>
          )}

          {/* Footer: lokasi & signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={contentReady ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: contentReady ? 0.26 : 0 }}
            className="pt-2 flex flex-wrap items-center justify-between gap-3 shrink-0"
          >
            <span className="flex items-center gap-2 text-[12px] font-medium text-[#1E3124]/65">
              <svg className="w-3.5 h-3.5 text-[#C08A3E]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
              Gronggong, Cirebon
            </span>
            {signature && (
              <span className={`${scriptFont} text-[24px] xl:text-[28px] leading-none`} style={{ color: '#B98A2F' }}>
                {signature}
              </span>
            )}
          </motion.div>
        </div>

        {/* Kanan: bingkai 3D krem */}
        <div className="w-[46%] lg:w-[45%] h-full relative pl-2 pr-6 lg:pr-8 xl:pr-12 pt-4 pb-4 flex flex-col justify-center min-h-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 1.0, delay: contentReady ? 0.08 : 0, ease: EASE_LUX }}
            className="flex-1 lg:h-auto max-h-[600px] lg:max-h-none w-full min-h-0 relative pr-5 pb-5"
          >
            {/* Bayangan lantai lembut (statis) */}
            <div
              className="absolute bottom-1 left-[14%] right-[12%] h-10 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, rgba(118, 88, 42, 0.24) 0%, rgba(118, 88, 42, 0.08) 55%, transparent 78%)', filter: 'blur(8px)' }}
            />

            <div className="relative w-full h-full">
              {frameVariant === 'stacked' ? (
                <>
                  {/* Lapis paling belakang: krem terpekat, bergeser paling besar */}
                  <div
                    className={`absolute inset-0 ${outerRadius} bg-[#E6DAC3] pointer-events-none border border-[#DFD2B8]`}
                    style={{ transform: 'translate(18px, 20px)', boxShadow: '0 24px 48px -24px rgba(105, 78, 38, 0.24)' }}
                  />
                  {/* Lapis tengah */}
                  <div
                    className={`absolute inset-0 ${outerRadius} bg-[#F1E8D6] pointer-events-none border border-[#E4D8C2]`}
                    style={{ transform: 'translate(9px, 10px)', boxShadow: '0 8px 18px -12px rgba(105, 78, 38, 0.16)' }}
                  />
                </>
              ) : (
                /* Sisi tebal bawah krem untuk bentuk lengkung (extruded cream edge 12px) */
                <div
                  className={`absolute inset-x-0 top-0 -bottom-[12px] ${outerRadius} bg-gradient-to-b from-[#EFE5D2] to-[#E6D9C1] pointer-events-none border border-[#E4D8C2]`}
                  style={{ boxShadow: '0 26px 50px -26px rgba(105, 78, 38, 0.28)' }}
                />
              )}

              {/* Bingkai permukaan utama krem terang */}
              <div
                className={`relative z-10 w-full h-full ${outerRadius} flex flex-col p-[18px] pb-[20px]`}
                style={{
                  background: 'linear-gradient(145deg, #FFFEFB 0%, #FCF9F2 55%, #F5EEE0 100%)',
                  boxShadow: 'inset 0 2px 2px rgba(255,255,255,1), inset 0 -2px 4px rgba(150,118,68,0.10), 0 2px 5px rgba(105,78,38,0.08)',
                }}
              >
                {/* Celah dalam bingkai tempat foto duduk (bayangan masuk -> kesan 3D mendalam) */}
                <div
                  className={`relative w-full flex-1 min-h-0 overflow-hidden ${innerRadius}`}
                  style={{ boxShadow: '0 0 0 1px #DFD3BB, 0 2px 0 rgba(255,255,255,0.95)' }}
                >
                  <PreMountedPhotoStack
                    src={currentPhoto}
                    allSources={allPhotoSources}
                    alt={currentDish?.nama || ''}
                    duration={0.8}
                  />
                  {/* Bayangan dalam jatuh dari tepi atas bingkai ke permukaan foto */}
                  <div
                    className={`absolute inset-0 pointer-events-none ${innerRadius}`}
                    style={{ boxShadow: 'inset 0 14px 26px -8px rgba(72, 50, 18, 0.32), inset 4px 0 16px -8px rgba(72, 50, 18, 0.18)' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Caption di bawah bingkai + tombol ‹ › krem 3D */}
          {currentDish && (
            <div className="pt-3.5 flex flex-col items-center text-center shrink-0 w-full">
              <div className="text-[11px] lg:text-[10px] font-bold tracking-[0.25em] text-[#B98234] uppercase whitespace-nowrap">
                Pilihan Sajian · {safeIdx + 1} dari {count}
              </div>
              <h2 className={`mt-1 ${fonts.serif} text-[25px] lg:text-[20px] xl:text-[23px] font-bold text-[#1E3124] leading-tight px-1`}>
                {currentDish.nama}
              </h2>
              {currentDish.deskripsi && (
                <p className="text-[13.5px] lg:text-[12px] text-[#6E675B] line-clamp-2 lg:line-clamp-1 mt-1 leading-snug max-w-xs mx-auto">{currentDish.deskripsi}</p>
              )}
              <div className="mt-3 flex items-center justify-center gap-4">
                <CreamArrowBtn direction="prev" onClick={() => step(-1)} />
                <CreamArrowBtn direction="next" onClick={() => step(1)} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Tombol panah krem berdimensi 3D lembut (sisi tebal krem di bawah)
function CreamArrowBtn({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Sajian sebelumnya' : 'Sajian berikutnya'}
      className="w-12 h-12 lg:w-10 lg:h-10 rounded-full bg-[#FFFCF6] text-[#8A5A2B] text-2xl lg:text-xl font-bold grid place-items-center shrink-0 transition-transform duration-150 active:translate-y-[3px]"
      style={{
        border: '1px solid #EDE3CF',
        boxShadow: '0 4px 0 #E2D5BC, 0 10px 20px -12px rgba(105, 78, 38, 0.3), inset 0 1px 1px rgba(255,255,255,1)',
      }}
    >
      {direction === 'prev' ? '‹' : '›'}
    </button>
  )
}
