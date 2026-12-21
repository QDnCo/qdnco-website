// Runs on content pages as well as contact forms. Only attribution fields travel between pages.
(function (root) {
  'use strict';
  const fields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  const FIRST = 'qd_first_touch';
  const LAST = 'qd_last_external';
  const ttl = 30 * 86400000;
  const AI_HOSTS = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$/i;
  const SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com|yandex\.[a-z]+|ecosia\.org)$/i;
  const SOCIAL_HOSTS = /(^|\.)(facebook\.com|instagram\.com|linkedin\.com|lnkd\.in|t\.co|x\.com|twitter\.com|youtube\.com|whatsapp\.com|wa\.me)$/i;

  // Explicit media win. A source tag alone is never proof of organic search.
  function taggedMedium(source, medium, hasGclid) {
    if (medium) return medium;
    if (hasGclid && /^google$/i.test(source)) return 'cpc (gclid)';
    if (AI_HOSTS.test(source)) return 'ai-assistant';
    if (/^(?:www[.])?(?:producthunt(?:[.]com)?|codepen(?:[.]io)?|dev[.]to|kaggle(?:[.]com)?|streamlit[.]app)$/i.test(source)) return 'referral';
    return '';
  }

  function channelFor(tags, refHost, clickIds) {
    if (tags.utm_source) return { utm_source: tags.utm_source, utm_medium: taggedMedium(tags.utm_source, tags.utm_medium, clickIds.gclid) };
    if (clickIds.gclid) return { utm_source: 'google', utm_medium: 'cpc (gclid)' };
    if (clickIds.fbclid) return { utm_source: 'meta', utm_medium: 'social (fbclid)' };
    if (!refHost) return { utm_source: '(direct)', utm_medium: '(none)' };
    const host = refHost.replace(/^www\./, '');
    if (AI_HOSTS.test(host)) return { utm_source: host, utm_medium: 'ai-assistant' };
    if (SEARCH_HOSTS.test(host)) return { utm_source: host.split('.')[0] === 'google' ? 'google' : host, utm_medium: 'organic' };
    if (SOCIAL_HOSTS.test(host)) return { utm_source: host, utm_medium: 'social' };
    return { utm_source: host, utm_medium: 'referral' };
  }

  function allowed() {
    if (root.navigator?.globalPrivacyControl || root.navigator?.doNotTrack === '1') return false;
    if (root.QDAnalyticsConsent === false) return false;
    let granted = true;
    for (const entry of root.dataLayer || []) {
      const options = entry?.[2];
      if (entry?.[0] === 'consent' && !options?.region && options?.analytics_storage) {
        granted = options.analytics_storage === 'granted';
      }
    }
    return granted;
  }

  function clean(value) {
    const text = String(value || '').trim().slice(0, 200);
    return /[@?#]|:\/\/|[\r\n]/.test(text) ? '' : text;
  }

  function read(key) {
    try {
      const item = JSON.parse(root.localStorage.getItem(key));
      if (item && Number.isFinite(item.at) && item.at <= Date.now() && Date.now() - item.at < ttl &&
          clean(item.channel?.utm_source) && new URL(item.landing).origin === root.location.origin) {
        // Upgrade stored visits without carrying forward old click IDs or raw URLs.
        const tags = {};
        for (const field of fields) tags[field] = clean(item.tags?.[field]);
        const referrer = item.referrer ? new URL(item.referrer).origin : '';
        return { at: item.at, landing: root.location.origin + new URL(item.landing).pathname, referrer, tags,
          channel: { utm_source: clean(item.channel.utm_source), utm_medium: taggedMedium(clean(item.channel.utm_source), clean(item.channel.utm_medium)) } };
      }
      if (item) root.localStorage.removeItem(key);
    } catch { /* No storage, malformed data or blocked cookies. */ }
    return null;
  }

  function clear() {
    try { for (const key of [FIRST, LAST]) root.localStorage.removeItem(key); } catch {}
  }

  function current() {
    const page = new URL(root.location.href);
    let ref = '';
    try {
      const other = new URL(root.document.referrer);
      if (/^https?:$/.test(other.protocol) &&
          other.hostname.replace(/^www\./, '') !== page.hostname.replace(/^www\./, '')) ref = other.origin;
    } catch {}
    const tags = {};
    for (const field of fields) {
      const value = clean(page.searchParams.get(field));
      if (value) tags[field] = value;
    }
    const ids = { gclid: !!page.searchParams.get('gclid'), fbclid: !!page.searchParams.get('fbclid') };
    const channel = channelFor(tags, ref ? new URL(ref).hostname : '', ids);
    return { at: Date.now(), landing: page.origin + page.pathname, referrer: ref, tags, channel };
  }

  let first, last;
  function capture() {
    if (!allowed()) { first = last = null; clear(); return; }
    const now = current();
    first = read(FIRST) || now;
    last = now.channel.utm_source === '(direct)' ? read(LAST) || first : now;
    try {
      root.localStorage.setItem(FIRST, JSON.stringify(first));
      root.localStorage.setItem(LAST, JSON.stringify(last));
    } catch { /* Current-page attribution remains available in memory. */ }
  }

  function context() {
    if (!allowed()) { first = last = null; clear(); return {}; }
    if (!first || Date.now() - first.at >= ttl || Date.now() - last.at >= ttl) capture();
    const info = {
      first_landing: new URL(first.landing).pathname,
      first_source: first.channel.utm_source, first_medium: first.channel.utm_medium,
      last_landing: new URL(last.landing).pathname,
      last_source: last.channel.utm_source, last_medium: last.channel.utm_medium,
      referrer: last.referrer || '',
    };
    for (const field of fields) info[field] = last.channel[field] || last.tags?.[field] || '';
    return info;
  }

  capture();
  root.QDAttribution = Object.freeze({ context, allowed, taggedMedium });
})(globalThis);
