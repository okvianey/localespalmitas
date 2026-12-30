'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { photo } from '@/lib/site';
export default function Gallery({ images }) {
 const [active,setActive] = useState(0);
 const change = (n)=>setActive((n+images.length)%images.length);
 return <div aria-label="Galería de fotografías" className="space-y-3">
  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand sm:aspect-[16/10]" onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();change(active-1)}if(e.key==='ArrowRight'){e.preventDefault();change(active+1)}}}>
   <Image src={photo(images[active])} alt={`Fotografía de referencia ${active+1} de ${images.length}`} fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-contain" priority={active===0}/>
   <button type="button" onClick={()=>change(active-1)} aria-label="Fotografía anterior" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-3 shadow"><ChevronLeft/></button>
   <button type="button" onClick={()=>change(active+1)} aria-label="Fotografía siguiente" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-3 shadow"><ChevronRight/></button>
   <span aria-live="polite" className="absolute bottom-3 right-3 rounded bg-ink/85 px-3 py-1 text-sm text-white">{active+1} / {images.length}</span>
  </div>
  <div className="grid grid-cols-3 gap-3">{images.map((image,i)=><button type="button" key={image} onClick={()=>setActive(i)} aria-label={`Ver fotografía ${i+1}`} aria-pressed={active===i} className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 ${active===i?'border-palm':'border-transparent'}`}><Image src={photo(image)} alt="" fill sizes="150px" className="object-cover"/></button>)}</div>
 </div>;
}
