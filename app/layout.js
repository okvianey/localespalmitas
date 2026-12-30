import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
export const metadata = {
 metadataBase: new URL(site.url),
 title: { default: 'Locales en renta en Coatzacoalcos | Locales Palmitas', template: '%s | Locales Palmitas' },
 description: 'Conoce nuestros espacios comerciales en Av. Universidad #1812, Coatzacoalcos. Locales para oficinas y consultorios. Agenda una visita.',
 openGraph: { type: 'website', locale: 'es_MX', siteName: site.name, images: [{url:'/assets/img/hero-carousel/hero-carousel-1.webp', alt:'Edificio de Locales Palmitas'}] },
};
export default function RootLayout({ children }) {
 return <html lang="es-MX"><body><a href="#contenido" className="sr-only focus:not-sr-only focus:bg-white focus:p-3">Saltar al contenido</a><Header/><main id="contenido">{children}</main><Footer/></body></html>;
}
