import { getBanners, getLandingSettings, getAllMenus } from '@/lib/promoRepo'
import PromoHome40 from '@/components/PromoHome40'
import PageTransition from '@/components/PageTransition'
import MobileHero from '@/components/MobileHero'
import HomeWelcome from '@/components/desktop/HomeWelcome'
import { isDesktopRequest } from '@/lib/device'
import { brandFontClasses } from '@/lib/fonts'
import { toSearchItems, bgCss, getUiLabels, getPageBg, getLogoUrl } from '@/lib/siteInfo'
export const dynamic = 'force-dynamic'

export default async function PromoPage() {
  const desktop = isDesktopRequest()
  // Ambil semua data secara paralel supaya tidak ada antrean query beruntun ke database
  const [banners, settings, allMenus] = await Promise.all([
    getBanners().catch(() => []),
    getLandingSettings().catch(() => ({} as Record<string, string>)),
    desktop ? getAllMenus().catch(() => []) : Promise.resolve([]),
  ])

  const heroImage = settings['promo_landing.hero_image'] || ''
  const heroTitle = settings['promo_landing.hero_title'] || ''
  const heroSubtitle = settings['promo_landing.hero_subtitle'] || ''
  const bgColor = settings['promo_landing.bg_color'] || '#FAF7F2'

  if (desktop) {
    const scenic = banners.map((b) => b.imageUrl).filter(Boolean)
    const homePhoto = settings['desktop.home_image'] || scenic[0] || heroImage
    const wa = settings['promo_landing.whatsapp'] || ''
    const avatars = (allMenus as any[]).filter((m) => m.desktopPhotoUrl || m.photoUrl).slice(0, 5).map((m) => (m.desktopPhotoUrl || m.photoUrl) as string)
    return (
      <PageTransition>
        <HomeWelcome
          title={settings['site.title'] || 'Klapa Manis'}
          brandSub={settings['desktop.home_brand_sub'] || 'RUMAH MAKAN'}
          tagline={settings['desktop.home_tagline'] || 'Rasa Nusantara, Hangatnya Kebersamaan.'}
          description={heroSubtitle || ''}
          location={settings['contact_us.address'] || 'Gronggong, Cirebon'}
          signature={settings['desktop.home_signature'] || 'Lebih dari Sekadar Makan'}
          note={settings['desktop.home_note'] || 'Pilihan keluarga untuk setiap momen spesial'}
          avatars={avatars}
          photo={homePhoto}
          videoUrl={settings['desktop.home_video_url'] || ''}
          reservasiHref={wa ? `https://wa.me/${wa.replace(/[^0-9]/g, '')}` : ''}
          searchItems={toSearchItems(allMenus as any)}
          scriptFont={brandFontClasses.script}
          bg={bgCss(getPageBg(settings, 'home').left, '#FAF6EE')}
          ui={getUiLabels(settings)}
          fonts={{ serif: brandFontClasses.serif, sans: brandFontClasses.sans }}
          logoUrl={getLogoUrl(settings)}
        />
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div data-device="mobile" className="w-full min-h-[100svh] relative overflow-x-hidden" style={{ backgroundColor: bgColor }}>
        <MobileHero
          heroImage={heroImage}
          heightClass="h-[45svh]"
          title={settings['site.title'] || 'Klapa Manis'}
          subtitle={settings['desktop.home_tagline'] || heroSubtitle || 'Rasa Nusantara, Hangatnya Kebersamaan.'}
        />
        <div
          className="mt-[40svh] relative z-10 rounded-t-[32px] overflow-hidden min-h-[60svh]"
          style={{ backgroundColor: bgColor, boxShadow: '0 -12px 36px rgba(30,49,36,0.14)' }}
        >
          {(heroTitle || heroSubtitle) && (
            <div className="max-w-5xl mx-auto px-5 pt-4 pb-1 w-full text-[#1E3124]">
              {heroTitle && <h1 className="font-serif text-[22px] font-bold leading-tight">{heroTitle}</h1>}
              {heroSubtitle && <p className="text-xs text-[#1E3124]/70 italic mt-1">{heroSubtitle}</p>}
            </div>
          )}
          <PromoHome40
            banners={banners}
            galleryTransition={settings['promo_landing.gallery_transition'] || 'acak'}
            galleryInterval={settings['promo_landing.gallery_interval'] || '3000'}
            bgColor={bgColor}
          />
        </div>
      </div>
    </PageTransition>
  )
}
