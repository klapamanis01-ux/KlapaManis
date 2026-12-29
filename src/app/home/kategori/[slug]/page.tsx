import { getLandingSettings, getAllMenus, getCategoryItems } from '@/lib/promoRepo'
import KategoriClient from '@/components/KategoriClient'
import PageTransition from '@/components/PageTransition'
import MobileHero from '@/components/MobileHero'
import CategoryShowcase from '@/components/desktop/CategoryShowcase'
import { isDesktopRequest } from '@/lib/device'
import { brandFontClasses } from '@/lib/fonts'
import { toSearchItems, bgCss, getUiLabels, getPageBg, asImageUrl, getLogoUrl } from '@/lib/siteInfo'
export const dynamic = 'force-dynamic'

const DEFAULT_DESC: Record<string, string> = {
  makanan: 'Rasakan kelezatan hidangan Nusantara yang dimasak dengan cinta dan cita rasa autentik.',
  minuman: 'Segarkan harimu dengan pilihan minuman dari kelapa hingga kopi khas Klapa Manis.',
  paket: 'Pilihan hemat untuk keluarga dan momen kebersamaan.',
}
const DEFAULT_TITLE1: Record<string, string> = {
  makanan: 'Hidangan Nusantara',
  minuman: 'Minuman',
  paket: 'Paket Hemat',
}
const DEFAULT_TITLE2: Record<string, string> = {
  makanan: 'untuk Setiap Momen',
  minuman: 'Segar Setiap Saat',
  paket: 'untuk Kebersamaan',
}

const LABEL: Record<string,string> = { makanan:'Makanan', minuman:'Minuman', paket:'Paket' }

export default async function KategoriPage({ params }: { params: { slug: string } }){
  const slug = params.slug.toLowerCase()
  const kategori = LABEL[slug] || slug
  const desktop = isDesktopRequest()

  // Semua query berjalan paralel & sudah di-cache (invalidasi otomatis dari admin)
  const [settings, itemsWithPhotos, allMenus] = await Promise.all([
    getLandingSettings().catch(()=> ({} as Record<string,string>)),
    getCategoryItems(kategori).catch(()=>[]),
    desktop ? getAllMenus().catch(() => []) : Promise.resolve([]),
  ])

  const heroImage = settings['promo_landing.hero_image'] || ''
  const heroTitle = settings['promo_landing.hero_title'] || ''
  const heroSubtitle = settings['promo_landing.hero_subtitle'] || ''

  if (desktop) {
    const dishes = itemsWithPhotos.map((it: any) => ({
      id: it.id, nama: it.nama, deskripsi: it.deskripsi || null, harga: it.harga,
      diskon: it.diskon, photoUrl: it.photoUrl, desktopPhotoUrl: it.desktopPhotoUrl || null, photos: it.photos || [],
    }))
    const wa = settings['promo_landing.whatsapp'] || ''
    const desc = settings[`desktop.desc_${slug}`] || DEFAULT_DESC[slug] || `Jelajahi pilihan ${kategori.toLowerCase()} terbaik dari dapur kami.`
    return (
      <PageTransition>
        <CategoryShowcase
          brandTitle={settings['site.title'] || 'Klapa Manis'}
          brandSub={settings['desktop.home_brand_sub'] || 'RUMAH MAKAN'}
          brandTagline={settings['desktop.home_tagline'] || 'Rasa Nusantara, Hangatnya Kebersamaan.'}
          active={slug === 'makanan' || slug === 'minuman' || slug === 'paket' ? (slug as any) : 'home'}
          bg={bgCss(getPageBg(settings, slug).left, '#FAF6EE')}
          eyebrow={`MENU ${kategori.toUpperCase()}`}
          title1={settings[`desktop.title1_${slug}`] || DEFAULT_TITLE1[slug] || ''}
          title2={settings[`desktop.title2_${slug}`] || DEFAULT_TITLE2[slug] || ''}
          titleFallback={kategori}
          description={desc}
          items={dishes}
          location={settings['contact_us.address'] || 'Gronggong, Cirebon'}
          signature={settings['desktop.home_signature'] || 'Lebih dari Sekadar Makan'}
          scriptFont={brandFontClasses.script}
          searchItems={toSearchItems(allMenus as any)}
          reservasiHref={wa ? `https://wa.me/${wa.replace(/[^0-9]/g, '')}` : ''}
          ui={getUiLabels(settings)}
          fonts={{ serif: brandFontClasses.serif, sans: brandFontClasses.sans }}
          coverPhotoProp={asImageUrl(getPageBg(settings, slug).right) || undefined}
          logoUrl={getLogoUrl(settings)}
        />
      </PageTransition>
    )
  }

  const cardShow = settings['promo_landing.menu_card_show'] !== '0'
  const overlay = Number(settings['promo_landing.menu_card_overlay']||0.45)
  const bgColor = settings['promo_landing.bg_color'] || '#FAF7F2'
  const rawCardBg = settings['promo_landing.menu_card_bg'] || '#FFFFFF'
  const hexToRgba = (hex:string, a:number)=>{ const h=hex.replace('#',''); const r=parseInt(h.length===3?h[0]+h[0]:h.slice(0,2),16); const g=parseInt(h.length===3?h[1]+h[1]:h.slice(2,4),16); const b=parseInt(h.length===3?h[2]+h[2]:h.slice(4,6),16); return `rgba(${r},${g},${b},${a})` }
  const cardBg = rawCardBg.startsWith('#') ? hexToRgba(rawCardBg, overlay) : rawCardBg.includes('rgba') ? rawCardBg.replace(/rgba\(([^,]+,[^,]+,[^,]+,)[^)]+\)/, `rgba($1${overlay})`) : rawCardBg
  const titleShadow = settings['promo_landing.title_shadow'] || '0 3px 12px rgba(0,0,0,0.9)'
  const descShadow = settings['promo_landing.desc_shadow'] || '0 2px 8px rgba(0,0,0,0.8)'
  const isWhiteCard = rawCardBg.toLowerCase().includes('255,255,255') || rawCardBg.toLowerCase() === '#ffffff' || rawCardBg.toLowerCase() === '#fff' || rawCardBg.toLowerCase() === 'white'
  const namaColor = settings['promo_landing.menuCardTextColor'] || (isWhiteCard ? '#1E3124' : '#ffffff')
  const descColor = settings['promo_landing.menuDescColor'] || (isWhiteCard ? 'rgba(30,49,36,0.7)' : 'rgba(255,255,255,0.9)')

  return (
    <PageTransition>
      <div data-device="mobile" className="w-full min-h-screen relative overflow-x-hidden" style={{ backgroundColor: bgColor }}>
        <MobileHero heroImage={heroImage} heightClass="h-[44svh]" />

        <div
          className="min-h-[62svh] mt-[38svh] relative z-10 rounded-t-[32px] overflow-hidden pb-[calc(2rem+env(safe-area-inset-bottom))]"
          style={{ backgroundColor: bgColor, boxShadow: '0 -12px 36px rgba(30,49,36,0.14)' }}
        >
          {(heroTitle || heroSubtitle) && (
            <div className="max-w-6xl mx-auto px-5 pt-4 pb-1 w-full text-[#1E3124]">
              {heroTitle && <h1 className="font-serif text-xl font-bold leading-tight">{heroTitle}</h1>}
              {heroSubtitle && <p className="text-xs text-[#1E3124]/70 italic mt-1">{heroSubtitle}</p>}
            </div>
          )}
          <div className="px-4 sm:px-6 py-3 space-y-3 max-w-5xl mx-auto">
            <div className="flex items-center justify-between px-1 pt-1 pb-1">
              <h2 className="font-serif text-lg font-bold text-[#1E3124]">Menu {kategori}</h2>
              <span className="text-xs font-semibold text-[#9A8B7A]">{itemsWithPhotos.length} pilihan</span>
            </div>
            {itemsWithPhotos.length===0 ? (
              <div className="rounded-2xl border border-[#EEE8D8] bg-white p-6 text-center text-[#9A8B7A] text-sm">Belum ada {kategori.toLowerCase()}</div>
            ) : (
              <KategoriClient items={itemsWithPhotos as any} cardBg={cardBg} cardShadow="" titleShadow={titleShadow} descShadow={descShadow} isWhiteCard={isWhiteCard} namaColor={namaColor} descColor={descColor} cardShow={cardShow} />
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
