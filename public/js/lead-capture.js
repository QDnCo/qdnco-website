(function (root) {
  'use strict';
  const fields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  /*
   * Every lead goes to two places at once: the Google Apps Script (Sheet +
   * email alert, the endpoint each caller passes in) and the Vyostra AI CRM.
   * The form id is public by design, the same id Vyostra's own form widget
   * puts in a page; no API key is involved.
   */
  const VYOSTRA = {
    endpoint: 'https://vyostra.com/api/forms/leads',
    formId: 'a60aafd4-1e2d-4c08-a99a-3f9847f684dd',
  };
  // Lead field -> answer label on the Vyostra lead. Vyostra reads name, phone,
  // project and budget from these labels into its own CRM columns.
  const VYOSTRA_LABELS = [
    ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['project', 'Project'], ['catchment', 'Market'],
    ['budget', 'Budget'], ['role', 'Role'], ['service_name', 'Service'], ['quote', 'Quoted fee'],
    ['addons', 'Add-ons'], ['estimate', 'Estimate summary'], ['source', 'Source'],
    ['utm_source', 'UTM source'], ['utm_medium', 'UTM medium'], ['utm_campaign', 'UTM campaign'],
    ['utm_content', 'UTM content'], ['utm_term', 'UTM term'], ['referrer', 'Referrer'],
    ['request_id', 'Request ID'],
  ];

  /*
   * First-touch attribution (owner yes, 6 Dec 2026): 24 of 27 website leads arrived with no source
   * because UTM tags were read only from the page the form was sent from. On the first page of a
   * visit we now keep the landing path, the outside referrer and any tags/click ids in localStorage
   * (30 days), and fill them into the lead when the submit page has none. No query data beyond the
   * named tags is stored.
   */
  const FIRST_TOUCH_KEY = 'qd_first_touch';
  const AI_HOSTS = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$/i;
  const SEARCH_HOSTS = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|yahoo\.com|yandex\.[a-z]+|ecosia\.org)$/i;
  const SOCIAL_HOSTS = /(^|\.)(facebook\.com|instagram\.com|linkedin\.com|lnkd\.in|t\.co|x\.com|twitter\.com|youtube\.com|whatsapp\.com|wa\.me)$/i;

  function channelFor(tags, refHost, clickIds) {
    if (tags.utm_source) return { utm_source: tags.utm_source, utm_medium: tags.utm_medium || '' };
    if (clickIds.gclid) return { utm_source: 'google', utm_medium: 'cpc (gclid)' };
    if (clickIds.fbclid) return { utm_source: 'meta', utm_medium: 'social (fbclid)' };
    if (!refHost) return { utm_source: '(direct)', utm_medium: '(none)' };
    const host = refHost.replace(/^www\./, '');
    if (AI_HOSTS.test(host)) return { utm_source: host, utm_medium: 'ai-assistant' };
    if (SEARCH_HOSTS.test(host)) return { utm_source: host.split('.')[0] === 'google' ? 'google' : host, utm_medium: 'organic' };
    if (SOCIAL_HOSTS.test(host)) return { utm_source: host, utm_medium: 'social' };
    return { utm_source: host, utm_medium: 'referral' };
  }

  function readFirstTouch() {
    try {
      const saved = JSON.parse(root.localStorage.getItem(FIRST_TOUCH_KEY) || 'null');
      if (saved && Date.now() - saved.at < 30 * 864e5) return saved;
    } catch (_) {}
    return null;
  }

  function recordFirstTouch(pageUrl, referrer) {
    try {
      const page = new URL(pageUrl);
      let refHost = '';
      try { refHost = referrer ? new URL(referrer).host : ''; } catch (_) {}
      const internal = refHost && refHost.replace(/^www\./, '') === page.host.replace(/^www\./, '');
      const tags = {};
      for (const field of fields) tags[field] = (page.searchParams.get(field) || '').trim().slice(0, 200);
      const clickIds = { gclid: page.searchParams.get('gclid') || '', fbclid: page.searchParams.get('fbclid') || '' };
      const hasNewSignal = tags.utm_source || clickIds.gclid || clickIds.fbclid || (refHost && !internal);
      if (readFirstTouch() && !hasNewSignal) return; // keep the original first touch on internal clicks
      const touch = { at: Date.now(), landing: page.origin + page.pathname, referrer: internal ? '' : (refHost ? 'https://' + refHost : ''), tags, clickIds };
      Object.assign(touch, { channel: channelFor(tags, internal ? '' : refHost, clickIds) });
      root.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(touch));
    } catch (_) {}
  }

  if (root.location && root.document) recordFirstTouch(root.location.href, root.document.referrer);

  function context(pageUrl, referrer) {
    const page = new URL(pageUrl);
    const result = { page: page.origin + page.pathname, referrer: '' };
    for (const field of fields) result[field] = (page.searchParams.get(field) || '').trim().slice(0, 200);
    try { result.referrer = referrer ? new URL(referrer).origin : ''; } catch (_) {}
    const touch = readFirstTouch();
    if (touch) {
      if (!result.utm_source) {
        for (const field of fields) if (touch.tags && touch.tags[field]) result[field] = touch.tags[field];
        if (!result.utm_source && touch.channel) Object.assign(result, touch.channel);
      }
      if (touch.referrer && (!result.referrer || result.referrer === page.origin)) result.referrer = touch.referrer;
      if (touch.landing && !result.utm_content) result.utm_content = 'landing:' + touch.landing.replace(/^https?:\/\/[^/]+/, '');
    } else if (!result.utm_source) {
      let refHost = '';
      try { refHost = referrer ? new URL(referrer).host : ''; } catch (_) {}
      if (refHost && refHost.replace(/^www\./, '') === page.host.replace(/^www\./, '')) refHost = '';
      Object.assign(result, channelFor({}, refHost, { gclid: page.searchParams.get('gclid') || '', fbclid: page.searchParams.get('fbclid') || '' }));
    }
    return result;
  }

  function requestId() {
    if (root.crypto && root.crypto.randomUUID) return root.crypto.randomUUID();
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  async function post(fetcher, url, init, timeoutMs, read) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetcher(url, { ...init, method: 'POST', mode: 'cors', credentials: 'omit', redirect: 'follow', signal: controller.signal });
      if (!response.ok || response.type === 'opaque') throw new Error('receipt_unconfirmed');
      return read(await response.json());
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * The sheet backend has no email column and drops fields it does not know, so an
   * email address (US form) travels inside catchment, which it stores and emails.
   */
  function sheetLead(lead) {
    if (!lead.email) return lead;
    const market = String(lead.catchment || '').slice(0, 90);
    return { ...lead, catchment: market + ' | Email: ' + String(lead.email).slice(0, 100) };
  }

  /* The Sheet is what sends the email alert. If the first try fails while Vyostra succeeds, the visitor
     sees "received" and nobody is told (this hid enquiries from 18 Nov to 2 Dec 2026), so try again.
     The backend ignores a repeated request_id, so a retry cannot create a second row. */
  async function sendToSheetWithRetry(fetcher, endpoint, lead, timeoutMs, delays) {
    for (let attempt = 0; ; attempt++) {
      try {
        return await sendToSheet(fetcher, endpoint, lead, timeoutMs);
      } catch (error) {
        if (attempt >= delays.length) throw error;
        await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      }
    }
  }

  function sendToSheet(fetcher, endpoint, lead, timeoutMs) {
    const init = { headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(sheetLead(lead)) };
    return post(fetcher, endpoint, init, timeoutMs, (receipt) => {
      if (!receipt || receipt.ok !== true) throw new Error('receipt_unconfirmed');
      if (receipt.request_id && receipt.request_id !== lead.request_id) throw new Error('receipt_mismatch');
      return receipt;
    });
  }

  function vyostraAnswers(lead) {
    const answers = {};
    for (const [field, label] of VYOSTRA_LABELS) {
      if (lead[field]) answers[label] = String(lead[field]).slice(0, 2000);
    }
    return answers;
  }

  function sendToVyostra(fetcher, vyostra, lead, timeoutMs) {
    // Path only: a query string can carry unrelated personal data.
    const page = String(lead.page || '').split(/[?#]/)[0];
    const sourceUrl = page || (root.location ? root.location.origin + '/' : 'https://qdnco.com/');
    const body = JSON.stringify({ formId: vyostra.formId, sourceUrl, customFields: vyostraAnswers(lead) });
    return post(fetcher, vyostra.endpoint, { headers: { 'Content-Type': 'application/json' }, body }, timeoutMs, (reply) => {
      if (!reply || reply.success !== true) throw new Error('crm_unconfirmed');
      return { ok: true, request_id: lead.request_id, via: 'vyostra' };
    });
  }

  /**
   * Sends to the Sheet and to Vyostra in parallel and resolves with the first
   * confirmed receipt, so the visitor waits for the faster one. Rejects only
   * when neither confirms. `options.vyostra: null` sends to the Sheet only.
   */
  async function send(endpoint, lead, options) {
    const settings = options || {};
    const fetcher = settings.fetch || root.fetch.bind(root);
    const timeoutMs = settings.timeoutMs || 25000;
    const vyostra = settings.vyostra === undefined ? VYOSTRA : settings.vyostra;
    const sends = [sendToSheetWithRetry(fetcher, endpoint, lead, timeoutMs, settings.retryDelays || [2000, 6000])];
    if (vyostra) sends.push(sendToVyostra(fetcher, vyostra, lead, timeoutMs));
    // Report which destination took the lead (GA4 'lead_delivery'), so a broken sheet or CRM path is
    // visible in analytics even while the visitor sees "received" from the other one (2 Dec 2026).
    Promise.allSettled(sends).then((results) => {
      const gtag = root.gtag;
      if (typeof gtag !== 'function') return;
      gtag('event', 'lead_delivery', {
        sheet: results[0].status === 'fulfilled' ? 'ok' : 'failed',
        crm: vyostra ? (results[1].status === 'fulfilled' ? 'ok' : 'failed') : 'off',
      });
    });
    try {
      return await Promise.any(sends);
    } catch (_) {
      throw new Error('receipt_unconfirmed');
    }
  }

  root.QDLeadCapture = Object.freeze({ context, requestId, send, vyostraAnswers });
})(globalThis);
