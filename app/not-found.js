import Link from 'next/link';
export default function NotFound() {
 return <section className="shell py-24 text-center"><h1 className="heading">Página no encontrada</h1><p className="mt-4 text-muted">La página que buscas pudo haber cambiado de dirección.</p><Link href="/" className="btn btn-primary mt-8">Volver al inicio</Link></section>;
}
