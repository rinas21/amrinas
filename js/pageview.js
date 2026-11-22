/*
 * Minimal page-view counter for rinas.tech.
 *
 * Loaded by one line in every page's <head>:
 *   <script defer src="https://rinas.tech/js/pageview.js"></script>
 *
 * Counts are stored by the free, no-signup CountAPI service. Only a page
 * path is sent - no cookies, IDs, or other personal information.
 */
(function () {
  'use strict';

  var API = 'https://countapi.mileshilliard.com/api/v1';
  var PREFIX = 'rinas_tech_pv_';

  if (location.hostname !== 'rinas.tech' && location.hostname !== 'www.rinas.tech') return;
  if (window.self !== window.top) return;                       // ignore iframes
  if (document.visibilityState !== 'visible') return;           // ignore previews/background tabs
  if (navigator.webdriver || /(bot|crawler|spider|slurp|headless|curl|wget|python-requests|playwright|puppeteer|selenium)/i.test(navigator.userAgent || '')) return;

  // Use the path only: query strings and fragments never create extra entries.
  var path = location.pathname.split(/[?#]/)[0].replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
  if (path === '/index.html') path = '/';
  if (/\.(xml|json|txt|css|js|png|jpe?g|gif|svg|ico|woff2?)$/i.test(path)) return;

  // base64url keeps keys short, unique and URL-safe.
  var key = PREFIX + btoa(path).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  var display = document.querySelector('[data-pageviews]');     // optional, absent by default

  fetch(API + '/hit/' + key, {
    mode: 'cors', credentials: 'omit', cache: 'no-store', keepalive: true
  }).then(function (res) {
    return res.ok ? res.json() : null;
  }).then(function (data) {
    if (display && data && typeof data.value === 'number') display.textContent = String(data.value);
  }).catch(function () { /* a failed count must never affect the page */ });
})();
