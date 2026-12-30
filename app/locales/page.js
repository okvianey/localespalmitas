import PageHeading from '@/components/PageHeading';
import PropertyCard from '@/components/PropertyCard';
import { property } from '@/lib/site';
export const metadata = { title:'Locales en renta', description:'Consulta precios y características de los locales comerciales en segundo piso en Av. Universidad #1812.', alternates:{canonical:'/locales/'} };
export default function Locales() {
 return <><PageHeading title="Locales en renta" description="Espacios comerciales en segundo piso para oficinas, consultorios y tu próximo proyecto."/><section className="shell py-12 sm:py-16"><div className="grid gap-6 md:grid-cols-3">{property.cards.map((image,i)=><PropertyCard image={image} index={i} key={image}/>)}</div><p className="mt-5 text-sm text-muted">Las fotografías y características son de referencia. Consulta disponibilidad, precio y condiciones de renta antes de contratar.</p></section></>;
}
