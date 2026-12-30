'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, MessageCircle } from 'lucide-react';
import { whatsapp } from '@/lib/site';
const links = [['/','Inicio'], ['/locales/','Locales'], ['/contacto/','Contacto']];
export default function Header() {
  const [open,setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href.slice(0,-1));
  return <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
    <div className="shell flex min-h-20 items-center justify-between gap-5">
      <Link href="/" className="flex shrink-0 items-center gap-3" onClick={()=>setOpen(false)}>
        <Image src="/assets/img/logo.png" alt="" width={43} height={43} className="h-11 w-11 object-contain"/>
        <span className="text-xl font-bold tracking-tight">Locales<span className="text-palm"> Palmitas</span></span>
      </Link>
      <nav aria-label="Navegación principal" className="hidden items-center gap-9 md:flex">
        {links.map(([href,label])=><Link key={href} href={href} aria-current={active(href)?'page':undefined} className={`text-sm font-semibold hover:text-palm ${active(href)?'text-palm underline decoration-gold underline-offset-8':'text-muted'}`}>{label}</Link>)}
      </nav>
      <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden md:inline-flex"><MessageCircle size={18}/> Agendar visita</a>
      <button type="button" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} aria-controls="mobile-nav" className="p-2 text-ink md:hidden" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
    {open && <nav id="mobile-nav" aria-label="Navegación móvil" className="shell grid gap-2 border-t border-stone-200 py-4 md:hidden">
      {links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={active(href)?'page':undefined} className="rounded-md px-3 py-3 font-semibold hover:bg-sand">{label}</Link>)}
      <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle size={18}/> Agendar visita</a>
    </nav>}
  </header>;
}
