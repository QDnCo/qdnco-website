/* QDnCo page enquiry (29 Dec 2026).
   Guides, answers, service and area pages had one link back to the homepage form and nothing else.
   This puts a three-field form and WhatsApp in the closing block of the page being read, plus a
   two-button bar on phones. Without this script the block keeps its plain links. */
(function () {
  'use strict';
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzfTd1BieV-6g4OFB99RTufHTYxhFdS9J0w3qHik2IxxPDlJ2ss8Xkugcs10VINJBKb/exec';
  var CAPTURE = '/js/lead-capture.js?v=2026-12-29-1';
  var WA = 'https://wa.me/918861179992?text=' + encodeURIComponent('Hi QDnCo, I would like a marketing plan for my project.');
  var region = location.pathname.indexOf('/dubai/') === 0 ? 'dubai' : 'india';
  var loading;

  function track(name, extra) {
    if (window.gtag) window.gtag('event', name, Object.assign({ form_name: 'page', site_region: region }, extra || {}));
  }

  function loadCapture() {
    if (window.QDLeadCapture) return Promise.resolve();
    if (!loading) {
      loading = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = CAPTURE;
        s.onload = resolve;
        s.onerror = function () { loading = null; s.remove(); reject(new Error('capture_unavailable')); };
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text) node.textContent = text;
    return node;
  }

  function field(label, attrs) {
    var wrap = el('label', { class: 'pe-field' });
    wrap.appendChild(el('span', {}, label));
    wrap.appendChild(el('input', attrs));
    return wrap;
  }

  function styles() {
    var css = '.pe-form{display:grid;gap:.8rem;grid-template-columns:repeat(3,minmax(0,1fr));margin:0 0 1rem;max-width:900px}' +
      '.pe-field{display:grid;gap:.3rem;font:500 .9rem/1.3 system-ui,sans-serif}' +
      '.pe-field input{width:100%;min-height:48px;padding:.6rem .8rem;border-radius:12px;border:1px solid rgba(var(--ink-rgb),.55);background:var(--page);color:var(--ink);font:400 16px/1.3 system-ui,sans-serif}' +
      '.pe-field input:focus-visible,.pe-send:focus-visible,.pe-bar a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}' +
      '.pe-send{grid-column:1/-1;justify-self:start;min-height:50px;padding:.7rem 1.5rem;border:0;border-radius:999px;background:#5B32C8;color:#fff;font:600 1rem/1.2 system-ui,sans-serif;cursor:pointer}' +
      '.pe-send[disabled]{opacity:.65;cursor:wait}.pe-note{grid-column:1/-1;margin:0!important;font-size:.9rem}' +
      '.pe-bar{display:none}' +
      '@media(max-width:760px){.pe-form{grid-template-columns:1fr}.pe-send{justify-self:stretch}' +
      '.pe-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;gap:.6rem;padding:.6rem .8rem calc(.6rem + env(safe-area-inset-bottom));background:var(--page);border-top:1px solid rgba(var(--ink-rgb),.2)}' +
      '.pe-bar[hidden]{display:none}.pe-bar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;text-decoration:none;font:600 1rem/1.2 system-ui,sans-serif;background:#5B32C8;color:#fff}' +
      '.pe-bar a+a{background:transparent;color:var(--ink);border:1px solid rgba(var(--ink-rgb),.55)}body.pe-pad{padding-bottom:76px}}' +
      '@media print{.pe-form,.pe-bar{display:none!important}}';
    document.head.appendChild(el('style', {}, css));
  }

  function build(band) {
    var form = el('form', { class: 'pe-form', id: 'enquiry' });
    form.appendChild(field('Your name', { name: 'name', required: '', maxlength: '120', autocomplete: 'name' }));
    form.appendChild(field('Phone / WhatsApp', { name: 'phone', required: '', type: 'tel', minlength: '8', maxlength: '30', inputmode: 'tel', autocomplete: 'tel' }));
    form.appendChild(field('Project or company (optional)', { name: 'project', maxlength: '200', autocomplete: 'organization' }));
    var send = el('button', { type: 'submit', class: 'pe-send' }, 'Get my free plan');
    form.appendChild(send);
    var note = el('p', { class: 'pe-note', role: 'status' }, 'Within 24 hours you get a campaign plan, a pricing estimate and a call with our team. We use your details only to respond to this enquiry.');
    form.appendChild(note);

    var pending = null, busy = false, opened = false;
    form.addEventListener('focusin', function () {
      loadCapture().catch(function () {});
      if (!opened) { opened = true; track('lead_form_open'); }
    });
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (busy) return;
      var data = new FormData(form);
      var lead = { name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(),
        project: String(data.get('project')).trim() || 'Not given', catchment: 'Not given', budget: 'Not decided yet' };
      var digits = lead.phone.replace(/\D/g, '');
      if (!lead.name || digits.length < 8 || digits.length > 15 || !/^[+0-9\s().-]+$/.test(lead.phone)) {
        note.textContent = 'Please enter your name and a valid phone number, with the country code.';
        return;
      }
      busy = true; send.disabled = true; send.textContent = 'Sending…';
      try {
        await loadCapture();
        var signature = JSON.stringify(lead);
        if (!pending || pending.signature !== signature) pending = { signature: signature, id: window.QDLeadCapture.requestId() };
        Object.assign(lead, window.QDLeadCapture.context(location.href, document.referrer));
        lead.source = 'page form';
        lead.request_id = pending.id;
        lead.submitted = new Date().toISOString();
        await window.QDLeadCapture.send(ENDPOINT, lead);
        track('generate_lead');
        form.replaceChildren(el('p', { class: 'pe-note', role: 'status' }, 'Received. We will review your project and call you. For anything urgent, message us on WhatsApp.'));
      } catch (error) {
        track('lead_form_error');
        note.textContent = 'We could not confirm that this reached us. Please try again, or message us on WhatsApp.';
        send.disabled = false; send.textContent = 'Get my free plan';
      } finally { busy = false; }
    });

    // The first link that is a button of its own, not one inside a sentence: insertBefore needs a direct child.
    var first = [].filter.call(band.children, function (c) { return c.tagName === 'A'; })[0] || null;
    band.insertBefore(form, first);
    band.querySelectorAll('a[href*="#contact"]').forEach(function (a) { a.hidden = true; a.style.display = 'none'; });
    if (!band.querySelector('a[href*="wa.me"]')) band.appendChild(el('a', { href: WA, target: '_blank', rel: 'noopener' }, 'Chat on WhatsApp'));
    return form;
  }

  function bar(form) {
    var box = el('div', { class: 'pe-bar', role: 'group', 'aria-label': 'Contact QDnCo' });
    box.appendChild(el('a', { href: '#enquiry' }, 'Get my free plan'));
    box.appendChild(el('a', { href: WA, target: '_blank', rel: 'noopener' }, 'WhatsApp'));
    document.body.appendChild(box);
    document.body.classList.add('pe-pad');
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { box.hidden = entries[0].isIntersecting; }).observe(form);
    }
  }

  function start() {
    var bands = [].filter.call(document.querySelectorAll('.cta-band'), function (b) {
      return !b.closest('[data-qd-estimate]') && b.querySelector('a[href*="#contact"]');
    });
    if (!bands.length || document.getElementById('enquiry')) return;
    styles();
    bar(build(bands[bands.length - 1]));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
