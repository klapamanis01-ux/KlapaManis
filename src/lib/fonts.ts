import { Inter, Playfair_Display, Great_Vibes } from 'next/font/google'

// SATU sumber font untuk seluruh aplikasi.
// Jangan panggil next/font/google di masing-masing page.tsx — itu membuat hash class
// berbeda antar halaman dan menyebabkan font gagal muncul saat navigasi client-side.
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const playfair = Playfair_Display({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
})

// Class helper yang bisa diteruskan ke props lama (fonts.serif, fonts.sans, scriptFont).
export const brandFontClasses = {
  serif: 'font-serif-brand',
  sans: 'font-sans-brand',
  script: 'font-script-brand',
}
