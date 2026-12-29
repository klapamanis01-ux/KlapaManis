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
  revealDelay: number
  revealKey: number
}

const NavContext = createContext<NavContextValue>({
  navigate: () => {},
  prefetch: () => {},
  isPending: false,
  pendingHref: null,
  showCurtain: false,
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

// Pengaturan ritme satu aliran sinematik (detik/ms):
const CURTAIN_ENTER_S = 0.58
const CURTAIN_EXIT_S = 0.85
const MIN_SCENE_MS = 820 // total waktu minimal dari klik sampai tirai mulai terangkat

export default function NavigationProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/home/setting') || pathname.startsWith('/login')

  const [isPending, setIsPending] = useState(false)
  const [pendingHref, setPendingHref] = useState<string | null>(null)
  const [pendingLabel, setPendingLabel] = useState('')
  const [curtainVisible, setCurtainVisible] = useState(false)
  const [revealDelay, setRevealDelay] = useState(0)
  const [revealKey, setRevealKey] = useState(0)

  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const curtainShownAt = useRef(0)
  const curtainForNav = useRef(false)
  const navToken = useRef(0)
  const prevPath = useRef(pathname)
  const pathnameRef = useRef(pathname)
  pathnameRef.current = pathname

  const clearTimers = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    if (safetyTimer.current) clearTimeout(safetyTimer.current)
    hideTimer.current = null
    safetyTimer.current = null
  }, [])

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
    ++navToken.current
    curtainForNav.current = true
    curtainShownAt.current = performance.now()

    setIsPending(true)
    setPendingHref(href)
    setPendingLabel(opts?.label || '')
    setCurtainVisible(true)

    // Pengaman agar tirai tidak pernah nyangkut jika request gagal/terhenti
    safetyTimer.current = setTimeout(() => {
      setCurtainVisible(false)
      setIsPending(false)
      setPendingHref(null)
      setRevealDelay(0)
      curtainForNav.current = false
    }, 12000)

    router.push(href)
  }, [router, clearTimers])

  // Saat pathname berubah = halaman baru SUDAH termount di React tree.
  // Untuk transisi tombol: tunggu beat brand singkat lalu angkat tirai bersamaan dengan animasi elemen di dalamnya.
  // Untuk Back/Forward bawaan HP (popstate): langsung native tanpa tirai.
  useEffect(() => {
    if (isAdmin) return
    if (prevPath.current === pathname) return
    prevPath.current = pathname

    clearTimers()
    setRevealKey((k) => k + 1)

    if (curtainForNav.current) {
      const elapsed = performance.now() - curtainShownAt.current
      const waitMore = Math.max(0, MIN_SCENE_MS - elapsed)
      // Elemen halaman mulai mengalir tepat saat tirai mulai terangkat (overlap, bukan menunggu habis)
      setRevealDelay(waitMore / 1000 + 0.12)
      hideTimer.current = setTimeout(() => {
        setCurtainVisible(false)
        setIsPending(false)
        setPendingHref(null)
        curtainForNav.current = false
      }, waitMore)
    } else {
      setRevealDelay(0.02)
      setCurtainVisible(false)
      setIsPending(false)
      setPendingHref(null)
      curtainForNav.current = false
    }
  }, [pathname, isAdmin, clearTimers])

  // Prefetch halaman utama di waktu senggang
  useEffect(() => {
    if (isAdmin) return
    const timers: ReturnType<typeof setTimeout>[] = []
    const startPrefetch = () => {
      MAIN_ROUTES.forEach((href, i) => {
        const t = setTimeout(() => {
          try { router.prefetch(href) } catch {}
        }, i * 200)
        timers.push(t)
      })
    }
    const initial = setTimeout(startPrefetch, 800)
    timers.push(initial)
    return () => timers.forEach(clearTimeout)
  }, [isAdmin, router])

  useEffect(() => () => clearTimers(), [clearTimers])

  const handleRevealDelay = useCallback((d: number) => {
    setRevealDelay(d)
  }, [])

  return (
    <NavContext.Provider value={{ navigate, prefetch, isPending, pendingHref, showCurtain: curtainVisible, revealDelay, revealKey }}>
      {/* Progress bar tipis emas di tepi atas */}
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
              animate={{ scaleX: curtainVisible ? 0.92 : 0.7 }}
              transition={{ duration: curtainVisible ? 0.9 : 0.3, ease: EASE_LUX }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!isAdmin && <Preloader onRevealDelay={handleRevealDelay} />}

      {/* Tirai transisi adegan */}
      <AnimatePresence>
        {curtainVisible && !isAdmin && (
          <motion.div
            key="route-curtain"
            className="fixed inset-0 z-[100] pointer-events-all overflow-hidden"
            initial={false}
            aria-hidden="true"
          >
            {/* Lapis aksen emas */}
            <motion.div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, #C08A3E, #E4B862, #B98234)' }}
              initial={{ y: '100%' }}
              animate={{ y: '0%', transition: { duration: CURTAIN_ENTER_S, ease: EASE_CURTAIN } }}
              exit={{ y: '-100%', transition: { duration: CURTAIN_EXIT_S, ease: EASE_CURTAIN } }}
            />
            {/* Panel utama hijau tua */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(60, 98, 72, 0.45) 0%, rgba(30, 49, 36, 0) 58%), linear-gradient(160deg, #162A1E 0%, #1E3124 55%, #122117 100%)',
              }}
              initial={{ y: '100%' }}
              animate={{ y: '0%', transition: { duration: CURTAIN_ENTER_S, delay: 0.045, ease: EASE_CURTAIN } }}
              exit={{ y: '-100%', transition: { duration: CURTAIN_EXIT_S, delay: 0.05, ease: EASE_CURTAIN } }}
            >
              {/* Ornamen lingkaran lembut */}
              <motion.div
                className="absolute w-[520px] h-[520px] rounded-full border border-white/[0.06] pointer-events-none"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 1.3, delay: 0.2, ease: EASE_LUX } }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
              />
              <motion.div
                className="absolute w-[340px] h-[340px] rounded-full border border-[#E4B862]/12 pointer-events-none"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 1.3, delay: 0.28, ease: EASE_LUX } }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
              />

              <motion.div
                className="relative flex flex-col items-center px-6 text-center"
                initial={{ opacity: 0, y: 26, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.26, duration: 0.65, ease: EASE_LUX } }}
                exit={{ opacity: 0, y: -28, transition: { duration: 0.38, ease: EASE_LUX } }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-8 bg-[#E4B862]/70" />
                  <span className="text-[10px] font-bold tracking-[0.4em] text-[#E4B862] uppercase">Rumah Makan</span>
                  <span className="h-px w-8 bg-[#E4B862]/70" />
                </div>
                <div
                  className="text-[#FAF6EE] leading-none"
                  style={{ fontFamily: 'var(--font-script), cursive', fontSize: 'clamp(50px, 6vw, 78px)' }}
                >
                  Klapa Manis
                </div>
                {pendingLabel && (
                  <motion.div
                    className="mt-4 text-[11px] font-semibold tracking-[0.35em] text-[#E4B862]/90 uppercase"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.38, duration: 0.5 }}
                  >
                    {pendingLabel}
                  </motion.div>
                )}
                <div className="mt-6 h-[2px] w-32 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#E4B862] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3, duration: 0.85, ease: EASE_LUX }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Isi halaman tidak diredup/diblur */}
      <div style={{ minHeight: '100dvh' }}>
        {children}
      </div>
    </NavContext.Provider>
  )
}
