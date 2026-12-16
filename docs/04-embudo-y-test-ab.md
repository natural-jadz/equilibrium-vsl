# 04 · Embudo y test A/B

## Recorrido de la persona

```
Anuncio (Meta / YouTube)
   ↓
VSL  ──  A: versión larga  (/)
     └─ B: versión corta  (/corta/)
   ↓  clic en "Acceder a Equilibrium"
Checkout (link en config.js)
   ↓
Compra → acceso al programa + bonos
```

## Las dos versiones

| Sección | Larga (A) | Corta (B) | Para qué sirve |
|---|:-:|:-:|---|
| Hero con promesa | ✅ | ✅ | Nombrar los 3 síntomas y presentar el Bloqueo Silencioso |
| Filtro interactivo | ✅ | ✅ | Que la persona se reconozca antes del play |
| Video | ✅ | ✅ | Donde se vende: explica el problema y presenta la solución |
| 4 pilares | ✅ | — | Mostrar el contenido para quien no ve todo el video |
| 3 bonos | ✅ | — | Subir el valor percibido |
| Pila de valor y precio | ✅ | — | Comparar $210 en bonos contra $47 |
| Autoridad del doctor | ✅ | — | Confianza para el escéptico |
| Testimonios | ✅ | ✅ | Prueba social |
| Cierre con compra | ✅ | ✅ | Llamado final |
| Barra fija en celular | ✅ | ✅ | Comprar sin volver a buscar el botón |

**Hipótesis:**
- La **corta** convierte mejor en tráfico caliente (retargeting, personas que ya conocen al doctor): menos distracción, todo lo hace el video.
- La **larga** convierte mejor en tráfico frío y en quien no ve el video completo: tiene toda la información para decidir leyendo.

## Cómo correr el test

1. Mismo anuncio, misma audiencia, mismo presupuesto. Solo cambia la URL de destino.
   En Meta Ads: duplicar el anuncio, uno apunta a `/` y el otro a `/corta/`, o usar la herramienta de Pruebas A/B.
2. Agregar UTM para distinguirlas: `?utm_content=vsl-larga` y `?utm_content=vsl-corta`.
3. El píxel ya envía la versión en cada evento (`vsl_variant: larga | corta`).
4. Duración mínima: 7 días o 50 compras por versión, lo que llegue primero. No apagar antes por un mal día.

## Métricas

| Métrica | Cómo se mide | Evento |
|---|---|---|
| Tasa de play | plays ÷ visitas | `ViewContent` (Meta) / `video_play` (GA4) |
| Tasa de clic a pagar | clics en comprar ÷ visitas | `InitiateCheckout` / `begin_checkout` |
| Tasa de compra | compras ÷ visitas | `Purchase` (lo envía la plataforma de pago) |
| Costo por compra | gasto ÷ compras | Administrador de anuncios |

**Ganadora:** la de menor costo por compra con diferencia sostenida durante el periodo de la prueba.

## Oferta retrasada (opcional)

Si en el video el precio se revela cerca del final, se puede esconder la oferta hasta ese momento:
`revealAfterSeconds` en `config.js` (p. ej. `420` = 7 minutos después del play).
Afecta a los pilares, bonos, precio, cierre y barra fija. El video, el filtro, la autoridad y los testimonios siempre se ven.
Recomendación: probarlo como un test aparte, después de tener ganadora entre larga y corta.
