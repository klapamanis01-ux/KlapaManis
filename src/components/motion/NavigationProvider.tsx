'use client'
import React, { createContext, useContext, useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import Preloader from './Preloader'
import { EASE_CURTAIN, EASE_LUX } from './ease'

export { EASE_CURTAIN, EASE_LUX } from './ease'

type NavOptions = { label?: string }
type NavContextValue = {
  navigate: (href: string, opts?: NavOptions) => void
  prefetch: (href: string) => void
  isPending: boolean
  pendingHref: string | null
  showCurtain: boolean
  contentReady: boolean
  revealDelay: number
  revealKey: number
}

const NavContext = createContext<NavContextValue>({
  navigate: () => {},
  prefetch: () => {},
  isPending: false,
  pendingHref: null,
  showCurtain: false,
  contentReady: true,
  revealDelay: 0,
  revealKey: 0,
})

export function useNavMotion() {
  return useContext(NavContext)
}

const MAIN_ROUTES = [
  '/home',
  '/home/kategori/makanan',
  '/home/kategori/minuman',
  '/home/kategori/paket',
  '/home/gallery',
  '/home/contact',
]

// Fase 1: tirai naik menutup layar (0.68 detik) -> ganti halaman di bawah tirai -> jeda logo singkat -> Fase 2: tirai terangkat.
// Animasi judul & kartu (contentReady) baru dimulai setelah event onExitComplete (tirai 100% hilang dari layar & DOM).
const CURTAIN_ENTER_S = 0.68
const CURTAIN_EXIT_S = 0.9
const COVER_SWAP_MS = 780 // saat tirai sudah menutup penuh
const BRAND_HOLD_MS = 200 // jeda singkat tanpa jeda mati — gerakan terus mengalir

type CurtainFlags = {
  active: boolean
  covered: boolean
  routeReady: boolean
  swapped: boolean
  lifting: boolean
  startPath: string
}

export default function NavigationProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/home/setting') || pathname.startsWith('/login')

  const [renderedChildren, setRenderedChildren] = useState(children)
  const [contentReady, setContentReady] = useState(true)
  const [isPending, setIsPending] = useState(false)
  const [pendingHref, setPendingHref] = useState<string | null>(null)
  const [pendingLabel, setPendingLabel] = useState('')
  const [curtainVisible, setCurtainVisible] = useState(false)
  const [revealKey, setRevealKey] = useState(0)
  const [curtainBgStyle, setCurtainBgStyle] = useState<React.CSSProperties>({ backgroundColor: '#FAF6EE' })

  const latestChildrenRef = useRef(children)
  latestChildrenRef.current = children

  const flags = useRef<CurtainFlags>({ active: false, covered: false, routeReady: false, swapped: false, lifting: false, startPath: pathname })
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const introHolding = useRef(false)

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])
  const later = useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms)
    timers.current.push(t)
    return t
  }, [])

  // Tukar renderedChildren ke halaman baru HANYA jika tirai sudah menutup penuh.
  const trySwapUnderCover = useCallback(() => {
    const f = flags.current
    if (!f.active || f.swapped || !f.covered || !f.routeReady) return
    f.swapped = true
    setRenderedChildren(latestChildrenRef.current)
    later(() => {
      if (!flags.current.active || flags.current.lifting) return
      flags.current.lifting = true
      setCurtainVisible(false)
      // Mulai animasi konten BERSAMAAN saat tirai mulai terangkat (tanpa jeda halaman kosong).
      // Karena gerak konten kecil (fade + y pendek), elemen meluncur lembut tepat di belakang tirai krem.
      setContentReady(true)
    }, BRAND_HOLD_MS)
  }, [later])

  // Dipanggil TEPAT ketika seluruh elemen tirai selesai animasi exit dan sudah di-unmount (100% tidak ada di layar).
  const handleCurtainExitComplete = useCallback(() => {
    if (!flags.current.active || !flags.current.lifting) return
    flags.current = { active: false, covered: false, routeReady: false, swapped: false, lifting: false, startPath: '' }
    clearTimers()
    setIsPending(false)
    setPendingHref(null)
    setRevealKey((k) => k + 1)
    // BARU SEKARANG konten (judul + kartu satu per satu) mulai beranimasi di layar bersih
    setContentReady(true)
  }, [clearTimers])

  const prefetch = useCallback((href: string) => {
    if (isAdmin || !href.startsWith('/')) return
    try { router.prefetch(href) } catch {}
  }, [router, isAdmin])

  const navigate = useCallback((href: string, opts?: NavOptions) => {
    if (!href) return
    if (/^(mailto:|tel:|#)/i.test(href)) return
    if (/^https?:\/\//i.test(href)) {
      window.open(href, '_blank', 'noopener')
      return
    }

    const cleanTarget = href.split('?')[0].split('#')[0].replace(/\/$/, '') || '/home'
    const currentClean = pathnameRef.current.replace(/\/$/, '') || '/home'
    if (cleanTarget === currentClean && !href.includes('?')) return

    clearTimers()
    // Selama halaman lama ditahan di atas sampai tirai menutup penuh, konten lama tetap tampil normal.
    flags.current = {
      active: true,
      covered: false,
      routeReady: false,
      swapped: false,
      lifting: false,
      startPath: pathnameRef.current,
    }

    // Ambil background halaman saat ini supaya layar loading warnanya SAMA dengan background web (bukan hijau)
    try {
      const pageEl = document.querySelector('[data-device="desktop"], [data-device="mobile"]') as HTMLElement | null
      if (pageEl) {
        const cs = getComputedStyle(pageEl)
        setCurtainBgStyle({
          backgroundColor: cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? cs.backgroundColor : '#FAF6EE',
          backgroundImage: cs.backgroundImage !== 'none' ? cs.backgroundImage : undefined,
          backgroundSize: cs.backgroundSize || 'cover',
          backgroundPosition: cs.backgroundPosition || 'center',
          backgroundRepeat: cs.backgroundRepeat || 'no-repeat',
        })
      } else {
        setCurtainBgStyle({ backgroundColor: '#FAF6EE' })
      }
    } catch {
      setCurtainBgStyle({ backgroundColor: '#FAF6EE' })
    }

    setContentReady(false) // halaman baru nanti harus tetap hidden sampai tirai selesai terangkat
    setIsPending(true)
    setPendingHref(href)
    setPendingLabel(opts?.label || '')
    setCurtainVisible(true)

    // Saat tirai menutup penuh: coba swap halaman (jika RSC sudah siap)
    later(() => {
      flags.current.covered = true
      trySwapUnderCover()
    }, COVER_SWAP_MS)

    // Pengaman utama: jika jaringan/server sangat lambat atau request gagal, jangan pernah biarkan konten tersembunyi/tirai nyangkut.
    later(() => {
      const f = flags.current
      if (!f.active) return
      if (!f.swapped) {
        f.swapped = true
        setRenderedChildren(latestChildrenRef.current)
      }
      f.lifting = true
      setCurtainVisible(false)
      // Cadangan jika onExitComplete tertunda
      later(() => {
        if (flags.current.active) {
          flags.current = { active: false, covered: false, routeReady: false, swapped: false, lifting: false, startPath: '' }
          setIsPending(false)
          setPendingHref(null)
          setContentReady(true)
        }
      }, 1300)
    }, 8000)

    router.push(href)
  }, [router, clearTimers, later, trySwapUnderCover])

  const pathnameRef = useRef(pathname)
  pathnameRef.current = pathname

  // Reaksi saat pathname / children berubah
  useEffect(() => {
    if (isAdmin) {
      setRenderedChildren(children)
      setContentReady(true)
      return
    }

    const f = flags.current
    if (f.active) {
      // Tandai RSC halaman tujuan sudah tiba HANYA jika URL sudah berpindah dari halaman awal
      if (pathname !== f.startPath) {
        f.routeReady = true
        trySwapUnderCover()
      }
      return
    }

    // Bukan transisi tombol (contoh: Back/Forward bawaan HP via popstate) -> native, langsung tampil
    setRenderedChildren(children)
    setIsPending(false)
    setPendingHref(null)
    if (!introHolding.current) setContentReady(true)
  }, [pathname, children, isAdmin, trySwapUnderCover])

  // Jika user menekan Back bawaan HP di tengah transisi tirai: batalkan tirai dengan sopan dan ikuti back native
  useEffect(() => {
    if (isAdmin) return
    const onPop = () => {
      if (flags.current.active) {
        flags.current.active = false
        clearTimers()
        setCurtainVisible(false)
        setRenderedChildren(latestChildrenRef.current)
        setIsPending(false)
        setPendingHref(null)
        setContentReady(true)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [isAdmin, clearTimers])

  // Prefetch halaman utama di waktu senggang
  useEffect(() => {
    if (isAdmin) return
    const localTimers: ReturnType<typeof setTimeout>[] = []
    const startPrefetch = () => {
      MAIN_ROUTES.forEach((href, i) => {
        const t = setTimeout(() => {
          try { router.prefetch(href) } catch {}
        }, i * 200)
        localTimers.push(t)
      })
    }
    const initial = setTimeout(startPrefetch, 800)
    localTimers.push(initial)
    return () => localTimers.forEach(clearTimeout)
  }, [isAdmin, router])

  useEffect(() => () => clearTimers(), [clearTimers])

  // Integrasi preloader pertama kali: pegang konten tetap hidden sampai preloader 100% selesai terangkat.
  const handlePreloaderWillShow = useCallback(() => {
    introHolding.current = true
    setContentReady(false)
    later(() => {
      if (introHolding.current) {
        introHolding.current = false
        setContentReady(true)
      }
    }, 4500)
  }, [later])

  const handlePreloaderFinished = useCallback(() => {
    if (!introHolding.current) return
    introHolding.current = false
    setContentReady(true)
  }, [])

  return (
    <NavContext.Provider value={{ navigate, prefetch, isPending, pendingHref, showCurtain: curtainVisible, contentReady, revealDelay: 0, revealKey }}>
      {/* Progress bar tipis emas */}
      <AnimatePresence>
        {isPending && (
          <motion.div
            className="fixed top-0 left-0 right-0 z-[120] h-[3px] pointer-events-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
          >
            <motion.div
              className="h-full origin-left rounded-r-full"
              style={{
                background: 'linear-gradient(90deg, #C08A3E 0%, #F0C97A 50%, #C08A3E 100%)',
                boxShadow: '0 0 12px rgba(240, 201, 122, 0.8)',
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: curtainVisible ? 0.95 : 0.8 }}
              transition={{ duration: 0.9, ease: EASE_LUX }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!isAdmin && <Preloader onWillShow={handlePreloaderWillShow} onFinished={handlePreloaderFinished} />}

      {/* Tirai transisi adegan */}
      <AnimatePresence onExitComplete={handleCurtainExitComplete}>
        {curtainVisible && !isAdmin && (
          <motion.div
            key="route-curtain"
            className="fixed inset-0 z-[100] pointer-events-all overflow-hidden"
            initial={false}
            aria-hidden="true"
          >
            {/* Lapis aksen emas tipis di belakang */}
            <motion.div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, #D8AE5C, #C08A3E, #E3BC6E)' }}
              initial={{ y: '100%' }}
              animate={{ y: '0%', transition: { duration: CURTAIN_ENTER_S, ease: EASE_CURTAIN } }}
              exit={{ y: '-100%', transition: { duration: CURTAIN_EXIT_S, ease: EASE_CURTAIN } }}
            />
            {/* Panel utama: warna & motif background sama dengan halaman */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
              style={curtainBgStyle}
              initial={{ y: '100%' }}
              animate={{ y: '0%', transition: { duration: CURTAIN_ENTER_S, delay: 0.05, ease: EASE_CURTAIN } }}
              exit={{ y: '-100%', transition: { duration: CURTAIN_EXIT_S, delay: 0.06, ease: EASE_CURTAIN } }}
            >
              <motion.div
                className="absolute w-[520px] h-[520px] rounded-full border border-[#1E3124]/[0.06] pointer-events-none"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 1.3, delay: 0.25, ease: EASE_LUX } }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
              />
              <motion.div
                className="absolute w-[340px] h-[340px] rounded-full border border-[#C08A3E]/20 pointer-events-none"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 1.3, delay: 0.3, ease: EASE_LUX } }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
              />

              <motion.div
                className="relative flex flex-col items-center px-6 text-center"
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.3, duration: 0.7, ease: EASE_LUX } }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.35, ease: EASE_LUX } }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#C08A3E]/60" />
                  <span className="text-[10px] font-bold tracking-[0.4em] text-[#B98A2F] uppercase">Rumah Makan</span>
                  <span className="h-px w-8 bg-[#C08A3E]/60" />
                </div>
                <div
                  className="text-[#1E3124] leading-none"
                  style={{ fontFamily: 'var(--font-script), Georgia, serif', fontStyle: 'italic', fontWeight: 600, fontSize: 'clamp(44px, 4.8vw, 68px)' }}
                >
                  Klapa Manis
                </div>
                {pendingLabel && (
                  <motion.div
                    className="mt-4 text-[11px] font-semibold tracking-[0.35em] text-[#B98234] uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.42, duration: 0.5 }}
                  >
                    {pendingLabel}
                  </motion.div>
                )}
                <div className="mt-6 h-[2px] w-32 rounded-full bg-[#E7D9B8] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#C08A3E] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.32, duration: 1.0, ease: EASE_LUX }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Konten halaman (ditahan versi lamanya sampai tirai menutup penuh) */}
      <div style={{ minHeight: '100dvh' }}>
        {renderedChildren}
      </div>
    </NavContext.Provider>
  )
}
