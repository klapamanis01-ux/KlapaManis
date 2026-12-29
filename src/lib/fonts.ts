import localFont from 'next/font/local'

// Font di-self-host dari file lokal proyek — build tidak memanggil Google Fonts sama sekali.
// Lora (normal + italic variabel 400-700) & Plus Jakarta Sans (variabel 400-700).
export const lora = localFont({
  src: [
    { path: '../assets/fonts/Lora-Variable.woff2', weight: '400 700', style: 'normal' },
    { path: '../assets/fonts/Lora-Italic-Variable.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-lora',
  display: 'swap',
})

export const jakarta = localFont({
  src: [{ path: '../assets/fonts/PlusJakartaSans-Variable.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-jakarta',
  display: 'swap',
})

export const brandFontClasses = {
  serif: 'font-serif-brand',
  sans: 'font-sans-brand',
  script: 'font-script-brand',
}
