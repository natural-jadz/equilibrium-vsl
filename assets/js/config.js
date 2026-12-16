/* ==========================================================================
   CONFIGURACIÓN DE LA VSL — este es el ÚNICO archivo que hay que tocar
   para poner el video, el link de pago y el píxel. No hace falta saber código:
   solo cambia lo que está entre comillas.
   Explicación paso a paso: docs/05-publicacion.md
   ========================================================================== */
window.VSL_CONFIG = {

  /* --- VIDEO ---------------------------------------------------------------
     provider: "youtube" | "vimeo" | "iframe"
     id:       el código del video.
               YouTube: en https://youtu.be/AbC123xyz  → "AbC123xyz"
               Vimeo:   en https://vimeo.com/123456789 → "123456789"
     iframeUrl: solo si provider es "iframe" (Bunny, Wistia, Panda, etc.):
               pega la URL "embed" que te da la plataforma.
     poster:   imagen de portada (opcional), p. ej. "/assets/img/portada-video.jpg"
     Mientras id e iframeUrl estén vacíos, se ve el reproductor de ejemplo.   */
  video: {
    provider: "youtube",
    id: "",
    iframeUrl: "",
    poster: ""
  },

  /* --- LINK DE PAGO --------------------------------------------------------
     URL del checkout (Hotmart, Shopify, Stripe, etc.). Todos los botones
     "Acceder a Equilibrium" de las dos versiones van a este link.            */
  checkoutUrl: "#",

  /* --- OFERTA RETRASADA (opcional) -----------------------------------------
     0  = la oferta se ve desde el principio.
     Ej. 420 = la oferta aparece 7 minutos después de que la persona le da play
     (útil cuando el video revela el precio cerca del final).                 */
  revealAfterSeconds: 0,

  /* --- PÍXEL DE META -------------------------------------------------------
     Pega el ID del píxel (solo números). Vacío = no se carga.
     Eventos que se envían: PageView, ViewContent (play), InitiateCheckout (clic en comprar). */
  metaPixelId: "",

  /* --- GOOGLE ANALYTICS 4 (opcional) ---------------------------------------
     ID tipo "G-XXXXXXX". Vacío = no se carga.                               */
  ga4Id: ""
};
