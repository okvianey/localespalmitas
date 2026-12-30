import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Building2, Wallet, MessageCircle } from 'lucide-react';
import { property, photo, site, whatsapp } from '@/lib/site';
import PropertyCard from '@/components/PropertyCard';
export const metadata = { alternates: { canonical: '/' } };
const benefits = [
 {Icon:MapPin,title:'Excelente ubicación',text:'En la zona comercial de Las Palmitas, cerca de centros comerciales, escuelas y transporte público.'},
 {Icon:Building2,title:'Espacios versátiles',text:'Locales para oficinas, consultorios y distintos tipos de proyectos comerciales.'},
 {Icon:Wallet,title:'Precios accesibles',text:'Espacios con precios competitivos y opciones para diferentes presupuestos.'}
];
export default function Home() {
 return <>
  <section className="relative isolate flex min-h-[590px] items-center overflow-hidden bg-ink text-white sm:min-h-[650px]">
   <Image src={photo('hero-carousel/hero-carousel-1')} fill alt="Fachada del edificio de Locales Palmitas en Avenida Universidad" priority sizes="100vw" className="object-cover object-[center_42%]"/>
   <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15"/>
   <div className="shell relative py-20">
    <p className="flex items-center gap-2 text-sm font-semibold text-gold"><MapPin size={18}/> Av. Universidad #1812 · Coatzacoalcos</p>
    <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[.99] tracking-[-.065em]">Un espacio para hacer crecer tu negocio.</h1>
    <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">Locales comerciales en segundo piso, ideales para oficinas y consultorios. Renta desde {property.price}.</p>
    <div className="mt-9 flex flex-wrap gap-3"><Link href="/locales/" className="btn bg-gold text-ink hover:bg-white">Conocer los locales <ArrowRight size={18}/></Link><a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn border border-white/70 text-white hover:bg-white/15"><MessageCircle size={18}/> Agendar una visita</a></div>
   </div>
  </section>
  <section className="border-b border-stone-200 bg-sand"><div className="shell grid grid-cols-1 divide-y divide-stone-300 sm:grid-cols-3 sm:divide-x sm:divide-y-0 py-5">{[[property.area,'Área anunciada'],[property.floor,'Ubicación del local'],['Desde '+property.price,'Renta referencial']].map(([value,label])=><div className="px-4 py-4 text-center" key={label}><p className="text-2xl font-bold tracking-tight">{value}</p><p className="mt-1 text-sm text-muted">{label}</p></div>)}</div></section>
  <section className="shell py-16 sm:py-24">
   <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Conoce el espacio</p><h2 className="heading mt-3">Locales en renta</h2><p className="mt-3 text-muted">Consulta las características y agenda una visita para conocerlos.</p></div><Link href="/locales/" className="btn btn-outline">Ver información <ArrowRight size={18}/></Link></div>
   <div className="mt-8 grid gap-6 md:grid-cols-3">{property.cards.map((image,i)=><PropertyCard key={image} image={image} index={i}/>)}</div>
   <p className="mt-4 text-sm text-muted">Precios y características de referencia. Consulta disponibilidad y condiciones vigentes.</p>
  </section>
  <section className="bg-sand py-16 sm:py-24"><div className="shell grid items-center gap-12 lg:grid-cols-2">
   <div className="grid grid-cols-2 gap-3"><div className="relative min-h-[320px] overflow-hidden rounded-xl"><Image src={photo('about-company-1')} fill alt="Vista lateral de la fachada" sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover"/></div><div className="grid gap-3"><div className="relative min-h-[150px] overflow-hidden rounded-xl"><Image src={photo('about-company-3')} fill alt="Edificio en la zona comercial" sizes="25vw" className="object-cover"/></div><div className="relative min-h-[150px] overflow-hidden rounded-xl"><Image src={photo('about-company-2')} fill alt="Locales a nivel de calle" sizes="25vw" className="object-cover"/></div></div></div>
   <div><p className="eyebrow">Sobre nosotros</p><h2 className="heading mt-3">Donde los negocios y la comunidad se encuentran.</h2><p className="mt-6 text-lg leading-relaxed text-muted">En Locales Palmitas tenemos una visión clara: crear espacios comerciales que impulsen el crecimiento de negocios y fortalezcan a la comunidad.</p><Link href="/contacto/" className="mt-7 inline-flex items-center gap-2 font-bold text-palm hover:underline">Conoce nuestra ubicación <ArrowRight size={18}/></Link></div>
  </div></section>
  <section className="shell py-16 sm:py-24"><h2 className="heading max-w-xl">Beneficios de elegirnos</h2><div className="mt-10 grid gap-9 md:grid-cols-3">{benefits.map(({Icon,title,text})=><article key={title} className="border-t border-gold pt-6"><Icon className="text-palm" size={30} strokeWidth={1.7}/><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-muted">{text}</p></article>)}</div></section>
  <section className="bg-palm py-14 text-white"><div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="text-3xl font-bold tracking-tight sm:text-4xl">¿Te gustaría conocer los locales?</h2><p className="mt-3 text-white/85">{site.hours}</p></div><a href={whatsapp('Hola, me gustaría agendar una visita a Locales Palmitas.')} target="_blank" rel="noopener noreferrer" className="btn shrink-0 bg-gold text-ink hover:bg-white"><MessageCircle size={18}/> Agendar visita por WhatsApp</a></div></section>
 </>;
}
