import { getLandingSettings, getAllMenus, getGalleryItems } from '@/lib/promoRepo'
import GalleryClient from '@/components/GalleryClient'
import PageTransition from '@/components/PageTransition'
import MobileHero from '@/components/MobileHero'
import GalleryLight from '@/components/desktop/GalleryLight'
import { isDesktopRequest } from '@/lib/device'
import { brandFontClasses } from '@/lib/fonts'
import { toSearchItems, bgCss, getUiLabels, getPageBg, asImageUrl, getLogoUrl } from '@/lib/siteInfo'
export const dynamic = 'force-dynamic'

export default async function GalleryPage(){
  const desktop = isDesktopRequest()

  const [settings, items, allMenus] = await Promise.all([
    getLandingSettings().catch(()=> ({} as Record<string,string>)),
    getGalleryItems().catch(()=>[]),
    desktop ? getAllMenus().catch(() => []) : Promise.resolve([]),
  ])

  const heroImage = settings['promo_landing.hero_image'] || ''
  const heroTitle = settings['promo_landing.hero_title'] || ''
  const heroSubtitle = settings['promo_landing.hero_subtitle'] || ''
  const bgColor = settings['promo_landing.bg_color'] || '#FAF7F2'
  const rawCardBg = settings['promo_landing.menu_card_bg'] || '#FFFFFF'
  const overlay = Number(settings['promo_landing.menu_card_overlay']||0.45)
  const hexToRgba = (hex:string, a:number)=>{ const h=hex.replace('#',''); const r=parseInt(h.length===3?h[0]+h[0]:h.slice(0,2),16); const g=parseInt(h.length===3?h[1]+h[1]:h.slice(2,4),16); const b=parseInt(h.length===3?h[2]+h[2]:h.slice(4,6),16); return `rgba(${r},${g},${b},${a})` }
  const cardBg = rawCardBg.startsWith('#') ? hexToRgba(rawCardBg, overlay) : rawCardBg.includes('rgba') ? rawCardBg.replace(/rgba\(([^,]+,[^,]+,[^,]+,)[^)]+\)/, `rgba($1${overlay})`) : rawCardBg
  const isWhiteCard = rawCardBg.toLowerCase().includes('255,255,255') || rawCardBg.toLowerCase() === '#ffffff' || rawCardBg.toLowerCase() === '#fff' || rawCardBg.toLowerCase() === 'white'
  const namaColor = settings['promo_landing.menuCardTextColor'] || (isWhiteCard ? '#1E3124' : '#ffffff')
  const descColor = settings['promo_landing.menuDescColor'] || (isWhiteCard ? 'rgba(30,49,36,0.7)' : 'rgba(255,255,255,0.9)')

  if (desktop) {
    const wa = settings['promo_landing.whatsapp'] || ''
    return (
      <PageTransition>
        <GalleryLight
          brandTitle={settings['site.title'] || 'Klapa Manis'}
          brandSub={settings['desktop.home_brand_sub'] || 'RUMAH MAKAN'}
          logoUrl={getLogoUrl(settings)}
          brandTagline={settings['desktop.home_tagline'] || 'Rasa Nusantara, Hangatnya Kebersamaan.'}
          bg={bgCss(getPageBg(settings, 'gallery').left, '#FAF6EE')}
          eyebrow={settings['desktop.eyebrow_gallery'] || 'GALERI KAMI'}
          title1={settings['desktop.title1_gallery'] || 'Momen Istimewa'}
          title2={settings['desktop.title2_gallery'] || 'di Klapa Manis'}
          titleFallback="Gallery"
          description={settings['desktop.desc_gallery'] || ''}
          items={(items as any[]).map((it: any) => ({ id: it.id, imageUrl: it.imageUrl, title: it.title, deskripsi: it.deskripsi }))}
          location={settings['contact_us.address'] || 'Gronggong, Cirebon'}
          searchItems={toSearchItems(allMenus as any)}
          reservasiHref={wa ? `https://wa.me/${wa.replace(/[^0-9]/g, '')}` : ''}
          ui={getUiLabels(settings)}
          fonts={{ serif: brandFontClasses.serif, sans: brandFontClasses.sans }}
          coverPhotoProp={asImageUrl(getPageBg(settings, 'gallery').right) || undefined}
        />
      </PageTransition>
    )
  }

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
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3">
            <div className="text-center pt-2 pb-4">
              <h2 className="font-serif text-xl font-bold text-[#1E3124]">Gallery Klapa Manis</h2>
              <div className="mx-auto mt-2 h-[2px] w-12 rounded-full bg-[#C08A3E]" />
            </div>
            <GalleryClient items={items as any} cardBg={cardBg} cardShadow="0 10px 30px rgba(0,0,0,0.4)" isWhiteCard={isWhiteCard} namaColor={namaColor} descColor={descColor} />
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
