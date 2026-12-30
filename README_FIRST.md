# Locales Palmitas — Next.js + Tailwind

Proyecto de Flat Latte. Sitio público: https://localespalmitas.flatlatte.com/
Repositorio de origen (identificado en el ZIP): git@github.com:vianydev/localespalmitas.git

## Qué usa
- Next.js 16 / React 19, App Router, JavaScript (no TypeScript).
- Tailwind CSS 4, PostCSS, Lucide React.
- Node.js 24 recomendado (ver .nvmrc; Next requiere >=20.9).
- npm y package-lock.json.
- GitHub Pages, exportación estática. No requiere servidor Node en producción.
- Formspree para el formulario, mismo endpoint original; Google Maps, links directos a WhatsApp.
- CNAME: localespalmitas.flatlatte.com. No se necesita cambiar el DNS si actualmente funciona.

## Abrir en tu Mac

Descomprime este ZIP en una carpeta nueva para probar antes de modificar el repositorio actual.

```bash
cd locales-palmitas-next
nvm install
nvm use
npm ci
npm run dev
```

Abre http://localhost:3000. Para compilar y probar el resultado estático:

```bash
npm run build
npm run preview
```

El sitio final vive en `out/` (no se sube a main). `public/CNAME` y `public/.nojekyll` se copian allí. El script de build añade redirecciones HTML estáticas para los enlaces anteriores; no depende de Cloudflare Workers ni de reglas de Apache.

## Estructura

- app/page.js: inicio
- app/locales/page.js: catálogo
- app/locales/detalle/page.js: detalle compartido
- app/contacto/page.js: contacto y formulario
- app/layout.js: metadatos, cabecera, pie
- app/globals.css: estilos Tailwind, tokens de color y utilidades
- components/: componentes reutilizables
- lib/site.js: datos del negocio, contacto, precio, especificaciones y fotografías
- public/assets/img/: imágenes optimizadas y logo
- scripts/legacy-routes.mjs: compatibilidad con URLs anteriores

Actualiza los precios y datos de contacto en lib/site.js. Las tres tarjetas ya existían en el sitio original y llevan a una ficha común; no se han inventado identificadores independientes, disponibilidades o condiciones. Para tener fichas individuales hay que confirmar los datos y fotos de cada local. Antes de publicar revisa el precio de $3,500, horario, medidas, y destinatario de Formspree.

## Migrar sin perder historial ni publicar por accidente

No elimines la carpeta .git del repositorio original. Este ZIP no incluye .git, node_modules ni secretos. La rama original en la copia era main, pero comprueba qué usa actualmente el repositorio y la configuración de Pages.

1. En tu clon original, revisa que el árbol esté limpio y descarga los cambios remotos. Si tienes modificaciones locales, guárdalas primero.

```bash
git status
git remote -v
git switch main
git pull --ff-only origin main
git switch -c migracion-next
```

2. Copia el contenido de esta nueva carpeta sobre el clon (sin borrar .git). Por ejemplo, desde el clon original y ajustando la ruta del ZIP extraído:

```bash
rsync -av --exclude='.git' --exclude='node_modules' --exclude='.next' --exclude='out' ~/Downloads/locales-palmitas-next/ ./
npm ci
npm run build
npm run preview
```

3. Revisa los enlaces, el menú móvil y las fotos. Las versiones HTML antiguas en la raíz del clon (index.html, properties.html, property-single.html y contact.html) y los archivos assets/, CNAME antiguo, _redirects y .htaccess ya no necesitan usarse. NO los borres aún si GitHub Pages publica desde main: primero despliega a gh-pages desde esta rama y confirma el cambio de origen.

4. Guarda la migración en Git, sin subir secretos:

```bash
git add .
git status
git commit -m "Migrate Locales Palmitas to Next.js and Tailwind"
git push -u origin migracion-next
```

5. Solo cuando estés conforme, despliega el resultado estático:

```bash
npm run deploy
```

Este comando compila y publica solamente out/ a la rama gh-pages del remoto origin. Si hay contenido que no esperabas en esa rama, revisa antes de desplegar; gh-pages reemplaza su contenido de publicación.

6. GitHub → repositorio localespalmitas → Settings → Pages:
   - Source: Deploy from a branch
   - Branch: gh-pages, carpeta / (root)
   - Custom domain: localespalmitas.flatlatte.com
   - Enforce HTTPS cuando esté disponible.

No reemplaces ni borres el CNAME de DNS que ya funciona. Si Pages ya usaba gh-pages, el paso de deploy actualiza el sitio inmediatamente. Si usaba main, cambia la fuente solo después de comprobar que gh-pages contiene el build. Verifica https://localespalmitas.flatlatte.com/ y las rutas nuevas/antiguas. No cambies basePath ni assetPrefix para este subdominio en la raíz.

7. Una vez que la publicación sea correcta puedes integrar la rama migracion-next a main (pull request recomendado). Solo entonces limpia de main los HTML viejos, assets antiguos y configuración obsoleta, comprobando los archivos con git status antes de confirmar. No borres public/assets/img, public/CNAME ni public/.nojekyll.

## Para cambios posteriores

```bash
nvm use
npm run dev
# tras editar y verificar:
npm run build
git add .
git commit -m "Update website"
git push
npm run deploy
```

Si quieres revertir: conserva la rama main anterior y anota el commit original / anterior al cambio. No borres el historial. Puedes reconstruir el último build conocido bueno o restaurar la fuente Pages previa si permanece intacta.

## Enlaces y publicación

Rutas canónicas: /, /locales/, /locales/detalle/, /contacto/.
El build mantiene /index/, /properties/, /properties.html, /propiedades/, /property-single/, /property-single.html, /properties-single/, /propiedades-local/, /contact/ y /contact.html (también variantes .html de aliases). GitHub Pages puede añadir la barra final en rutas de directorio. Las redirecciones son documentos estáticos, no HTTP 301. El nuevo canonical y sitemap indican las rutas definitivas.

### Troubleshooting

- Next pide Node más reciente: nvm install && nvm use.
- 404 de recursos _next: comprueba que gh-pages contiene .nojekyll, que Pages apunta a gh-pages / (root) y que estás probando en el dominio personalizado.
- El dominio falla: comprueba public/CNAME, Settings → Pages y el registro CNAME existente en Cloudflare. No borres DNS si está funcionando.
- El nuevo sitio no aparece: espera el despliegue en GitHub Actions/Pages; revisa el estado del deploy y prueba una ventana privada.
- El formulario no llega: comprueba el panel de Formspree y su configuración. Es un servicio externo; la web estática no necesita API privada. La prueba de compilación no envía mensajes reales.

