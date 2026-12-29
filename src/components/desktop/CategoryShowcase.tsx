'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LightHeader from './LightHeader'
import DetailModal from '../DetailModal'
import type { DesktopTab } from './DesktopTopBar'
import type { SearchItem } from './OneScreenShell'
import { type Dish, dishPhoto } from './DishCarousel'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

// Halaman kategori desktop: grid elastis (selalu muat 2 baris tanpa terpotong) + foto diagonal crossfade.
export default function CategoryShowcase({ brandTitle, brandSub, brandTagline, active, bg, eyebrow, title1, title2, titleFallback, description, items, location, signature, scriptFont, fonts, searchItems, reservasiHref, ui, coverPhotoProp, logoUrl }: {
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
}) {
  const { revealDelay } = useNavMotion()
  const [detail, setDetail] = useState<{ title: string; image: string | null; images?: string[]; desc?: string | null; price?: string | null } | null>(null)

  const visible = items.slice(0, 6)
  const autoCover = items.length > 0 ? dishPhoto(items[0]) : null
  const coverPhoto = coverPhotoProp || autoCover
  const coverName = coverPhotoProp ? '' : (items.length > 0 ? items[0].nama : '')
  const base = revealDelay

  const openDish = (it: Dish) => {
    const hasDisc = (it.diskon || 0) > 0
    const finalPrice = hasDisc ? Math.round(it.harga * (1 - (it.diskon || 0) / 100)) : it.harga
    const price = it.harga
      ? hasDisc
        ? `Rp ${finalPrice.toLocaleString('id-ID')} (dari Rp ${it.harga.toLocaleString('id-ID')})`
        : `Rp ${it.harga.toLocaleString('id-ID')}`
      : null
    setDetail({
      title: it.nama,
      image: it.desktopPhotoUrl || it.photoUrl,
      images: it.photos,
      desc: it.deskripsi,
      price,
    })
  }

  return (
    <div data-device="desktop" className={`h-[100dvh] w-full overflow-hidden relative flex flex-col ${fonts.sans}`} style={{ background: bg }}>
      <LightHeader brandTitle={brandTitle} brandSub={brandSub} active={active} searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} fonts={fonts} logoUrl={logoUrl} />

      <div className="flex-1 min-h-0 w-full relative flex">
        {/* Kiri */}
        <div className="w-[66%] h-full flex flex-col pl-[5%] pr-5 xl:pr-8 pt-2 pb-5">
          <div className="flex-1 min-h-0 flex flex-col pt-3 xl:pt-5">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: base + 0.06, ease: EASE_LUX }}
              className="flex items-center gap-3 shrink-0"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: base + 0.08, ease: EASE_LUX }}
                className="h-[2px] w-7 origin-left rounded-full bg-[#C08A3E]"
              />
              <span className="text-[11px] xl:text-[12px] font-bold tracking-[0.32em]" style={{ color: '#B98A2F' }}>{eyebrow}</span>
            </motion.div>

            {/* Judul */}
            <div className="overflow-hidden mt-1.5 shrink-0">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: base + 0.12, ease: EASE_LUX }}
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
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: base + 0.2, ease: EASE_LUX }}
                className="mt-2 leading-relaxed max-w-xl shrink-0 line-clamp-2"
                style={{ fontSize: 13.5, color: '#5B564C' }}
              >
                {description}
              </motion.p>
            )}

            {/* Grid elastis — tidak pernah mendorong footer keluar layar */}
            <div className="mt-3 xl:mt-4 flex-1 min-h-0">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border bg-white/70 p-6 text-center text-sm text-[#9A8B7A]"
                  style={{ borderColor: '#EEE8D8' }}
                >
                  {ui.noResult}
                </motion.div>
              ) : (
                <div className={`grid grid-cols-3 gap-3 xl:gap-4 h-full ${visible.length > 3 ? 'grid-rows-2' : 'grid-rows-1 max-h-full content-start'}`}>
                  {visible.map((it, i) => {
                    const hasDisc = (it.diskon || 0) > 0
                    const finalPrice = hasDisc ? Math.round(it.harga * (1 - (it.diskon || 0) / 100)) : it.harga
                    const img = it.desktopPhotoUrl || it.photoUrl
                    return (
                      <motion.button
                        key={it.id}
                        type="button"
                        onClick={() => openDish(it)}
                        initial={{ opacity: 0, y: 42, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.95, delay: base + 0.2 + i * 0.06, ease: EASE_LUX }}
                        whileHover={{ y: -6 }}
                        whileTap={{ scale: 0.975 }}
                        className="group rounded-2xl overflow-hidden border text-left flex flex-col min-h-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C08A3E]"
                        style={{
                          borderColor: '#E7D9B8',
                          backgroundColor: '#FCF6E8',
                          boxShadow: '0 6px 0 rgba(30,49,36,0.06), 0 16px 30px rgba(30,49,36,0.12), inset 0 1px 0 rgba(255,255,255,0.85)',
                        }}
                      >
                        <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-stone-200">
                          {img ? (
                            <img
                              src={img}
                              alt={it.nama}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                              loading="lazy"
                            />
                          ) : (
                            <div className="absolute inset-0 grid place-items-center bg-stone-100 text-stone-400 text-xs">No image</div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          {hasDisc && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-white bg-[#C08A3E] shadow">
                              -{it.diskon}%
                            </span>
                          )}
                          <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 text-[#1E3124] grid place-items-center text-xs font-bold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow">
                            ↗
                          </span>
                        </div>
                        <div className="shrink-0 px-3 py-2 bg-[#FCF6E8]">
                          <div className="text-[12px] xl:text-[13px] font-extrabold leading-tight truncate text-[#1A2B1F]">{it.nama}</div>
                          {Number(it.harga) !== 0 && (
                            <div className="mt-0.5 flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-[#B98234]">Rp {finalPrice.toLocaleString('id-ID')}</span>
                              {hasDisc && (
                                <span className="text-[10px] text-[#9A8B7A] line-through">Rp {it.harga.toLocaleString('id-ID')}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer selalu terlihat */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.95, delay: base + 0.45 }}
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

        {/* Kanan: foto diagonal dengan crossfade */}
        <div className="w-[34%] h-full relative">
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}>
            <AnimatePresence initial={false}>
              {coverPhoto ? (
                <motion.img
                  key={coverPhoto}
                  src={coverPhoto}
                  alt={coverName}
                  initial={{ opacity: 0, scale: 1.16 }}
                  animate={{ opacity: 1, scale: 1.03 }}
                  exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
                  transition={{
                    opacity: { duration: 1.25, delay: base * 0.5, ease: EASE_LUX },
                    scale: { duration: 2.4, ease: EASE_LUX },
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <motion.div
                  key="empty-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center bg-stone-200 text-stone-400 text-sm p-6 text-center"
                >
                  Foto menu tampil di sini
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/45 via-transparent to-black/15" />

            {/* Nama hidangan sampul di bawah foto */}
            {coverName && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: base + 0.32, ease: EASE_LUX }}
                className="absolute bottom-8 left-12 right-8 z-10 pointer-events-none"
              >
                <div className="text-[10px] font-bold tracking-[0.3em] text-[#E4B862] uppercase">Rekomendasi</div>
                <div className={`${fonts.serif} text-white text-xl font-bold leading-snug mt-1 drop-shadow`}>{coverName}</div>
              </motion.div>
            )}
          </div>

          {/* Signature font script di sudut kanan atas foto (tidak menabrak navigasi lagi) */}
          {signature && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: base + 0.3, ease: EASE_LUX }}
              className="absolute z-10 text-right pointer-events-none"
              style={{ right: '6%', top: '5%' }}
            >
              <div
                className={`text-white ${scriptFont}`}
                style={{ fontSize: 'clamp(28px, 3.2vw, 46px)', lineHeight: 1.15, textShadow: '0 2px 16px rgba(0,0,0,0.6)' }}
              >
                {signature}
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, delay: base + 0.45, ease: EASE_LUX }}
                className="ml-auto mt-2 h-[2px] w-16 origin-right bg-[#E8B44A]"
              />
            </motion.div>
          )}
        </div>
      </div>

      <DetailModal data={detail} onClose={() => setDetail(null)} />
    </div>
  )
}
