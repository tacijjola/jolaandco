/*
  consent.js — cookie banner + Google Analytics 4 for every page of jolaandco.com.

  One file, loaded in <head> of the React page (public/index.html) and every static page:
    <script src="/consent.js"></script>

  How it works (Google Consent Mode v2, "basic" setup):
  - Consent defaults are set to "denied" before anything else.
  - Google's gtag.js is NOT downloaded until the visitor clicks Accept, so with no choice
    or Reject, no Google cookies are set and no requests go to Google at all.
  - Accept: analytics_storage -> "granted", gtag.js loads, a page view is sent.
    Ad storage stays "denied" (the site runs no ads).
  - The choice is kept in localStorage ("jola-consent") for 12 months, then asked again.
  - Any element with a data-cookie-settings attribute reopens the banner (footer links).
  - Reject after an earlier Accept deletes the _ga cookies and reloads the page.
*/
(function () {
  var GA_ID = 'G-VQKDQ4R087';
  var KEY = 'jola-consent';
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted'
  });

  function readChoice() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && (saved.choice === 'granted' || saved.choice === 'denied') &&
          Date.now() - saved.time < MAX_AGE_MS) {
        return saved.choice;
      }
    } catch (e) { /* no storage or bad value: ask again */ }
    return null;
  }

  function saveChoice(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, time: Date.now() })); } catch (e) {}
  }

  var gaLoaded = false;
  function startAnalytics() {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (gaLoaded) return;
    gaLoaded = true;
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function deleteGaCookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid' || name === '_gat') {
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' +
            (d ? '; domain=' + d : '');
        });
      }
    });
  }

  /* ---------- banner ---------- */

  var CSS =
    '#jc-banner{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:2147483000;' +
    'max-width:560px;margin:0 auto;background:#fff;color:#2D3644;' +
    'border:1px solid rgba(45,54,68,.13);border-top:3px solid #9F8551;border-radius:14px;' +
    'box-shadow:0 10px 30px rgba(45,54,68,.18);padding:1.2rem 1.3rem;' +
    "font-family:'Segoe UI',system-ui,-apple-system,sans-serif;font-size:.9rem;line-height:1.55}" +
    '#jc-banner[hidden]{display:none}' +
    '#jc-banner h2{font-size:1rem;font-weight:700;margin:0 0 .35rem}' +
    '#jc-banner p{margin:0 0 1rem;color:#5A6472}' +
    '#jc-banner a{color:#7A6438;text-decoration:underline}' +
    '#jc-banner .jc-btns{display:flex;gap:.6rem;flex-wrap:wrap}' +
    '#jc-banner button{flex:1 1 140px;font:inherit;font-weight:600;cursor:pointer;' +
    'padding:.6rem 1rem;border-radius:10px;border:1px solid #2D3644;background:#fff;color:#2D3644}' +
    '#jc-banner button:hover{background:#2D3644;color:#fff}' +
    '#jc-banner button:focus-visible{outline:2px solid #9F8551;outline-offset:2px}' +
    '[data-cookie-settings]{cursor:pointer}' +
    'button[data-cookie-settings]{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline}';

  var banner = null;

  function buildBanner() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    banner = document.createElement('div');
    banner.id = 'jc-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'jc-title');
    banner.setAttribute('aria-describedby', 'jc-text');
    banner.hidden = true;
    banner.innerHTML =
      '<h2 id="jc-title">Cookies on this site</h2>' +
      '<p id="jc-text">I\'d like to use Google Analytics to see how many people visit and which pages ' +
      'they read. It sets cookies, so it only runs if you say yes. No ads, and I never see who you are. ' +
      '<a href="/privacy">Privacy &amp; cookies</a></p>' +
      '<div class="jc-btns">' +
      '<button type="button" data-jc="denied">Reject</button>' +
      '<button type="button" data-jc="granted">Accept</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-jc]');
      if (btn) choose(btn.getAttribute('data-jc'));
    });
  }

  function showBanner(focus) {
    if (!banner) buildBanner();
    banner.hidden = false;
    if (focus === true) {
      var first = banner.querySelector('button');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function hideBanner() { if (banner) banner.hidden = true; }

  function choose(choice) {
    var before = readChoice();
    saveChoice(choice);
    hideBanner();
    if (choice === 'granted') {
      startAnalytics();
    } else {
      gtag('consent', 'update', { analytics_storage: 'denied' });
      deleteGaCookies();
      // GA was already running on this page: reload so it stops completely.
      if (before === 'granted' || gaLoaded) location.reload();
    }
  }

  window.jolaConsent = { open: function () { showBanner(true); }, choice: readChoice };

  // Footer "Cookie settings" links (works for React-rendered elements too).
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (el) { e.preventDefault(); showBanner(true); }
  });

  var current = readChoice();
  if (current === 'granted') startAnalytics();

  function onReady() {
    if (!banner) buildBanner();
    if (!readChoice()) showBanner();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
})();
