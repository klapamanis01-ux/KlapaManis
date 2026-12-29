import { headers } from 'next/headers'

// Server-side: true = tampilan desktop (desktop/laptop & TABLET), false = HP.
// Tablet (iPad, Android tablet tanpa kata 'Mobile', Galaxy Tab, dll.) sengaja mengikuti tampilan desktop
// karena tampilan HP (kartu satu kolom sempit) tidak cocok di layar tablet.
export function isDesktopRequest(): boolean {
  const ua = (headers().get('user-agent') || '').toLowerCase()

  // 1. Penanda eksplisit tablet -> pakai tampilan desktop
  if (/(ipad|tablet|playbook|silk|kindle fire|nexus 7|nexus 9|nexus 10|galaxy tab|sm-t\d|lenovo tab|matepad)/.test(ua)) {
    return true
  }

  // 2. Android tanpa kata 'mobile' = tablet Android (HP Android selalu menyertakan 'Mobile' di UA-nya)
  if (ua.includes('android') && !ua.includes('mobile')) {
    return true
  }

  // 3. Penanda HP -> tampilan mobile/HP
  if (/(mobi|iphone|ipod|blackberry|iemobile|opera mini|windows phone)/.test(ua)) {
    return false
  }

  // 4. Desktop/laptop & iPadOS mode desktop (terbaca sebagai Macintosh) -> desktop
  return true
}
