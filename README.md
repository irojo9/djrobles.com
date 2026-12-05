# DJ ROBLES — versión HTML estática

Esta carpeta contiene una exportación completa de la web en **HTML, CSS y JavaScript puro**, sin React, Vite, Node.js ni compilación previa. Las fotos, el archivo RAR descargable y las tipografías se incluyen localmente en `assets/`.

| Archivo o carpeta | Función |
|---|---|
| `index.html` | Página principal lista para publicar. |
| `styles.css` | Diseño visual, responsive y animaciones. |
| `script.js` | Galería filtrable, lightbox, modal de descarga, menú móvil y formulario. |
| `assets/` | Imágenes, tipografías locales y `pack-session-vol-1.rar`. |
| `_headers` | Cabeceras recomendadas para Cloudflare Pages. |
| `assets/img/` | Fotos optimizadas: WebP en 480/960/1600 px y JPG de respaldo (las usa la web). |
| `assets/fonts/*.woff2` | Tipografías en WOFF2 (las `.ttf` y `google-fonts.css` ya no se usan). |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html` | SEO, iconos de la app y página de error. |

> Las fotos originales de `assets/*.jpg` ya no se cargan desde la web; se pueden borrar para aligerar el repositorio. Si añades fotos nuevas, genera también sus versiones WebP en `assets/img/`.

> ⚠️ **Bloqueo de LaLiga:** durante los partidos las operadoras españolas bloquean IPs de Cloudflare y la web deja de abrir. Para evitarlo, aloja la web en Netlify o Vercel con el DNS en "Solo DNS" (nube gris). Pasos en [`SIN-CLOUDFLARE.md`](SIN-CLOUDFLARE.md).

## Subir a GitHub

1. Extrae el archivo `djrobles-html-cloudflare.rar` en tu ordenador.
2. Crea un repositorio nuevo en GitHub, por ejemplo `djrobles-web`.
3. Sube **el contenido de esta carpeta** al directorio raíz del repositorio: `index.html`, `styles.css`, `script.js`, `_headers` y `assets/`.
4. Haz `commit` y `push` a la rama principal.

## Desplegar en Cloudflare Pages

En Cloudflare ve a **Workers & Pages → Create application → Pages → Connect to Git**. Selecciona el repositorio y utiliza la siguiente configuración:

| Ajuste | Valor |
|---|---|
| Framework preset | `None` |
| Build command | Déjalo vacío |
| Build output directory | `/` |

Después de desplegar, asigna tu dominio `djrobles.com` desde **Custom domains** en Cloudflare Pages. No necesitas variables de entorno ni instalar dependencias.

> El formulario de reserva abre el programa de correo del visitante con los datos rellenados y con destino a `BookingRoblesDJ@gmail.com`. Para recibir formularios automáticamente sin abrir el correo del usuario, deberías conectar en el futuro un servicio de formularios como Formspree o un Worker de Cloudflare.
