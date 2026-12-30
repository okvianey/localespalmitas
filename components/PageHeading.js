import Link from 'next/link';
export default function PageHeading({title, description, parent}) {
 return <section className="bg-sand py-12 sm:py-16"><div className="shell"><nav aria-label="Ruta de navegación" className="mb-6 flex flex-wrap gap-2 text-sm text-muted"><Link className="hover:underline" href="/">Inicio</Link><span>/</span>{parent&&<><Link className="hover:underline" href={parent.href}>{parent.title}</Link><span>/</span></>}<span aria-current="page">{title}</span></nav><h1 className="heading max-w-3xl">{title}</h1>{description&&<p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>}</div></section>;
}
