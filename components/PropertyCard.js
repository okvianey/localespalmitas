import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Ruler, DoorOpen, Bath } from 'lucide-react';
import { property, photo } from '@/lib/site';
export function Specs() {
 return <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
  <span className="flex items-center gap-2"><Ruler size={17}/> {property.area}</span>
  <span className="flex items-center gap-2"><DoorOpen size={17}/> {property.rooms} espacios</span>
  <span className="flex items-center gap-2"><Bath size={17}/> {property.baths} baño</span>
 </div>;
}
export default function PropertyCard({image = property.cards[0], index = 0}) {
 return <article className="group overflow-hidden rounded-xl border border-stone-200 bg-white">
  <Link href="/locales/detalle/" aria-label={`Ver información de local en segundo piso, fotografía ${index+1}`} className="relative block aspect-[4/3] overflow-hidden bg-sand">
   <Image src={photo(image)} fill alt="Vista de los locales comerciales de Palmitas" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-300 group-hover:scale-[1.025]"/>
  </Link>
  <div className="p-5"><p className="text-sm font-bold text-palm">Renta desde {property.price}</p><h3 className="mt-2 text-xl font-bold tracking-tight">{property.title}</h3><div className="mt-4"><Specs/></div><Link href="/locales/detalle/" className="mt-6 flex items-center justify-between border-t border-stone-200 pt-4 text-sm font-bold text-palm hover:underline">Ver información <ArrowUpRight size={18}/></Link></div>
 </article>;
}
