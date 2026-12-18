/* Meta (Facebook) Pixel for the festive season page.
   Loads only after the visitor taps Accept on the cookie banner (consent.js), and fires
   PageView only then. Declining keeps the page fully working with no Meta scripts or cookies. */
(function () {
  'use strict';
  var PIXEL_ID = '1159802896829724';

  function granted() {
    try { return localStorage.getItem('bh_consent_v3') === 'granted'; } catch (e) { return false; }
  }

  function load() {
    if (window.__bhMeta) return;
    window.__bhMeta = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  window.addEventListener('bh:consent', load);
  if (granted()) load();
})();
