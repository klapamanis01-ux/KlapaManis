'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TABS, type DesktopTab } from './DesktopTopBar'
import MenuSearchOverlay from './MenuSearchOverlay'
import type { SearchItem } from './OneScreenShell'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

// Tombol search + reservasi + overlay (tanpa positioning, dibungkus pemanggil).
export function SearchReservasiButtons({ searchItems, reservasiHref, ui }: {
  searchItems: SearchItem[]
  reservasiHref: string
  ui: UiLabels
}) {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 210, damping: 22 }}
        onClick={() => setSearchOpen(true)}
        aria-label="Cari menu"
        className="w-10 h-10 grid place-items-center rounded-full bg-white/90 backdrop-blur-md border border-[#E7D9B8]/80 text-[#1E3124] shadow-[0_4px_16px_rgba(30,49,36,0.08)] hover:bg-white hover:shadow-md transition-shadow"
      >
        <svg className="w-[18px] h-[18px]" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
        </svg>
      </motion.button>
      {reservasiHref && (
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 210, damping: 22 }}
          onClick={() => window.open(reservasiHref, '_blank', 'noopener')}
          className="btn-shine flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-xl text-xs xl:text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(192,138,62,0.3)]"
          style={{ backgroundColor: '#C08A3E' }}
        >
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 00-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
          </svg>
          {ui.reservasi}
        </motion.button>
      )}
      <AnimatePresence>
        {searchOpen && <MenuSearchOverlay items={searchItems} onClose={() => setSearchOpen(false)} ui={ui} />}
      </AnimatePresence>
    </>
  )
}

// Header terang bersama untuk SEMUA halaman desktop: posisi identik sehingga tidak berkedip/bertabrakan saat pindah menu.
export default function LightHeader({ brandTitle, brandSub, active, searchItems, reservasiHref, ui, fonts, logoUrl }: {
  brandTitle: string
  brandSub: string
  active: DesktopTab
  searchItems: SearchItem[]
  reservasiHref: string
  ui: UiLabels
  fonts: DesktopFonts
  logoUrl: string
  actions?: boolean // dipertahankan untuk kompatibilitas; tombol aksi tetap di kanan header
}) {
  const { navigate, prefetch, isPending, pendingHref, revealDelay } = useNavMotion()

  // Tab yang tampil aktif langsung ikut klik (tidak menunggu server merespons) -> underline langsung meluncur
  const targetTab = pendingHref ? TABS.find((t) => t.href === pendingHref.split('?')[0])?.value : undefined
  const currentActive: DesktopTab = targetTab ?? active

  return (
    <header className={`relative z-30 w-full shrink-0 px-5 xl:px-10 pt-4 pb-1 flex items-center justify-between gap-3 ${fonts.sans}`}>
      {/* Logo / Brand */}
      <button
        onClick={() => navigate('/home', { label: 'Home' })}
        onMouseEnter={() => prefetch('/home')}
        className="flex items-center gap-2.5 text-left group shrink-0 min-w-0"
      >
        {logoUrl && (
          <motion.img
            src={logoUrl}
            alt="Logo"
            whileHover={{ rotate: 12, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="w-9 h-9 xl:w-10 xl:h-10 rounded-full object-cover shadow ring-2 ring-white/80 shrink-0"
          />
        )}
        <span className="min-w-0">
          <span className={`${fonts.serif} text-[20px] xl:text-[24px] font-bold text-[#1E3124] leading-none block whitespace-nowrap group-hover:text-[#8A5A2B] transition-colors`}>
            {brandTitle || 'Klapa Manis'}
          </span>
          {brandSub && (
            <span className="block text-[9px] font-bold tracking-[0.28em] mt-1 whitespace-nowrap" style={{ color: '#B98A2F' }}>
              {brandSub}
            </span>
          )}
        </span>
      </button>

      {/* Menu navigasi */}
      <nav className="flex items-center gap-2.5 lg:gap-4 xl:gap-7" aria-label="Navigasi desktop">
        {TABS.map((t) => {
          const isActive = currentActive === t.value
          const loadingThis = isPending && pendingHref === t.href
          return (
            <button
              key={t.value}
              onClick={() => navigate(t.href, { label: t.label })}
              onMouseEnter={() => prefetch(t.href)}
              onFocus={() => prefetch(t.href)}
              className="relative py-1.5 text-[12px] xl:text-[14px] font-semibold whitespace-nowrap transition-colors duration-200 group"
              style={{ color: isActive ? '#1E3124' : 'rgba(30,49,36,0.76)' }}
            >
              {t.label}
              {isActive ? (
                <motion.span
                  layoutId="desktopNavActiveLine"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 230, damping: 30, mass: 1.1 }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#B98A2F]"
                />
              ) : (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#B98A2F]/45 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Aksi kanan */}
      <div className="flex items-center gap-2.5 shrink-0">
        <SearchReservasiButtons searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} />
      </div>
    </header>
  )
}
