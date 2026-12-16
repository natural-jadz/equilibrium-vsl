# 06 · Pendientes antes de publicar

## Contenido que debe entregar el cliente

- [ ] **Video final** de la clase (y su guion o transcripción para guardarlo en `docs/`)
- [ ] **Link de pago** y plataforma definida
- [ ] **ID del píxel de Meta** (y de GA4 si se usa)
- [ ] **Foto profesional del Dr. Domínguez**
- [ ] **Portadas o mockups de los 3 bonos**
- [ ] **Testimonios reales** (ver abajo)
- [ ] **Datos a confirmar** marcados con [confirmar] en `01-base-de-conocimiento.md`: título y registro profesional del doctor, años de experiencia, valor de los bonos, condiciones de la garantía, público objetivo
- [ ] Logo oficial en vector, si existe

## Testimonios: cómo conseguirlos

Las tarjetas de testimonios de las dos versiones son **espacios de ejemplo** y están marcadas así a propósito. No se deben publicar testimonios inventados: es publicidad engañosa (Estatuto del Consumidor, Ley 1480 de 2011) y Meta puede rechazar los anuncios o bloquear la cuenta.

Para cada testimonio real:
1. Pedirlo a clientes que ya hicieron el programa (WhatsApp, correo o formulario).
2. Preguntas que sirven: ¿Qué te pasaba antes? ¿Qué entendiste con Equilibrium? ¿Qué cambió en tu día a día? ¿Qué pilar te sirvió más?
3. Pedir **autorización escrita** para publicar nombre, edad, ciudad y texto (y foto o video si se usa).
4. Usar sus palabras: se puede recortar, no reescribir el sentido.
5. Evitar que el testimonio prometa resultados médicos o kilos concretos.

Al tener el testimonio real, en el HTML: reemplazar el texto entre corchetes, quitar la clase `is-placeholder` y borrar la línea `<span class="placeholder-flag">…</span>`. Si hay más de 3, se copian las tarjetas.

Si al lanzar todavía no hay testimonios, mejor **quitar la sección completa** que publicarla vacía o con textos de ejemplo.

## Páginas legales (obligatorias en Colombia para vender en línea)

- [ ] **Términos y condiciones** de compra
- [ ] **Política de tratamiento de datos personales** (Ley 1581 de 2012, habeas data), sobre todo si se capturan datos o se usa píxel
- [ ] **Política de garantía y reembolso** (qué cubre la garantía de 7 días y cómo se pide)
- [ ] Datos de contacto del responsable (razón social, NIT, correo)

Los enlaces ya están en el pie de página de las dos versiones, apuntando a `#`. Al tener las URLs, se cambian ahí.

## Técnicos

- [ ] Configurar `assets/js/config.js` (video, checkout, píxel)
- [ ] Subir imágenes a `assets/img/` y cambiar las referencias
- [ ] Crear `assets/img/og-equilibrium.jpg` (1200×630) para que el link se vea bien al compartir
- [ ] Publicar y conectar el subdominio (`05-publicacion.md`)
- [ ] Configurar el evento `Purchase` en la plataforma de pago
- [ ] Probar en celular Android y iPhone
