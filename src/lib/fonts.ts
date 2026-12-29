import { Inter, Playfair_Display, Great_Vibes, Lora, Plus_Jakarta_Sans } from 'next/font/google'

// SATU sumber font untuk seluruh aplikasi.
// Variabel asli (--font-sans, --font-serif, --font-script) tetap dipakai MOBILE dan elemen bersama.
// Variabel baru khusus DESKTOP: Lora (--font-serif-desktop) & Plus Jakarta Sans (--font-sans-desktop).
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

export const loraDesktop = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif-desktop',
  display: 'swap',
})

export const jakartaDesktop = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-desktop',
  display: 'swap',
})

export const loraMob = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif-mob',
  display: 'swap',
})

export const jakartaMob = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-mob',
  display: 'swap',
})

// Class ini hanya diteruskan ke komponen desktop melalui brandFontClasses.
export const brandFontClasses = {
  serif: 'font-serif-brand',
  sans: 'font-sans-brand',
  script: 'font-script-brand',
}
