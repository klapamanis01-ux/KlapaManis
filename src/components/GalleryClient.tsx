'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import DetailModal from './DetailModal'
import { useNavMotion } from './motion/NavigationProvider'
import { EASE_LUX } from './motion/ease'

type GalleryItem = { id:number, imageUrl:string, title:string|null, deskripsi:string|null, urutan:number }

export default function GalleryClient({ items, cardBg, cardShadow, isWhiteCard, namaColor, descColor, colsClass='grid-cols-2' }: {
  items: GalleryItem[], cardBg:string, cardShadow:string, isWhiteCard:boolean, namaColor?:string, descColor?:string, colsClass?:string
}){
  const [detail,setDetail]=useState<{title:string,image:string|null,desc?:string|null}|null>(null)
  const { contentReady } = useNavMotion()

  return (
    <>
      <motion.div initial="hidden" animate={contentReady ? 'visible' : 'hidden'} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.28, delayChildren: 0.4 } } }} className={`grid gap-3 ${colsClass}`}>
        {items.map((it, i) => (
          <motion.div
            key={it.id}
            onClick={()=>setDetail({title:it.title||'', image:it.imageUrl, desc:it.deskripsi})}
            variants={{ hidden: { opacity: 0, y: 48, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.3, ease: EASE_LUX } } }}
            whileTap={{ scale: 0.97 }}
            className="relative rounded-2xl overflow-hidden bg-stone-900 cursor-pointer aspect-[3/4] group shadow-[0_12px_28px_rgba(30,49,36,0.2)]"
          >
            <img src={it.imageUrl} alt={it.title||''} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            {it.title && (
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="inline-block backdrop-blur-md rounded-xl px-2.5 py-1.5 border" style={{backgroundColor: cardBg, borderColor: isWhiteCard ? 'rgba(232,224,200,0.8)' : 'rgba(255,255,255,0.2)'}}>
                  <div className="text-[14px] font-extrabold leading-tight" style={{color: namaColor || (isWhiteCard ? '#1E3124' : '#ffffff')}}>{it.title}</div>
                  {it.deskripsi && <div className="text-[11px] line-clamp-2 mt-0.5 leading-snug" style={{color: descColor || (isWhiteCard ? 'rgba(30,49,36,0.7)' : 'rgba(255,255,255,0.9)')}}>{it.deskripsi}</div>}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
      {items.length===0 && <div className="rounded-2xl border border-[#EEE8D8] bg-white p-6 text-center text-[#9A8B7A] text-sm">Belum ada foto gallery</div>}
      <DetailModal data={detail} onClose={()=>setDetail(null)} imageOnly />
    </>
  )
}
