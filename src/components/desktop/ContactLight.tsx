'use client'
import { motion } from 'framer-motion'
import ContactUs from '../ContactUs'
import LightHeader from './LightHeader'
import type { SearchItem } from './OneScreenShell'
import type { UiLabels, DesktopFonts } from '@/lib/siteInfo'
import { useNavMotion } from '../motion/NavigationProvider'
import { EASE_LUX } from '../motion/ease'

export default function ContactLight({ brandTitle, brandSub, brandTagline, bg, eyebrow, title1, title2, titleFallback, contact, mapsUrl, address, hours, location, searchItems, reservasiHref, ui, fonts, logoUrl }: {
  brandTitle: string
  brandSub: string
  brandTagline: string
  bg: string
  eyebrow: string
  title1: string
  title2: string
  titleFallback: string
  contact: { whatsapp: string; instagram: string; tiktok: string; title?: string; subtitle?: string; whatsappDisplay: string; instagramDisplay: string; tiktokDisplay: string }
  mapsUrl: string
  address: string
  hours: string
  location: string
  searchItems: SearchItem[]
  reservasiHref: string
  ui: UiLabels
  fonts: DesktopFonts
  logoUrl: string
}) {
  const { revealDelay } = useNavMotion()
  const base = revealDelay
  const mapSrc = mapsUrl || (address ? `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed` : '')

  return (
    <div data-device="desktop" className={`h-[100dvh] w-full overflow-hidden relative flex flex-col ${fonts.sans}`} style={{ background: bg }}>
      <LightHeader brandTitle={brandTitle} brandSub={brandSub} active="contact" searchItems={searchItems} reservasiHref={reservasiHref} ui={ui} fonts={fonts} logoUrl={logoUrl} />

      <div className="flex-1 min-h-0 w-full relative flex">
        <div className="w-[66%] h-full flex flex-col pl-[5%] pr-5 xl:pr-8 pb-5">
          <div className="flex-1 min-h-0 flex flex-col pt-3 xl:pt-5 no-scrollbar overflow-y-auto">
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

            <div className="overflow-hidden mt-1.5 shrink-0">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: base + 0.12, ease: EASE_LUX }}
                className={`${fonts.serif} font-bold leading-[1.14] text-[#1E3124]`}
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

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4 items-start shrink-0">
              {/* Kartu kontak sosial (tanpa judul dobel) */}
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: base + 0.2, ease: EASE_LUX }}
                className="rounded-3xl px-4 py-2 bg-white/85 backdrop-blur border border-[#EFE7D3] shadow-[0_14px_36px_rgba(30,49,36,0.08)]"
              >
                <ContactUs settings={contact} showHeader={false} />
              </motion.div>

              {/* Kartu info kunjungan */}
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.95, delay: base + 0.28, ease: EASE_LUX }}
                className="rounded-3xl p-5 space-y-4 bg-[#FCF6E8] border border-[#EFE7D3] shadow-[0_14px_36px_rgba(30,49,36,0.07)]"
              >
                <div>
                  <h3 className={`${fonts.serif} text-lg font-bold text-[#1E3124]`}>{ui.visitInfo}</h3>
                  <div className="mt-2 h-[2px] w-10 rounded-full bg-[#C08A3E]" />
                </div>

                {address && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: base + 0.5, duration: 0.9, ease: EASE_LUX }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#C08A3E]/12 grid place-items-center shrink-0 text-[#C08A3E]">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                      </svg>
                    </span>
                    <div className="pt-0.5">
                      <div className="text-[11px] font-bold tracking-wider text-[#9A8B7A] uppercase">Alamat</div>
                      <p className="text-[13px] text-[#1E3124]/85 leading-relaxed mt-0.5">{address}</p>
                    </div>
                  </motion.div>
                )}

                {hours && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: base + 0.65, duration: 0.9, ease: EASE_LUX }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#C08A3E]/12 grid place-items-center shrink-0 text-[#C08A3E]">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <div className="pt-0.5">
                      <div className="text-[11px] font-bold tracking-wider text-[#9A8B7A] uppercase">{ui.hoursPrefix}</div>
                      <p className="text-[13px] text-[#1E3124]/85 leading-relaxed mt-0.5">{hours}</p>
                    </div>
                  </motion.div>
                )}

                {!address && !hours && (
                  <p className="text-xs text-[#9A8B7A] leading-relaxed">Alamat & jam buka bisa diisi di Setting → Umum.</p>
                )}

                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#B98234] hover:text-[#8A5A2B] group pt-1"
                  >
                    Buka Google Maps
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </a>
                )}
              </motion.div>
            </div>

            <div className="flex-1 min-h-[8px]" />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, delay: base + 0.7 }}
              className="flex items-center gap-4 pt-3 shrink-0"
            >
              {location && (
                <span className="flex items-center gap-1.5 font-semibold shrink-0 whitespace-nowrap max-w-[60%] truncate" style={{ fontSize: 12.5, color: 'rgba(30,49,36,0.72)' }}>
                  <svg className="w-3.5 h-3.5 shrink-0 text-[#C08A3E]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                  </svg>
                  {location}
                </span>
              )}
              <span className="h-px w-10 shrink-0" style={{ backgroundColor: '#C08A3E' }} />
              <span className="min-w-0">
                <span className="block text-[12px] font-bold text-[#B98A2F] truncate">{brandTitle || 'Klapa Manis'}</span>
                {brandTagline && <span className="block text-[11px] text-[#1E3124]/60 truncate">{brandTagline}</span>}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Kanan: peta diagonal atau ilustrasi brand */}
        <div className="w-[34%] h-full relative">
          <div className="absolute inset-0 overflow-hidden bg-[#1E3124]" style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}>
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: base + 0.15, ease: EASE_LUX }}
              className="absolute inset-0"
            >
              {mapSrc ? (
                <iframe
                  title="Peta lokasi"
                  src={mapSrc}
                  className="w-full h-full"
                  style={{ border: 0, filter: 'saturate(0.85) contrast(1.02)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center px-10 relative overflow-hidden"
                  style={{ background: 'radial-gradient(circle at 50% 40%, #2A4734 0%, #1E3124 70%)' }}
                >
                  <div className="absolute w-80 h-80 rounded-full border border-white/10" />
                  <div className="absolute w-56 h-56 rounded-full border border-[#E4B862]/20" />
                  <div className="relative w-14 h-14 rounded-full bg-[#C08A3E] grid place-items-center shadow-lg">
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2a7.5 7.5 0 00-7.5 7.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5A7.5 7.5 0 0012 2zm0 10a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                  </div>
                  <div className="relative mt-5 font-script-brand text-4xl text-[#FAF6EE]">Klapa Manis</div>
                  <p className="relative mt-3 text-xs text-white/60 leading-relaxed max-w-[220px]">
                    Isi alamat di Setting → Umum untuk menampilkan peta lokasi di sini.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
