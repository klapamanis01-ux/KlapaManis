'use client'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import DetailModal from './DetailModal'
import SmoothPhotoStage from './SmoothPhotoStage'
import { useNavMotion } from './motion/NavigationProvider'
import { EASE_LUX } from './motion/ease'

export type MenuItem = { id:number, nama:string, deskripsi:string|null, photoUrl:string|null, videoUrl?:string|null, harga:number, diskon:number|null, kategori:string, photos?:string[] }

// Susunan letak kartu tetap 1 kolom dengan tinggi h-[340px] (posisi identik dengan semula).
// Yang diperhalus: font Lora/Plus Jakarta Sans, bingkai krem tipis & bayangan hangat, panel label menyatu, tanpa harga.
export default function KategoriClient({ items, cardBg, cardShadow, titleShadow, descShadow, isWhiteCard, namaColor, descColor, cardShow=true, grid=false }: {
  items: MenuItem[], cardBg:string, cardShadow:string, titleShadow:string, descShadow:string, isWhiteCard:boolean, namaColor?:string, descColor?:string, cardShow?:boolean, grid?:boolean
}){
  const [detail,setDetail]=useState<{title:string,image:string|null,images?:string[],desc?:string|null}|null>(null)
  const { contentReady } = useNavMotion()
  return (
    <>
      <motion.div
        initial="hidden"
        animate={contentReady ? 'visible' : 'hidden'}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } } }}
        className={grid ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-4'}
      >
        {items.map((it)=>{
          return (
            <motion.div
              key={it.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_LUX } },
              }}
            >
              <ItemCard
                it={it}
                cardBg={cardBg}
                isWhiteCard={isWhiteCard}
                namaColor={namaColor}
                descColor={descColor}
                cardShow={cardShow}
                onDetail={()=>setDetail({title:it.nama, image:it.photoUrl, images:it.photos, desc:it.deskripsi})}
              />
            </motion.div>
          )
        })}
      </motion.div>
      <DetailModal data={detail} onClose={()=>setDetail(null)} />
    </>
  )
}

function ItemCard({ it, cardBg, isWhiteCard, namaColor, descColor, cardShow, onDetail }: {
  it: MenuItem, cardBg: string, isWhiteCard: boolean, namaColor?: string, descColor?: string, cardShow: boolean, onDetail: ()=>void
}){
  const allImages = useMemo(() => [it.photoUrl, ...(it.photos||[])].filter(Boolean) as string[], [it.photoUrl, it.photos])
  const [imgIdx, setImgIdx] = useState(0)
  const currentImg = allImages[imgIdx] || it.photoUrl

  return (
    <motion.div
      onClick={onDetail}
      whileTap={{ scale: 0.988 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="relative h-[340px] sm:h-[350px] rounded-[28px] p-[7px] flex flex-col cursor-pointer group"
      style={{
        background: 'linear-gradient(150deg, #FFFDF9 0%, #F4EDE0 100%)',
        border: '1px solid #EFE5D3',
        boxShadow: '0 5px 0 #E6DBC6, 0 22px 44px -22px rgba(105, 78, 38, 0.26), inset 0 1px 1px rgba(255,255,255,1)',
      }}
    >
      {/* Bagian atas kartu: foto makanan */}
      <div className="relative flex-1 min-h-0 overflow-hidden rounded-t-[21px] bg-[#EFE7D8]">
        <SmoothPhotoStage
          src={currentImg || null}
          allSources={allImages}
          alt={it.nama}
          className="absolute inset-0"
          duration={0.7}
        />

        {/* Tombol ganti foto terpisah dari animasi tekan kartu */}
        {allImages.length > 1 && (
          <div className="absolute inset-0 z-10 pointer-events-none" onClick={e=>e.stopPropagation()} onPointerDown={e=>e.stopPropagation()}>
            <div className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-auto">
              {imgIdx > 0 && (
                <button
                  type="button"
                  onPointerDown={e=>e.stopPropagation()}
                  onClick={()=>setImgIdx(i=>i-1)}
                  className="w-9 h-9 rounded-full text-[#1E3124] text-xl grid place-items-center active:scale-95 transition-transform"
                  style={{ backgroundColor: 'rgba(255,253,248,0.92)', boxShadow: '0 3px 0 rgba(216,192,154,0.85)' }}
                >
                  ‹
                </button>
              )}
            </div>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-auto">
              {imgIdx < allImages.length-1 && (
                <button
                  type="button"
                  onPointerDown={e=>e.stopPropagation()}
                  onClick={()=>setImgIdx(i=>i+1)}
                  className="w-9 h-9 rounded-full text-[#1E3124] text-xl grid place-items-center active:scale-95 transition-transform"
                  style={{ backgroundColor: 'rgba(255,253,248,0.92)', boxShadow: '0 3px 0 rgba(216,192,154,0.85)' }}
                >
                  ›
                </button>
              )}
            </div>
            <div className="absolute top-2.5 right-2.5 flex gap-1 z-10 bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
              {allImages.map((_,i)=><span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i===imgIdx?'w-4 bg-white':'w-1.5 bg-white/50'}`} />)}
            </div>
          </div>
        )}
      </div>

      {/* Bagian bawah kartu: bidang krem terang berisi nama Lora hijau tua & deskripsi — kontras jelas tanpa harga */}
      <div className="shrink-0 px-3.5 pt-3 pb-2.5 rounded-b-[20px] bg-[#FFFDF9]">
        <div className="flex items-start justify-between gap-2">
          <div className="font-serif text-[19px] font-bold leading-snug text-[#1E3124] line-clamp-1">{it.nama}</div>
          <span className="text-[#C08A3E] text-sm leading-snug shrink-0 mt-0.5">→</span>
        </div>
        {it.deskripsi && (
          <div className="text-[12px] text-[#6E675B] line-clamp-1 mt-1 leading-snug">{it.deskripsi}</div>
        )}
      </div>
    </motion.div>
  )
}

