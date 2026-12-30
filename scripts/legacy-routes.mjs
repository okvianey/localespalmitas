import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const aliases = {
  '/index': '/', '/properties': '/locales/', '/propiedades': '/locales/',
  '/property-single': '/locales/detalle/', '/properties-single': '/locales/detalle/',
  '/propiedades-local': '/locales/detalle/', '/contact': '/contacto/',
};
for(const [oldPath, target] of Object.entries(aliases)){
 const files = [`${oldPath.slice(1)}/index.html`];
 if(oldPath !== '/index') files.push(`${oldPath.slice(1)}.html`);
 for(const name of files){
  const dest=join('out',name);
  await mkdir(dirname(dest),{recursive:true});
  await writeFile(dest,`<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><link rel="canonical" href="https://localespalmitas.flatlatte.com${target}"><meta http-equiv="refresh" content="0;url=${target}"><title>Locales Palmitas</title></head><body><p>Esta página cambió de dirección. <a href="${target}">Continuar a Locales Palmitas</a>.</p></body></html>`);
 }
}
