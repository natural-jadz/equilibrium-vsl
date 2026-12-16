# 05 · Configurar y publicar

Guía paso a paso, sin conocimientos técnicos.

## Paso 1 · Poner el video

1. Sube el video a YouTube (como **"No listado"**), Vimeo o la plataforma que usen (Bunny, Wistia, Panda…).
2. Abre `assets/js/config.js` con cualquier editor de texto.
3. En `video`:
   - **YouTube:** `provider: "youtube"` y en `id` el código que va después de `youtu.be/` o de `v=`.
     Ejemplo: `https://youtu.be/AbC123xyz` → `id: "AbC123xyz"`
   - **Vimeo:** `provider: "vimeo"` y en `id` el número. `https://vimeo.com/123456789` → `id: "123456789"`
   - **Otra plataforma:** `provider: "iframe"` y en `iframeUrl` la URL de "embed" (la que va dentro de `src="..."` en el código para insertar).
4. Portada (opcional): sube la imagen a `assets/img/` y pon la URL completa en `poster`,
   p. ej. `"https://equilibrium.naturaljadz.com/assets/img/portada-video.jpg"`.

El video solo se descarga cuando la persona da play, así la página abre rápido.

## Paso 2 · Poner el link de pago

En `config.js`, cambia `checkoutUrl: "#"` por el link del checkout. Todos los botones de compra de las dos versiones usan ese link.

## Paso 3 · Píxel y analítica

- `metaPixelId`: solo los números del ID del píxel (en el Administrador de eventos de Meta).
- `ga4Id`: el ID que empieza por `G-` (opcional).

Eventos que envía la página: `PageView` al entrar, `ViewContent` al dar play y `InitiateCheckout` al hacer clic en comprar.
El evento `Purchase` lo debe enviar la plataforma de pago (configurarlo allá con el mismo píxel).

## Paso 4 · Fotos y portadas

| Qué | Archivo sugerido | Dónde se cambia |
|---|---|---|
| Foto del Dr. Domínguez (vertical 3:4, mín. 900×1200) | `assets/img/dr-dominguez.jpg` | `index.html`, bloque `.doctor-photo` |
| Portadas de los 3 bonos (4:5, mín. 800×1000) | `assets/img/bono-01.jpg`, `bono-02.jpg`, `bono-03.jpg` | `index.html`, bloques `.bonus-mockup` |
| Imagen para compartir (1200×630) | `assets/img/og-equilibrium.jpg` | ya está enlazada en el `<head>` |

En el código hay comentarios que dicen exactamente qué línea cambiar.

## Paso 5 · Publicar

Cualquier hosting de archivos estáticos sirve. La forma más simple:

### Opción A · Netlify (recomendada, gratis)
1. Entra a app.netlify.com → **Add new site → Deploy manually**.
2. Arrastra la carpeta completa `equilibrium-vsl`.
3. Queda publicada en una dirección tipo `algo.netlify.app`. Pruébala ahí antes del dominio.

### Opción B · GitHub Pages
1. Sube el repositorio a GitHub.
2. En el repo: **Settings → Pages → Branch: main / root → Save**.

### Conectar `equilibrium.naturaljadz.com`
Un subdominio es como una "sucursal" del dominio principal. Hay que decirle al dominio que esa sucursal vive en Netlify (o GitHub):

1. En el hosting (Netlify: **Domain settings → Add a domain**) escribe `equilibrium.naturaljadz.com`. Te va a mostrar un destino, p. ej. `algo.netlify.app`.
2. Entra a donde se administra el dominio `naturaljadz.com` (donde se compró, o Shopify si el dominio se maneja desde ahí → **Configuración → Dominios → Administrar → Configuración DNS**).
3. Crea un registro:
   - **Tipo:** CNAME
   - **Nombre / Host:** `equilibrium`
   - **Valor / Apunta a:** el destino que te dio el hosting
4. Espera entre 10 minutos y unas horas. El candado (HTTPS) lo activa el hosting solo.

Si ya existe un registro `equilibrium` apuntando a otro lado, hay que editar ese mismo en vez de crear uno nuevo.

## Paso 6 · Revisión final

- [ ] El video reproduce en celular y computador
- [ ] Los botones de compra llevan al checkout correcto (probar los de las dos versiones y la barra fija)
- [ ] El píxel registra los eventos (extensión *Meta Pixel Helper* o "Probar eventos" en el Administrador de eventos)
- [ ] Ya no se ve ningún texto "pendiente" ni "Ejemplo"
- [ ] Revisar `06-pendientes-antes-de-publicar.md` completo
