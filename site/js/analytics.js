/* QDnCo analytics: GA4 (with Consent Mode v2 defaults), Microsoft Clarity and
   contact-click events, all in one place.

   Every page carries a tiny inline stub that defines window.gtag (so lead code can
   call it safely) and then loads this file async. Nothing here runs off the
   production host, so localhost and preview servers never reach GA or Clarity. */
(function () {
  'use strict';

  var GA_MEASUREMENT_ID = 'G-GZE73M9Q4M';
  /* Set the real ID from clarity.microsoft.com. While it is the placeholder,
     Clarity is not loaded at all. */
  var CLARITY_PROJECT_ID = 'CLARITY_PROJECT_ID';
  var PRODUCTION_HOSTS = ['qdnco.com', 'www.qdnco.com'];

  /* EEA + UK + CH: ad storage stays denied there until a consent banner exists. */
  var CONSENT_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
    'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK',
    'SI', 'ES', 'SE', 'GB', 'CH'];

  var CLICK_EVENTS = [
    { name: 'whatsapp_click', test: /^(https?:\/\/(wa\.me|api\.whatsapp\.com)\/|whatsapp:)/i },
    { name: 'call_click', test: /^tel:/i },
    { name: 'email_click', test: /^mailto:/i },
  ];

  /** @returns {boolean} */
  function isProductionHost() {
    return PRODUCTION_HOSTS.indexOf(location.hostname) !== -1;
  }

  /** @returns {(...args: unknown[]) => void} */
  function gtagFn() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    return window.gtag;
  }

  /** @param {string} src @returns {void} */
  function loadScript(src) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  /** @param {(...args: unknown[]) => void} gtag @returns {void} */
  function setConsentDefaults(gtag) {
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      region: CONSENT_REGIONS,
    });
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    });
  }

  /** @param {string} pathname @returns {'Dubai' | 'US' | 'India'} */
  function contentGroup(pathname) {
    if (pathname.indexOf('/dubai/') === 0) return 'Dubai';
    if (pathname.indexOf('/usa/') === 0) return 'US';
    return 'India';
  }

  /** @param {(...args: unknown[]) => void} gtag @returns {void} */
  function startGoogleAnalytics(gtag) {
    setConsentDefaults(gtag);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      content_group: contentGroup(location.pathname),
    });
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID);
  }

  /** @returns {void} */
  function startClarity() {
    if (!/^[a-z0-9]{6,}$/i.test(CLARITY_PROJECT_ID) || CLARITY_PROJECT_ID === 'CLARITY_PROJECT_ID') return;
    window.clarity = window.clarity || function () {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    loadScript('https://www.clarity.ms/tag/' + CLARITY_PROJECT_ID);
  }

  /** @param {string} href @returns {string | null} */
  function clickEventFor(href) {
    for (var i = 0; i < CLICK_EVENTS.length; i++) {
      if (CLICK_EVENTS[i].test.test(href)) return CLICK_EVENTS[i].name;
    }
    return null;
  }

  /** @param {MouseEvent} event @returns {void} */
  function onClick(event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var name = clickEventFor(href);
    if (!name) return;
    window.gtag('event', name, { link_url: href, page_location: location.href, transport_type: 'beacon' });
  }

  /** @returns {void} */
  function trackContactClicks() {
    document.addEventListener('click', onClick, true);
  }

  if (!isProductionHost()) return;
  startGoogleAnalytics(gtagFn());
  startClarity();
  trackContactClicks();
})();
