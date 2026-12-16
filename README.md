# Equilibrium · VSL del Dr. José Domínguez

Páginas de venta con video (VSL) del programa **Equilibrium** de **Natural JADZ**.
Hay dos versiones para hacer un test A/B:

| Versión | Ruta | Qué muestra |
|---|---|---|
| **Larga** (A) | `/` → `index.html` | Promesa, filtro, video, los 4 pilares, 3 bonos, precio, autoridad del doctor, testimonios y compra |
| **Corta** (B) | `/corta/` → `corta/index.html` | Promesa, filtro, video, testimonios y compra |

Dominio previsto: `equilibrium.naturaljadz.com`

## Estructura del repositorio

```
equilibrium-vsl/
├── index.html                 Versión larga
├── corta/index.html           Versión corta
├── assets/
│   ├── css/styles.css         Estilos compartidos por las dos versiones
│   ├── js/config.js           ← Lo único que hay que tocar: video, link de pago, píxel
│   ├── js/main.js             Comportamiento (video, checklist, oferta retrasada, píxel)
│   └── img/                   Logo, favicon y aquí van foto del doctor, portadas de bonos, etc.
├── docs/
│   ├── 01-base-de-conocimiento.md     El producto, el doctor, el concepto, el público
│   ├── 02-copy-vsl.md                 Todos los textos de las dos versiones, sección por sección
│   ├── 03-guia-de-marca.md            Colores, tipografía, logo y componentes
│   ├── 04-embudo-y-test-ab.md         Estructura del embudo, plan del test A/B y métricas
│   ├── 05-publicacion.md              Cómo configurar y publicar, paso a paso
│   └── 06-pendientes-antes-de-publicar.md   Checklist de lo que falta
├── contrato-diseno.md         Decisiones de diseño
├── bitacora.md                Qué se cambió frente al prototipo v1 y por qué
├── CHANGELOG.md
└── legacy/                    Prototipos originales (v1), solo como referencia
```

## Cómo verla en tu computador

No necesita instalar nada: abre `index.html` (o `corta/index.html`) con doble clic en el navegador.
Para verla como en el servidor, desde esta carpeta:

```bash
python3 -m http.server 8080
# luego abre http://localhost:8080 y http://localhost:8080/corta/
```

## Configuración rápida

Todo está en `assets/js/config.js`:

- `video` → plataforma (`youtube`, `vimeo` o `iframe`) y código del video
- `checkoutUrl` → link de pago (todos los botones de compra van ahí)
- `revealAfterSeconds` → si la oferta debe aparecer unos segundos después de dar play (0 = desde el inicio)
- `metaPixelId` y `ga4Id` → analítica (vacío = no se carga)

Detalle en `docs/05-publicacion.md`.

## Tecnología

HTML, CSS y JavaScript sin frameworks ni compilación. Fuentes de Google Fonts (Montserrat y Source Sans 3).
Cualquier hosting de archivos estáticos sirve: GitHub Pages, Netlify, Vercel, Cloudflare Pages o el hosting actual del cliente.

## Antes de publicar

Revisa `docs/06-pendientes-antes-de-publicar.md`. Lo más importante: **los testimonios son espacios de ejemplo** y deben reemplazarse por testimonios reales con autorización antes de salir al aire.
