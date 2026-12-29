'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, animate } from 'framer-motion'
import { EASE_CURTAIN, EASE_LUX } from './ease'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect
const SESSION_KEY = 'km_intro_seen_v1'
const DURATION = 1.4

export default function Preloader({ onRevealDelay }: { onRevealDelay: (delay: number) => void }) {
  const [visible, setVisible] = useState(true)
  const [runAnim, setRunAnim] = useState(false)
  const [pct, setPct] = useState(0)
  const initRef = useRef(false)

  // Layout effect sebelum paint: tentukan sekali saja apakah sesi ini perlu preloader.
  // Dijaga initRef supaya aman terhadap double-invoke React StrictMode.
  useIsoLayoutEffect(() => {
    if (initRef.current) return
    initRef.current = true

    let seen = false
    try { seen = sessionStorage.getItem(SESSION_KEY) === '1' } catch {}
    if (seen) {
      setVisible(false)
      return
    }
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch {}
    onRevealDelay(DURATION + 0.2)
    setRunAnim(true)
  }, [onRevealDelay])

  // Animasi counter & timer terpisah — aman di-stop & dijalankan ulang oleh StrictMode.
  useEffect(() => {
    if (!runAnim) return
    const controls = animate(0, 100, {
      duration: DURATION,
      // Ease-in-out halus agar angka berjalan merata 0 -> 100 (tidak melompat ke 94% di awal)
      ease: [0.42, 0, 0.58, 1],
      onUpdate: (v) => setPct(Math.round(v)),
    })
    const t = setTimeout(() => setVisible(false), DURATION * 1000)
    return () => {
      controls.stop()
      clearTimeout(t)
    }
  }, [runAnim])

  const dismiss = () => {
    setVisible(false)
    onRevealDelay(0)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="km-preloader"
          className="fixed inset-0 z-[130] pointer-events-all overflow-hidden"
          initial={false}
          onClick={dismiss}
          role="status"
          aria-label="Memuat Klapa Manis"
        >
          {/* Lapis emas di belakang */}
          <motion.div
            className="absolute inset-0 bg-[#C08A3E]"
            exit={{ y: '-100%', transition: { duration: 0.95, ease: EASE_CURTAIN } }}
          />
          {/* Panel krem utama */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF6EE] text-[#1E3124] px-6 overflow-hidden"
            exit={{ y: '-100%', transition: { duration: 1.0, delay: 0.06, ease: EASE_CURTAIN } }}
          >
            <motion.div
              className="flex flex-col items-center text-center"
              exit={{ opacity: 0, y: -30, transition: { duration: 0.45, ease: EASE_LUX } }}
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: EASE_LUX }}
                className="text-[11px] font-bold tracking-[0.42em] text-[#B98A2F] uppercase"
              >
                Rumah Makan
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.12, ease: EASE_LUX }}
                className="mt-2 leading-none text-[#1E3124]"
                style={{ fontFamily: 'var(--font-script), cursive', fontSize: 'clamp(56px, 10vw, 96px)' }}
              >
                Klapa Manis
              </motion.h1>

              <div className="mt-5 h-[2px] w-52 bg-[#E7D9B8] rounded-full overflow-hidden relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#C08A3E] to-[#E4B862] origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: DURATION, ease: [0.42, 0, 0.58, 1] }}
                />
              </div>

              <div className="mt-4 flex items-center gap-3 text-[#1E3124]/60">
                <span className="text-[11px] tracking-[0.25em] uppercase">Menyiapkan hidangan</span>
                <span className="font-serif-brand text-lg font-bold text-[#1E3124] tabular-nums min-w-[3ch] text-right">
                  {pct}%
                </span>
              </div>
            </motion.div>

            <div className="absolute bottom-6 text-[10px] tracking-[0.2em] text-[#9A8B7A] uppercase">
              Ketuk untuk lanjut
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
