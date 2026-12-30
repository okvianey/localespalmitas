import { ArrowUpRight } from 'lucide-react';
import { site } from '@/lib/site';
export default function Map() {
 const directions = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Renta locales Palmitas, '+site.address);
 return <div><div className="overflow-hidden rounded-xl border border-stone-200"><iframe title="Mapa de Locales Palmitas en Coatzacoalcos" src={site.mapEmbed} className="h-80 w-full border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div><a href={directions} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-palm hover:underline">Abrir en Google Maps <ArrowUpRight size={16}/></a></div>;
}
