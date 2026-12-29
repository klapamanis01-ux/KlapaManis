import { getLandingSettings, getAllMenus } from '@/lib/promoRepo'
import ContactUs from '@/components/ContactUs'
import PageTransition from '@/components/PageTransition'
import MobileHero from '@/components/MobileHero'
import ContactLight from '@/components/desktop/ContactLight'
import { isDesktopRequest } from '@/lib/device'
import { brandFontClasses } from '@/lib/fonts'
import { toSearchItems, bgCss, getUiLabels, getPageBg, getLogoUrl } from '@/lib/siteInfo'
export const dynamic = 'force-dynamic'

export default async function ContactPage(){
  const desktop = isDesktopRequest()
  const [settings, allMenus] = await Promise.all([
    getLandingSettings().catch(()=> ({} as Record<string,string>)),
    desktop ? getAllMenus().catch(() => []) : Promise.resolve([]),
  ])

  const heroImage = settings['promo_landing.hero_image'] || ''
  const heroTitle = settings['promo_landing.hero_title'] || ''
  const heroSubtitle = settings['promo_landing.hero_subtitle'] || ''
  const bgColor = settings['promo_landing.bg_color'] || '#FAF7F2'
  const whatsapp = settings['promo_landing.whatsapp'] || ''
  const instagram = settings['promo_landing.instagram'] || ''
  const tiktok = settings['promo_landing.tiktok'] || ''
  const title = settings['contact_us.title'] || ''
  const subtitle = settings['contact_us.subtitle'] || ''
  const whatsappDisplay = settings['promo_landing.whatsapp_display'] || settings['contact_us.whatsapp_display'] || ''
  const instagramDisplay = settings['promo_landing.instagram_display'] || settings['contact_us.instagram_display'] || ''
  const tiktokDisplay = settings['promo_landing.tiktok_display'] || settings['contact_us.tiktok_display'] || ''

  if (desktop) {
    const mapsUrl = settings['contact_us.maps_url'] || ''
    const address = settings['contact_us.address'] || ''
    const hours = settings['contact_us.hours'] || ''
    return (
      <PageTransition>
        <ContactLight
          brandTitle={settings['site.title'] || 'Klapa Manis'}
          brandSub={settings['desktop.home_brand_sub'] || 'RUMAH MAKAN'}
          brandTagline={settings['desktop.home_tagline'] || 'Rasa Nusantara, Hangatnya Kebersamaan.'}
          bg={bgCss(getPageBg(settings, 'contact').left, '#FAF6EE')}
          eyebrow={settings['desktop.eyebrow_contact'] || 'HUBUNGI KAMI'}
          title1={settings['desktop.title1_contact'] || (title ? '' : 'Hubungi Kami')}
          title2={settings['desktop.title2_contact'] || (title ? '' : 'untuk Momen Terbaik')}
          titleFallback={title || 'Hubungi Kami'}
          fallbackPhoto={settings['promo_landing.hero_image'] || ''}
          contact={{ whatsapp, instagram, tiktok, title: title || undefined, subtitle: subtitle || undefined, whatsappDisplay, instagramDisplay, tiktokDisplay }}
          mapsUrl={mapsUrl}
          address={address}
          hours={hours}
          location="Gronggong, Cirebon"
          searchItems={toSearchItems(allMenus as any)}
          reservasiHref={whatsapp ? `https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}` : ''}
          ui={getUiLabels(settings)}
          fonts={{ serif: brandFontClasses.serif, sans: brandFontClasses.sans }}
          logoUrl={getLogoUrl(settings)}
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
            <div className="max-w-5xl mx-auto px-6 pt-4 pb-1 w-full text-[#1E3124]">
              {heroTitle && <h1 className="font-serif text-xl font-bold leading-tight">{heroTitle}</h1>}
              {heroSubtitle && <p className="text-xs text-[#1E3124]/70 italic mt-1">{heroSubtitle}</p>}
            </div>
          )}
          <div className="max-w-5xl mx-auto px-5 sm:px-10 py-2">
            <ContactUs settings={{ whatsapp, instagram, tiktok, title: title||undefined, subtitle: subtitle||undefined, whatsappDisplay, instagramDisplay, tiktokDisplay }} />
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
