import Link from 'next/link';
import Image from 'next/image';
import { Facebook, MessageCircle } from 'lucide-react';
import { site, whatsapp } from '@/lib/site';
export default function Footer() {
 return <footer className="bg-ink text-white">
  <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
    <div><Link href="/" className="flex items-center gap-3 font-bold text-lg"><Image src="/assets/img/logo.png" width={38} height={38} alt=""/>Locales Palmitas</Link><p className="mt-4 text-sm leading-relaxed text-stone-300">Espacios comerciales en Coatzacoalcos, Veracruz.</p></div>
    <div><h2 className="font-bold mb-4">Ubicación</h2><p className="text-sm text-stone-300 leading-relaxed">{site.address}</p><p className="mt-3 text-sm text-stone-300">{site.hours}</p></div>
    <div><h2 className="font-bold mb-4">Contacto</h2><a className="block text-sm text-stone-300 hover:text-white" href={'tel:'+site.tel}>{site.phone}</a><a className="mt-2 block break-all text-sm text-stone-300 hover:text-white" href={'mailto:'+site.email}>{site.email}</a></div>
    <div><h2 className="font-bold mb-4">Encuéntranos</h2><div className="flex gap-3"><a aria-label="WhatsApp" className="rounded-md border border-white/30 p-3 hover:bg-white/10" href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/></a><a aria-label="Facebook" className="rounded-md border border-white/30 p-3 hover:bg-white/10" href={site.facebook} target="_blank" rel="noopener noreferrer"><Facebook size={20}/></a></div></div>
  </div>
  <div className="border-t border-white/15"><div className="shell flex flex-col gap-2 py-5 text-xs text-stone-300 sm:flex-row sm:justify-between"><span>Locales Palmitas</span><span>Hecho con café y código por <a href="https://flatlatte.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:underline">Flat Latte</a></span></div></div>
 </footer>;
}
