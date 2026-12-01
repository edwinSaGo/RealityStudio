/* =====================================================================
   Reality Studio — píxeles de TikTok y Meta (un solo lugar para editar)

   Guarda este archivo en  js/pixeles.js  (carpeta js en la raíz del sitio,
   junto a img/, models/ y targets/) y cárgalo en el <head> de cada página:

     Páginas en la raíz (index.html, etc.):
       <script src="js/pixeles.js" defer></script>

     Páginas dentro de /ar/:
       <script src="../js/pixeles.js" defer></script>

   Para contar clics, agrega estos atributos a los botones o enlaces:
     data-track="whatsapp"   → clic en un botón de WhatsApp
     data-track="ar-start"   → clic en "Iniciar cámara" de la demo de RA
     data-track-label="..."  → (opcional) nombre del botón para los reportes
   ===================================================================== */
(function () {
  'use strict';

  /* ---------------- AJUSTES EDITABLES ---------------- */

  // IDs de los píxeles propios de Reality Studio (no uses los de otro negocio).
  var TIKTOK_PIXEL_ID = 'TU_TIKTOK_PIXEL_ID';
  var META_PIXEL_ID   = '1702087627758245';

  // Evento que se envía cuando alguien hace clic en un botón de WhatsApp.
  var EVENTO_WHATSAPP = { meta: 'Lead', tiktok: 'Contact' };

  /* --------------------------------------------------- */

  // Mientras un ID siga siendo "TU_...", ese píxel no se carga.
  var metaActivo   = META_PIXEL_ID.indexOf('TU_') !== 0;
  var tiktokActivo = TIKTOK_PIXEL_ID.indexOf('TU_') !== 0;

  /* ---------------- Meta Pixel ---------------- */
  if (metaActivo) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  /* ---------------- TikTok Pixel ---------------- */
  if (tiktokActivo) {
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      var ttq = w[t] = w[t] || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (t, e) {
        t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
      };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (t) {
        for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
        return e;
      };
      ttq.load = function (e, n) {
        var r = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r;
        ttq._t = ttq._t || {}; ttq._t[e] = +new Date();
        ttq._o = ttq._o || {}; ttq._o[e] = n || {};
        var s = document.createElement('script');
        s.type = 'text/javascript'; s.async = !0; s.src = r + '?sdkid=' + e + '&lib=' + t;
        var first = document.getElementsByTagName('script')[0];
        first.parentNode.insertBefore(s, first);
      };

      ttq.load(TIKTOK_PIXEL_ID);
      ttq.page();
    }(window, document, 'ttq');
  }

  /* ---------------- Envío de eventos ---------------- */
  function metaTrack(nombre, datos, personalizado) {
    try {
      if (metaActivo && window.fbq) {
        window.fbq(personalizado ? 'trackCustom' : 'track', nombre, datos || {});
      }
    } catch (e) { /* un fallo del píxel nunca debe afectar la página */ }
  }

  function tiktokTrack(nombre, datos) {
    try {
      if (tiktokActivo && window.ttq) window.ttq.track(nombre, datos || {});
    } catch (e) { /* idem */ }
  }

  // Un solo listener para todo el sitio. Funciona también con enlaces cuyo href
  // cambia por JavaScript (como el de WhatsApp de la demo de RA).
  document.addEventListener('click', function (event) {
    var el = event.target && event.target.closest ? event.target.closest('[data-track]') : null;
    if (!el) return;

    var tipo = el.getAttribute('data-track');
    var etiqueta = el.getAttribute('data-track-label') || document.title;

    if (tipo === 'whatsapp') {
      metaTrack(EVENTO_WHATSAPP.meta, { content_name: etiqueta });
      tiktokTrack(EVENTO_WHATSAPP.tiktok, { content_name: etiqueta });
    } else if (tipo === 'ar-start') {
      metaTrack('IniciarDemoAR', { content_name: etiqueta }, true);
      tiktokTrack('ClickButton', { content_name: etiqueta });
    }
  }, true);
})();