import { site } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap() {
 return ['/', '/locales/', '/locales/detalle/', '/contacto/'].map(path=>({url:site.url+path}));
}
