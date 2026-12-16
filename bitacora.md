# Bitácora · cambios frente al prototipo v1

Prototipos originales guardados en `legacy/`.

## Diseño (revisión "sin sello de IA")

| Hallazgo en v1 | Cambio |
|---|---|
| Títulos en serif Fraunces / Cormorant Garamond | Montserrat (la del logotipo) en títulos y Source Sans 3 en textos |
| Etiquetas pequeñas en mayúsculas sobre cada título ("MASTERCLASS · 10 MINUTOS", "SOBRE EL DR. DOMÍNGUEZ", "HISTORIAS REALES"…) | Quitadas. El antetítulo del hero quedó como frase normal; el resto se integró al título o al texto |
| Números de pilares y citas en cursiva serif | Montserrat recta, cifras tabulares |
| Clase `.accent` en cursiva preparada para el H1 | Eliminada; único resaltado en el subtítulo, color sólido |

## Funcionamiento

- La versión corta cargaba ~600 líneas de CSS de secciones que no usaba → ahora las dos comparten `assets/css/styles.css`.
- Los botones de compra apuntaban a `#` → un solo `checkoutUrl` en `assets/js/config.js`.
- El video era un cuadro sin función → reproductor real (YouTube, Vimeo u otra plataforma) que se carga al dar play.
- El checklist solo cambiaba al pasar el mouse (no funcionaba en celular) → ahora se marca con el dedo y cuenta cuántos marcó la persona.
- Nuevo: barra fija de compra en celular, oferta retrasada opcional, píxel de Meta y GA4 con eventos, metaetiquetas para compartir y favicon.
- Accesibilidad: botón de play y checklist como botones reales, foco visible, contraste AA en textos dorados y grises, `prefers-reduced-motion`.
- La línea tachada del total se hacía con un pseudo-elemento rotado → ahora es `text-decoration: line-through`.

## Contenido y legal

- **Testimonios:** el v1 traía 6 testimonios con nombres, ciudades y resultados concretos (kilos, plazos) que eran de relleno. Se reemplazaron por 3 espacios claramente marcados como ejemplo, para llenar con testimonios reales autorizados.
- **"Cupos limitados"** quitado: un programa digital no tiene cupos; era escasez falsa.
- Se quitó la franja amarilla de "PROTOTIPO": las marcas de pendiente ahora están solo en lo que falta (video, foto, bonos, testimonios).
- Aviso legal ampliado (programa educativo, no reemplaza tratamiento, embarazo/lactancia por el bono de ayuno).
- Pie de página con enlaces a términos, tratamiento de datos y garantía.
- La pila de valor ahora incluye el programa como primera línea ("Incluido") para que quede claro qué se compra.
- Ajustes menores de redacción: "Consistencia" → "Constancia"; títulos de bonos en tipo oración.
