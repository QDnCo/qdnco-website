(function (root) {
  'use strict';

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
    ['first_landing', 'First landing path'], ['first_source', 'First source'], ['first_medium', 'First medium'],
    ['last_landing', 'Last acquisition path'], ['last_source', 'Last source'], ['last_medium', 'Last medium'],
    ['request_id', 'Request ID'],
  ];

  function context(pageUrl, referrer) {
    const page = new URL(pageUrl);
    const result = { page: page.origin + page.pathname, referrer: '' };
    if (root.QDAttribution) return Object.assign(result, root.QDAttribution.context());
    // A blocked or unavailable bootstrap must never prevent submitting a valid form.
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
      if (typeof gtag !== 'function' || !root.QDAttribution?.allowed()) return;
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
