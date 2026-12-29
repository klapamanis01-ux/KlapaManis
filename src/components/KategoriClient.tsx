'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DetailModal from './DetailModal'
import { useNavMotion } from './motion/NavigationProvider'
import { EASE_LUX } from './motion/ease'

export type MenuItem = { id:number, nama:string, deskripsi:string|null, photoUrl:string|null, videoUrl?:string|null, harga:number, diskon:number|null, kategori:string, photos?:string[] }

export default function KategoriClient({ items, cardBg, cardShadow, titleShadow, descShadow, isWhiteCard, namaColor, descColor, cardShow=true, grid=false }: {
  items: MenuItem[], cardBg:string, cardShadow:string, titleShadow:string, descShadow:string, isWhiteCard:boolean, namaColor?:string, descColor?:string, cardShow?:boolean, grid?:boolean
}){
  const [detail,setDetail]=useState<{title:string,image:string|null,images?:string[],desc?:string|null,price?:string|null}|null>(null)
  const { contentReady } = useNavMotion()
  return (
    <>
      <motion.div initial="hidden" animate={contentReady ? 'visible' : 'hidden'} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.35, delayChildren: 0.4 } } }} className={grid ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-4'}>
        {items.map((it, i)=>{
          const hasDiskon=(it.diskon||0)>0
          const disc=hasDiskon?Math.round(it.harga*(1-it.diskon!/100)):null
          const showHarga = Number(it.harga) !== 0
          const price = showHarga ? (hasDiskon ? `Rp ${disc!.toLocaleString('id-ID')} (dari Rp ${it.harga.toLocaleString('id-ID')})` : `Rp ${it.harga.toLocaleString('id-ID')}`) : null
          return (
            <motion.div
              key={it.id}
              variants={{ hidden: { opacity: 0, y: 56, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.4, ease: EASE_LUX } } }}
            >
              <ItemCard it={it} price={price} cardBg={cardBg} cardShadow={cardShadow} titleShadow={titleShadow} descShadow={descShadow} isWhiteCard={isWhiteCard} namaColor={namaColor} descColor={descColor} cardShow={cardShow} onDetail={()=>setDetail({title:it.nama, image:it.photoUrl, images:it.photos, desc:it.deskripsi, price})} />
            </motion.div>
          )
        })}
      </motion.div>
      <DetailModal data={detail} onClose={()=>setDetail(null)} />
    </>
  )
}

function ItemCard({ it, price, cardBg, cardShadow, titleShadow, descShadow, isWhiteCard, namaColor, descColor, cardShow, onDetail }: {
  it: MenuItem, price: string|null, cardBg: string, cardShadow: string, titleShadow: string, descShadow: string, isWhiteCard: boolean, namaColor?: string, descColor?: string, cardShow: boolean, onDetail: ()=>void
}){
  const allImages = [it.photoUrl, ...(it.photos||[])].filter(Boolean) as string[]
  const [imgIdx, setImgIdx] = useState(0)
  const currentImg = allImages[imgIdx] || it.photoUrl

  return (
    <motion.div
      onClick={onDetail}
      whileTap={{ scale: 0.985 }}
      className="relative h-[340px] sm:h-[350px] rounded-3xl overflow-hidden bg-[#1E3124] cursor-pointer group shadow-[0_16px_40px_rgba(30,49,36,0.24)]"
    >
      {currentImg ? (
        <AnimatePresence initial={false}>
          <motion.img
            key={currentImg}
            src={currentImg}
            alt={it.nama}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      ) : <div className="absolute inset-0 grid place-items-center bg-stone-100 text-stone-400 text-sm">No image</div>}
      {it.videoUrl && <video src={it.videoUrl} className="absolute inset-0 w-full h-full object-cover" muted loop playsInline />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

      {allImages.length > 1 && (
        <div className="absolute inset-0" onClick={e=>e.stopPropagation()}>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
            {imgIdx > 0 && <button onClick={()=>setImgIdx(i=>i-1)} className="bg-black/45 backdrop-blur text-white rounded-full w-8 h-8 grid place-items-center text-sm">‹</button>}
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
            {imgIdx < allImages.length-1 && <button onClick={()=>setImgIdx(i=>i+1)} className="bg-black/45 backdrop-blur text-white rounded-full w-8 h-8 grid place-items-center text-sm">›</button>}
          </div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 pointer-events-none">
            {allImages.map((_,i)=><span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i===imgIdx?'w-5 bg-[#E4B862]':'w-1.5 bg-white/60'}`} />)}
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 pb-6">
        {cardShow ? (
          <div className="inline-block backdrop-blur-md rounded-2xl px-3.5 py-2.5 border" style={{backgroundColor: cardBg, borderColor: isWhiteCard ? 'rgba(232,224,200,0.8)' : 'rgba(255,255,255,0.2)'}}>
            <div className="text-[20px] font-extrabold leading-tight tracking-tight" style={{color: namaColor || (isWhiteCard ? '#1E3124' : '#ffffff'), textShadow: isWhiteCard ? 'none' : titleShadow}}>{it.nama}</div>
            {it.deskripsi && <div className="text-[13px] line-clamp-2 mt-1 leading-snug" style={{color: descColor || (isWhiteCard ? 'rgba(30,49,36,0.7)' : 'rgba(255,255,255,0.9)'), textShadow: isWhiteCard ? 'none' : descShadow}}>{it.deskripsi}</div>}
          </div>
        ) : (
          <>
            <div className="text-[22px] font-extrabold leading-tight tracking-tight" style={{color: namaColor || (isWhiteCard ? '#1E3124' : '#ffffff'), textShadow: isWhiteCard ? 'none' : titleShadow}}>{it.nama}</div>
            {it.deskripsi && <div className="text-[13px] line-clamp-2 mt-1 leading-snug" style={{color: descColor || (isWhiteCard ? 'rgba(30,49,36,0.7)' : 'rgba(255,255,255,0.9)'), textShadow: isWhiteCard ? 'none' : descShadow}}>{it.deskripsi}</div>}
          </>
        )}
        {Number(it.harga) !== 0 && <div className="mt-2 text-[15px] font-extrabold text-white" style={{textShadow: '0 2px 8px rgba(0,0,0,0.8)'}}>{price}</div>}
      </div>
    </motion.div>
  )
}
