'use client'
import { motion } from 'framer-motion'

type ContactSettings = {
  whatsapp: string
  instagram: string
  tiktok: string
  title?: string
  subtitle?: string
  whatsappDisplay?: string
  instagramDisplay?: string
  tiktokDisplay?: string
}

function formatWaPretty(wa: string): string {
  const digits = wa.replace(/[^0-9]/g, '')
  if (digits.startsWith('62') && digits.length >= 10 && digits.length <= 15) {
    const rest = digits.slice(2)
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`.replace(/-$/, '')
  }
  return digits ? `+${digits}` : ''
}

export default function ContactUs({ settings, showHeader = true, hideEmpty = false }: { settings: ContactSettings; showHeader?: boolean; hideEmpty?: boolean }) {
  const wa = settings.whatsapp || ''
  const ig = settings.instagram || ''
  const tt = settings.tiktok || ''
  const title = settings.title || 'Hubungi Kami'
  const subtitle = settings.subtitle || ''

  const contacts = [
    {
      name: 'WhatsApp',
      display: settings.whatsappDisplay || (wa ? formatWaPretty(wa) : ''),
      icon: (
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      href: wa ? `https://wa.me/${wa.replace(/[^0-9]/g, '')}` : '',
      color: '#25D366',
    },
    {
      name: 'Instagram',
      display: settings.instagramDisplay || (ig ? '@' + ig.replace(/https?:\/\/(www\.)?instagram\.com\//, '').split('?')[0].split('/')[0].replace(/^@+/, '') : ''),
      icon: (
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
      href: ig,
      color: '#E4405F',
    },
    {
      name: 'TikTok',
      display: settings.tiktokDisplay || (tt ? '@' + tt.replace(/https?:\/\/(www\.)?tiktok\.com\//, '').split('?')[0].split('/')[0].replace(/^@+/, '') : ''),
      icon: (
        <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
        </svg>
      ),
      href: tt,
      color: '#000000',
    },
  ]

  const visibleContacts = hideEmpty ? contacts.filter((c) => c.href) : contacts

  if (hideEmpty && visibleContacts.length === 0) {
    return (
      <div className="py-4 px-2 text-center">
        <div className="font-serif-brand text-lg font-semibold text-[#1E3124]">Kami Siap Menyambut Anda</div>
        <p className="mt-1.5 text-xs text-[#1E3124]/65 leading-relaxed">
          Informasi nomor dan media sosial resmi dapat dilihat di halaman ini setelah diperbarui.
        </p>
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center ${showHeader ? 'gap-4 py-6' : 'gap-2.5 py-3'}`}>
      {showHeader && (
        <>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E3124]" style={{textShadow: '0 1px 2px rgba(30,49,36,0.3)'}}>{title}</h2>
          {subtitle && <p className="text-sm text-[#1E3124]/60 text-center max-w-sm -mt-2">{subtitle}</p>}
        </>
      )}
      {!showHeader && subtitle && <p className="text-xs text-[#1E3124]/60 text-center">{subtitle}</p>}
      <div className="flex flex-col gap-2.5 w-full max-w-sm">
        {visibleContacts.map((c, idx) => (
          c.href ? (
            <motion.a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.14, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3.5 px-4 py-2.5 rounded-2xl border border-[#E8E0C8] bg-white shadow-[0_6px_20px_rgba(30,49,36,0.07)] hover:border-[#C08A3E]/60 hover:shadow-[0_10px_28px_rgba(30,49,36,0.12)] transition-colors group"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1E3124] shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <div className="w-5 h-5 [&>svg]:w-5 [&>svg]:h-5">{c.icon}</div>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-[11px] font-bold text-[#9A8B7A]">{c.name}</span>
                <span className="text-sm font-semibold text-[#1E3124] truncate">{c.display}</span>
              </div>
              <span className="text-[#C08A3E] text-sm opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">↗</span>
            </motion.a>
          ) : (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.14, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5 px-4 py-2.5 rounded-2xl border border-dashed border-[#E8E0C8] bg-white/50 opacity-60"
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1E3124]/20 shrink-0">
                <div className="w-5 h-5 [&>svg]:w-5 [&>svg]:h-5">{c.icon}</div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-bold text-[#9A8B7A]">{c.name}</span>
                <span className="text-xs font-semibold text-[#1E3124]/60">Belum diatur</span>
              </div>
            </motion.div>
          )
        ))}
      </div>
    </div>
  )
}
