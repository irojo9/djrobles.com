# Cómo saltarse el bloqueo de LaLiga a Cloudflare

## Por qué no carga la web

Durante los partidos de fútbol, las operadoras españolas (Movistar, Vodafone, Orange, Digi…) bloquean por orden judicial **direcciones IP de Cloudflare**. Como `djrobles.com` se sirve desde Cloudflare Pages (y/o con el proxy naranja de Cloudflare activado), en esas horas la web no abre desde España aunque no haya ningún problema en ella.

Desde el código no se puede evitar: la única solución es que **el tráfico de la web no pase por IPs de Cloudflare**. Es decir:

1. Alojar la web en otro proveedor (Netlify o Vercel, ambos gratis y compatibles con repos privados).
2. En el DNS, apuntar el dominio a ese proveedor con el **proxy de Cloudflare desactivado (nube gris, "Solo DNS")**.

El repositorio ya está preparado para los dos proveedores (`netlify.toml`, `vercel.json`, `_headers`). No hace falta compilar nada.

---

## Opción A — Netlify (recomendada)

### 1. Crear el sitio
1. Entra en <https://app.netlify.com> e inicia sesión con GitHub.
2. **Add new site → Import an existing project → GitHub** y elige `irojo9/djrobles.com`.
3. Rama: `main`. Build command: *vacío*. Publish directory: `.` (ya viene en `netlify.toml`).
4. **Deploy**. Comprueba que la web funciona en la URL `https://<nombre>.netlify.app`.

### 2. Añadir el dominio en Netlify
**Site configuration → Domain management → Add a domain** → `djrobles.com` (añade también `www.djrobles.com`). Netlify dirá que el DNS no está verificado todavía; es normal.

### 3. Cambiar el DNS en Cloudflare
En Cloudflare → `djrobles.com` → **DNS → Records**:

| Tipo | Nombre | Contenido | Proxy |
|---|---|---|---|
| `A` | `@` | `75.2.60.5` | **Solo DNS (nube gris)** |
| `CNAME` | `www` | `<nombre>.netlify.app` | **Solo DNS (nube gris)** |

- Borra los registros antiguos de `@` y `www` que apuntaban a Cloudflare Pages (`*.pages.dev`).
- En **Workers & Pages → tu proyecto → Custom domains**, quita `djrobles.com` y `www.djrobles.com` para que Cloudflare Pages no los vuelva a crear.
- **La nube tiene que estar gris.** Si está naranja, el tráfico vuelve a pasar por Cloudflare y seguirá bloqueado.

### 4. HTTPS
Vuelve a Netlify → **Domain management → HTTPS → Verify DNS configuration / Provision certificate**. En unos minutos tendrás certificado Let's Encrypt.

---

## Opción B — Vercel

1. <https://vercel.com/new> → importa `irojo9/djrobles.com`. Framework: **Other**. Sin build (ya viene en `vercel.json`).
2. **Settings → Domains** → añade `djrobles.com` y `www.djrobles.com`.
3. En el DNS de Cloudflare (nube **gris**):

| Tipo | Nombre | Contenido | Proxy |
|---|---|---|---|
| `A` | `@` | `76.76.21.21` | **Solo DNS (nube gris)** |
| `CNAME` | `www` | `cname.vercel-dns.com` | **Solo DNS (nube gris)** |

4. Quita los dominios del proyecto de Cloudflare Pages, como en la opción A.

---

## Comprobar que ya no pasa por Cloudflare

```bash
curl -sI https://djrobles.com | grep -i -E 'server|cf-ray'
```

- Si aparece `server: cloudflare` o `cf-ray`, **sigue pasando por Cloudflare** (revisa que la nube esté gris).
- Con Netlify verás `server: Netlify`; con Vercel, `server: Vercel`.

## Notas

- Usar Cloudflare solo como DNS (nube gris) está bien: el bloqueo afecta a las IPs del proxy/hosting de Cloudflare, no a la resolución DNS. Si algún día también fallase el DNS, se pueden mover los *nameservers* del dominio a tu registrador o a Netlify DNS.
- Los cambios de DNS tardan de unos minutos a pocas horas en propagarse.
- Cada `push` a `main` redespliega automáticamente en Netlify/Vercel, igual que ahora en Cloudflare Pages.
- El archivo `CNAME` solo se usa si en el futuro publicas con GitHub Pages (requiere repo público o plan de pago).
