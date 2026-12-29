import { unstable_cache } from 'next/cache'
import { getDb } from '@/db'
import { menu, promo, promoItem, promoBanner, menuPhoto, settings, gallery } from '@/db/schema'
import { eq, asc, and, inArray, sql } from 'drizzle-orm'

function hitungPromo(harga: number | null, tipe: string, nilai: number) {
  if (harga == null) return null
  let p = tipe === 'persen' ? harga * (1 - nilai / 100) : harga - nilai
  if (p < 0) p = 0
  return Math.round(p)
}

// banners
export const getBanners = unstable_cache(async () => {
  const db = getDb()
  return db.select().from(promoBanner).where(eq(promoBanner.aktif, 1)).orderBy(asc(promoBanner.urutan))
}, ['public-banners'], { tags: ['banner-data'], revalidate: 30 })

// menus grouped by kategori
export async function getMenuGrouped() {
  const db = getDb()
  const rows = await db.select().from(menu).where(eq(menu.aktif, 1)).orderBy(asc(menu.urutan))
  const groups: Record<string, typeof rows> = {}
  for (const r of rows) {
    const k = r.kategori || 'Lainnya'
    if (!groups[k]) groups[k] = []
    groups[k].push(r)
  }
  return Object.entries(groups).map(([kategori, items]) => ({ kategori, items }))
}

export const getAllMenus = unstable_cache(async () => {
  const db = getDb()
  return db.select().from(menu).orderBy(asc(menu.urutan))
}, ['public-all-menus'], { tags: ['menu-data'], revalidate: 30 })

async function fetchCategoryItems(kategori: string) {
  const db = getDb()
  const items = await db.select().from(menu).where(eq(menu.kategori, kategori)).orderBy(asc(menu.urutan))
  if (items.length === 0) return []
  const ids = items.map((it) => it.id)
  const allPhotos = await db.select().from(menuPhoto).where(inArray(menuPhoto.menuId, ids)).orderBy(asc(menuPhoto.urutan))
  const photosByMenu = new Map<number, string[]>()
  for (const p of allPhotos) {
    const arr = photosByMenu.get(p.menuId) || []
    arr.push(p.imageUrl)
    photosByMenu.set(p.menuId, arr)
  }
  return items.map((it) => ({ ...it, photos: photosByMenu.get(it.id) || [] }))
}

export function getCategoryItems(kategori: string) {
  return unstable_cache(() => fetchCategoryItems(kategori), ['public-cat-items', kategori], {
    tags: ['menu-data'],
    revalidate: 30,
  })()
}

export const getGalleryItems = unstable_cache(async () => {
  const db = getDb()
  return db.select().from(gallery).where(eq(gallery.aktif, 1)).orderBy(asc(gallery.urutan))
}, ['public-gallery-items'], { tags: ['gallery-data'], revalidate: 30 })

export async function getPromosWithItems() {
  const db = getDb()
  const promos = await db.select().from(promo).where(and(
    eq(promo.aktif, 1),
    sql`(${promo.mulai} IS NULL OR ${promo.mulai} <= CURRENT_DATE)`,
    sql`(${promo.selesai} IS NULL OR ${promo.selesai} >= CURRENT_DATE)`,
  )).orderBy(asc(promo.id))
  if (promos.length === 0) return []
  const items = await db.select({
    promoId: promoItem.promoId,
    menu: menu,
  }).from(promoItem).innerJoin(menu, eq(promoItem.menuId, menu.id)).orderBy(asc(promoItem.urutan))

  const byPromo: Record<number, typeof menu.$inferSelect[]> = {}
  for (const row of items) {
    if (!byPromo[row.promoId]) byPromo[row.promoId] = []
    byPromo[row.promoId].push(row.menu)
  }
  return promos.map(p => ({
    ...p,
    items: (byPromo[p.id] || []).map(m => ({
      ...m,
      promoHarga: hitungPromo(m.harga, p.tipeDiskon, Number(p.nilaiDiskon) || 0),
    })),
  })).filter(p => p.items.length > 0)
}

async function fetchLandingSettings(): Promise<Record<string, string>> {
  const db = getDb()
  const rows = await db.select().from(settings).where(eq(settings.group, 'promo_landing'))
  const map: Record<string, string> = {}
  for (const r of rows) if (r.key && r.value) map[r.key] = r.value
  return map
}

// Di-cache 30 detik (dan langsung di-invalidate via revalidateTag saat admin menyimpan setting)
// supaya halaman tidak perlu menunggu query settings ke database setiap pindah menu.
export const getLandingSettings = unstable_cache(fetchLandingSettings, ['landing-settings'], {
  tags: ['landing-settings'],
  revalidate: 30,
})
