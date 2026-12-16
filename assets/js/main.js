/* ==========================================================================
   Equilibrium VSL — comportamiento de la página
   - Reproductor con carga diferida (la página carga rápido; el video se carga al dar play)
   - Checklist del filtro que se puede marcar
   - Oferta retrasada opcional
   - Barra fija de compra en celular
   - Píxel de Meta y GA4 opcionales
   Todo se configura en assets/js/config.js
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.VSL_CONFIG || {};
  var variant = document.body.getAttribute("data-variant") || "larga";

  /* ---------- Analítica ---------- */
  function loadMetaPixel(id) {
    /* Código oficial del píxel de Meta */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", id);
    window.fbq("track", "PageView");
  }
  function loadGA4(id) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { vsl_variant: variant });
  }
  function track(metaEvent, gaEvent, params) {
    params = params || {};
    params.vsl_variant = variant;
    if (window.fbq) window.fbq("track", metaEvent, params);
    if (window.gtag) window.gtag("event", gaEvent, params);
  }
  if (cfg.metaPixelId) loadMetaPixel(String(cfg.metaPixelId).trim());
  if (cfg.ga4Id) loadGA4(String(cfg.ga4Id).trim());

  /* ---------- Links de compra ---------- */
  var checkout = cfg.checkoutUrl || "#";
  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    a.setAttribute("href", checkout);
    a.addEventListener("click", function () {
      track("InitiateCheckout", "begin_checkout", { content_name: "Equilibrium", value: 47, currency: "USD" });
    });
  });

  /* ---------- Checklist del filtro ---------- */
  var checks = document.querySelectorAll(".check");
  var countEl = document.querySelector("[data-check-count]");
  var noteEl = document.querySelector("[data-check-note]");
  function updateCount() {
    var n = document.querySelectorAll('.check[aria-pressed="true"]').length;
    if (!countEl || !noteEl) return;
    if (n === 0) {
      noteEl.textContent = "Si te identificas con al menos una, dale play al video.";
    } else {
      noteEl.innerHTML = 'Marcaste <span class="count">' + n + "</span> de " + checks.length +
        ". El video explica de dónde viene cada una. Dale play abajo.";
    }
  }
  checks.forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") === "true" ? "false" : "true");
      updateCount();
    });
  });

  /* ---------- Oferta retrasada ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  var revealDelay = Number(cfg.revealAfterSeconds) || 0;
  var revealed = revealDelay <= 0;
  if (!revealed) revealEls.forEach(function (el) { el.classList.add("is-hidden"); });
  function revealOffer() {
    if (revealed) return;
    revealed = true;
    revealEls.forEach(function (el) { el.classList.remove("is-hidden"); el.classList.add("is-revealed"); });
    setupSticky();
  }

  /* ---------- Video con carga diferida ---------- */
  function buildSrc(v) {
    if (v.provider === "youtube" && v.id) {
      return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.id) +
        "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    }
    if (v.provider === "vimeo" && v.id) {
      return "https://player.vimeo.com/video/" + encodeURIComponent(v.id) + "?autoplay=1&title=0&byline=0&portrait=0";
    }
    if (v.provider === "iframe" && v.iframeUrl) return v.iframeUrl;
    return "";
  }
  var video = cfg.video || {};
  var facade = document.querySelector(".video-facade");
  if (facade) {
    var src = buildSrc(video);
    if (video.poster) {
      facade.style.backgroundImage = "url('" + video.poster + "')";
      facade.classList.add("has-poster");
    }
    if (src) {
      var pending = facade.querySelector(".video-pending");
      if (pending) pending.remove();
    }
    facade.addEventListener("click", function () {
      track("ViewContent", "video_play", { content_name: "VSL Equilibrium" });
      if (revealDelay > 0) setTimeout(revealOffer, revealDelay * 1000);
      if (!src) return; /* sin video configurado: solo prototipo */
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = "Clase del Dr. José Domínguez";
      iframe.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      iframe.allowFullscreen = true;
      facade.replaceWith(iframe);
    });
  }

  /* ---------- Barra fija de compra (celular) ---------- */
  var sticky = document.querySelector(".sticky-cta");
  var stickyReady = false;
  function setupSticky() {
    if (!sticky || stickyReady || !revealed) return;
    stickyReady = true;
    document.body.classList.add("has-sticky");
    var videoSection = document.querySelector(".video-section");
    var finalCta = document.querySelector(".final-cta");
    var pastVideo = false, atFinal = false;
    function render() { sticky.classList.toggle("is-visible", pastVideo && !atFinal); }
    if (!("IntersectionObserver" in window)) { pastVideo = true; render(); return; }
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      pastVideo = !e.isIntersecting && e.boundingClientRect.top < 0;
      render();
    }).observe(videoSection);
    if (finalCta) {
      new IntersectionObserver(function (entries) { atFinal = entries[0].isIntersecting; render(); }).observe(finalCta);
    }
  }
  setupSticky();
})();
