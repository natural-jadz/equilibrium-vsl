# 03 · Guía de marca aplicada a la VSL

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| Verde bosque | `#0D3025` | Color principal: hero, bordes de tarjetas, títulos |
| Verde profundo | `#061812` | Fondos oscuros: video, pie de página, barra fija |
| Verde claro | `#1C4133` | Degradados del hero y portadas de bonos |
| Dorado | `#C9A961` | Botones, logo, número de pilares, único resaltado |
| Dorado claro | `#D4B872` | Botón al pasar el mouse |
| Dorado ámbar | `#9A7230` | Texto dorado sobre fondo claro (contraste AA) |
| Dorado suave | `#E6D4A3` | Textos secundarios sobre verde |
| Crema | `#F4EDE2` | Fondo de filtro y autoridad |
| Crema claro | `#FAF6EE` | Fondo general |
| Texto | `#1F2A24` | Texto principal |
| Texto secundario | `#55574C` | Descripciones |
| Borde | `#DDD5C7` | Líneas y bordes de tarjetas |

Los tonos ámbar y texto secundario se oscurecieron frente al prototipo v1 para que se lean bien (contraste WCAG AA).

## Tipografía

| Uso | Fuente | Por qué |
|---|---|---|
| Títulos, botones, números, logotipo | **Montserrat** 600–800 | Es la tipografía del logotipo NATURALJADZ; los títulos hablan con la misma voz que la marca |
| Textos de lectura | **Source Sans 3** 400–700 | Muy legible en párrafos largos y en celular, pensada para un público de 35+ |

Tamaño base del texto: 17 px. Los títulos usan `text-wrap: balance` para que no queden palabras sueltas.

## Logo

- Archivo: `assets/img/logo-mandala.svg` (mandala dorado de tres hojas)
- Siempre acompañado del logotipo **NATURAL** (blanco) **JADZ** (dorado) y el lema *ES TIEMPO DE SANAR*.
- Sobre fondo verde. Tamaño mínimo del mandala: 44 px.
- Favicon: `assets/img/favicon.svg`.

> Si existe el logo oficial en vector (AI/SVG), reemplazar `logo-mandala.svg` por ese archivo con el mismo nombre.

## Componentes

- **Botón principal:** dorado, texto verde profundo, forma de píldora, mínimo 52 px de alto. Se hunde un poco al presionarlo.
- **Tarjeta de pilar:** blanca, borde superior verde que pasa a dorado al pasar el mouse.
- **Tarjeta de bono:** verde, portada 4:5 arriba y texto abajo.
- **Pila de valor:** tabla blanca con la suma tachada + bloque verde con el precio de hoy.
- **Checklist del filtro:** cada dolor se puede marcar; la nota de abajo cuenta cuántos marcó la persona.
- **Barra fija (celular):** aparece después del video con el precio y el botón de compra.

## Reglas de estilo (sin "sello de IA")

- Un solo resaltado en toda la página: "Bloqueo Silencioso" en dorado sólido, en el subtítulo del hero.
- Títulos en un solo estilo, sin palabras en cursiva ni de otro color.
- Sin etiquetas pequeñas en mayúsculas encima de los títulos.
- Sin efecto vidrio, sin cintas que se mueven solas, sin bloques de cifras inventadas.
