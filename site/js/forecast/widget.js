// @ts-check
/**
 * Pricing section. Name and phone are asked before the forecast is shown (owner, 29 Dec 2026; it was
 * open from 2 Dec, and enquiries from the calculator dropped). Our fee stays visible. Two boxes side by side, India (₹) or Dubai (AED) from data-market.
 *   Left:  "What your ad spend can deliver": Meta and Google monthly spend and the average price per unit in,
 *          4-month projection out (leads, qualified leads, site visits, bookings), from js/forecast/engine.js.
 *   Right: "What we charge to deliver it": the retainer from js/estimate/catalog.js (one source of truth for
 *          prices), the 4-month revenue pipeline and ROAS on ad spend (retainer excluded),
 *          which appears with the forecast. The phone step goes through QDLeadCapture.
 * Mounts on every <div data-qd-forecast data-market="india|dubai">.
 */
(function () {
  'use strict';
  const G = /** @type {any} */ (globalThis);
  const F = G.QDForecast;
  if (!F) return;
  const CAT = () => G.QDEstimateCatalog;

  const MK = {
    india: {
      cur: '₹', tax: 'GST', taxPct: '18%', feeTax: '+ GST',
      spend: { meta: 50000, google: 50000, max: 3000000, step: 50000 },
      chips: [100000, 200000, 500000, 1000000],
      price: { def: 15000000, min: 2000000, max: 1500000000, hint: 'What a home or plot sells for (up to ₹150 Cr)' },
      visit: 'Site visits', book: 'Bookings', feeUnit: 'campaign', endpointMarket: 'India',
      how: [
        '18% of the ad spend you enter goes to GST. The rest is what actually reaches Meta and Google.',
        'Cost per lead falls as campaigns learn, to about ₹550 (Meta and Google blended) by Month 4.',
        'A lead is qualified only when location, configuration and budget all match: 40% in Month 1, rising to 60% by Month 4.',
        '10% of qualified leads come for a site visit, and 10% of site visits book.',
        'Bookings follow site visits by about a month, so each month’s bookings come from the previous month’s site visits. Revenue pipeline = bookings × your average price per unit.',
        'Month 1 is mostly setup: about two weeks for the market research report, governance, creatives and your approvals, access to your assets and the marketing-to-sales pipeline. Ads run for about the last two weeks, so Month 1 targets leads and site visits, not bookings.',
        'ROAS = revenue pipeline ÷ the ad spend you entered. Our fee is never counted.',
        'Example at ₹1 lakh a month: ₹82,000 after GST → Month 4 ≈ 149 leads → 90 qualified → 9 site visits. Bookings: 1 in 4 months, in Month 4. Month 4’s site visits book after the 4 months and are not counted.',
      ],
      foot: 'Ad spend is paid by you directly to Meta and Google, never through us. Fees exclude 18% GST.',
    },
    dubai: {
      cur: 'AED ', tax: 'VAT', taxPct: '5%', feeTax: '+ VAT',
      spend: { meta: 8000, google: 12000, max: 150000, step: 1000 },
      chips: [20000, 40000, 60000, 100000],
      price: { def: 2000000, min: 500000, max: 60000000, hint: 'What a home or unit sells for (up to AED 60M)' },
      visit: 'Meetings / viewings', book: 'Deals', feeUnit: 'project', endpointMarket: 'Dubai',
      how: [
        '5% of the ad spend you enter goes to UAE VAT. The rest is what actually reaches Meta and Google.',
        'Cost per enquiry, from our Dubai plans: Meta about AED 400 falling to AED 375, Google about AED 650 falling to AED 600.',
        'A lead is qualified only when it matches the brief (owner or buyer, community, value, timeline, consent): 30% in Month 1, rising to 40%.',
        'About 40% of qualified leads reach a meeting or viewing, and about one in three of those signs.',
        'Deals follow meetings by about a month, so each month’s deals come from the previous month’s meetings. Revenue pipeline = deals × your average price per unit.',
        'Month 1 is mostly setup: about two weeks for the market research report, governance, creatives and your approvals, access to your assets and the marketing-to-sales pipeline. Ads run for about the last two weeks, so Month 1 targets leads and meetings, not deals.',
        'ROAS = revenue pipeline ÷ the ad spend you entered. Our fee is never counted.',
      ],
      foot: 'Ad spend is paid by you directly to Meta and Google, never through us. Fees exclude 5% VAT.',
    },
  };

  const h = (tag, attrs, kids) => {
    const el = document.createElement(tag);
    for (const k in attrs || {}) { if (k === 'text') el.textContent = attrs[k]; else el.setAttribute(k, attrs[k]); }
    (kids || []).forEach((c) => c && el.append(c));
    return el;
  };
  let uid = 0;

  function fmt(market) {
    if (market === 'dubai') {
      const full = (n) => 'AED ' + Math.round(n).toLocaleString('en-US');
      const short = (n) => n >= 1e6 ? 'AED ' + (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M' : n >= 1e4 ? 'AED ' + Math.round(n / 1e3) + 'K' : full(n);
      return { full, short, num: (n) => Math.round(n).toLocaleString('en-US') };
    }
    const full = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const trim = (x) => (x.indexOf('.') >= 0 ? x.replace(/0+$/, '').replace(/\.$/, '') : x);   // only decimal zeros
    const short = (n) => n >= 1e7 ? '₹' + Number(trim((n / 1e7).toFixed(n >= 1e8 ? 0 : 2))).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' Cr'
      : n >= 1e5 ? '₹' + trim((n / 1e5).toFixed(n >= 1e6 ? 1 : 2)) + ' L' : full(n);
    return { full, short, num: (n) => Math.round(n).toLocaleString('en-IN') };
  }

  function field(id, label, hint, cur, per) {
    const wrap = h('div', { class: 'qdf-field' });
    const top = h('div', { class: 'qdf-field-top' }, [h('label', { for: id, text: label }), h('span', { class: 'qdf-hint', text: hint })]);
    const input = /** @type {HTMLInputElement} */ (h('input', { id, type: 'text', inputmode: 'numeric', autocomplete: 'off' }));
    const box = h('div', { class: 'qdf-money' }, [h('span', { text: cur.trim(), 'aria-hidden': 'true' }), input, h('span', { class: 'qdf-per', text: per })]);
    const range = /** @type {HTMLInputElement} */ (h('input', { type: 'range', 'aria-label': label + ' slider' }));
    wrap.append(top, box, range);
    return { wrap, input, range };
  }

  /** The developer fee for one campaign (India) or one project (Dubai), from the same table as the fee calculator.
   *  Null when the catalog did not load: the card then says the fee is quoted instead of showing a stale number. */
  function developerFee(cat, market) {
    const first = cat && cat.rates && cat.rates.developer && cat.rates.developer[0];
    if (!first) return null;
    return market === 'dubai' ? Math.round((first * cat.dubai.aedBase) / cat.dubai.inrBase) : first;
  }

  function mount(host) {
    if (host.dataset.qdfMounted) return;
    const market = host.dataset.market === 'dubai' ? 'dubai' : 'india';
    const C = MK[market], f = fmt(market);
    const cat = CAT();
    const svc = (id, fb) => { const s = cat && cat.services ? cat.services.find((x) => x.id === id) : null; return s ? { ...fb, ...s } : fb; };
    const ADS = svc('ads', { label: 'Facebook, Instagram & Google ads', includes: [] });
    const FEE = developerFee(cat, market);
    const RECOMMENDED = market === 'india' && cat ? cat.recommendedAdSpendInr : 0;
    host.dataset.qdfMounted = '1';
    const n = ++uid;
    let meta = C.spend.meta, google = C.spend.google, price = C.price.def;

    // ---------- left: projection
    const left = h('section', { class: 'qdf-card qdf-left', 'aria-labelledby': 'qdf-h1-' + n });
    left.append(h('p', { class: 'qdf-eyebrow', text: 'Step 1 · your ad spend' }),
      h('h3', { id: 'qdf-h1-' + n, text: 'What your ad spend can deliver' }),
      h('p', { class: 'qdf-lede', text: 'Put in what you plan to spend on Meta and Google each month, and what a unit sells for. Then see the leads, qualified leads, ' + C.visit.toLowerCase() + ' and ' + C.book.toLowerCase() + ' it can produce over four months.' }));
    const fm = field('qdf-meta-' + n, 'Meta ads', 'Facebook + Instagram', C.cur, 'a month');
    const fg = field('qdf-google-' + n, 'Google ads', 'Search + YouTube', C.cur, 'a month');
    const fp = field('qdf-price-' + n, 'Average price per unit', C.price.hint, C.cur, 'per unit');
    fp.wrap.classList.add('qdf-pricefield');
    for (const x of [fm, fg]) { x.range.min = '0'; x.range.max = String(C.spend.max); x.range.step = String(C.spend.step); }
    // the price slider is logarithmic: fine control at everyday prices, still reaching the top of the range
    const L0 = Math.log(C.price.min), L1 = Math.log(C.price.max);
    fp.range.min = '0'; fp.range.max = '1000'; fp.range.step = '1';
    const toPos = (p) => String(Math.round(1000 * (Math.log(Math.min(C.price.max, Math.max(C.price.min, p))) - L0) / (L1 - L0)));
    const fromPos = (v) => { const raw = Math.exp(L0 + (Number(v) / 1000) * (L1 - L0)); const mag = Math.pow(10, Math.floor(Math.log10(raw)) - 1); return Math.round(raw / mag) * mag; };
    const chips = h('div', { class: 'qdf-chips', role: 'group', 'aria-label': 'Quick monthly totals' });
    C.chips.forEach((t) => {
      const b = h('button', { type: 'button', text: f.short(t) + '/mo' });
      b.addEventListener('click', () => { const share = market === 'dubai' ? 0.4 : 0.5; meta = Math.round(t * share); google = t - meta; sync(); track(); });
      chips.append(b);
    });
    const warn = h('p', { class: 'qdf-warn', role: 'status' });
    const tiles = h('div', { class: 'qdf-tiles' });
    const table = h('div', { class: 'qdf-tablewrap' });
    const setup = h('div', { class: 'qdf-setup' }, [
      h('p', { text: 'Month 1: the first two weeks are setup, before any ad spend goes live:' }),
      h('ul', {}, ['Market research and intelligence report', 'Governance: who approves what, and how fast', 'Creatives, written and designed, and your approvals', 'Access to your assets (ad accounts, pages, brochures, site photos) or creating them', 'The marketing-to-sales pipeline: forms, CRM, lead routing and follow-up']
        .map((t) => h('li', { text: t }))),
      h('p', { text: 'Ads run for about the last two weeks. Month 1 targets leads and ' + C.visit.toLowerCase() + ', not ' + C.book.toLowerCase() + '. ' + C.book + ' follow ' + C.visit.toLowerCase() + ' by about a month.' })]);
    const det = h('details', { class: 'qdf-details' }, [h('summary', { text: 'Month by month' }), setup, table]);
    const results = h('div', { class: 'qdf-results', tabindex: '-1' }, [tiles, det]);
    const gate = h('div', { class: 'qdf-gate' });
    left.append(h('div', { class: 'qdf-fields' }, [fm.wrap, fg.wrap, fp.wrap]), chips, warn, gate, results,
      h('details', { class: 'qdf-details qdf-how' }, [h('summary', { text: 'How we calculate this' }), h('ul', {}, C.how.map((t) => h('li', { text: t })))]),
      h('p', { class: 'qdf-foot', text: 'Planning projections, not guarantees.' }));

    // ---------- right: retainer and revenue
    const right = h('section', { class: 'qdf-card qdf-right', 'aria-labelledby': 'qdf-h2-' + n });
    right.append(h('p', { class: 'qdf-eyebrow', text: 'Step 2 · our fee' }), h('h3', { id: 'qdf-h2-' + n, text: 'What we charge to deliver it' }));
    const base = h('div', { class: 'qdf-fee' }, [
      h('div', {}, [h('strong', { text: ADS.label }), h('span', { text: 'Monthly retainer, per ' + C.feeUnit + '. Less per ' + C.feeUnit + ' when you run more.' })]),
      h('div', { class: 'qdf-price' }, [h('b', { text: FEE ? f.full(FEE) : 'On request' }), h('span', { text: FEE ? C.feeTax : '' })]),
    ]);
    const inc = h('ul', { class: 'qdf-inc' }, (ADS.includes || []).map((t) => h('li', { text: t })));
    const other = h('p', { class: 'qdf-foot', text: 'SEO, social media, websites and CRM setup are quoted separately.' });
    const sums = h('dl', { class: 'qdf-sums' });
    const rev = h('div', { class: 'qdf-rev', 'aria-live': 'polite' });

    // phone step: name and number, then the forecast opens. Asked once per browser.
    const cap = h('form', { class: 'qdf-capture', novalidate: 'true' });
    const cName = /** @type {HTMLInputElement} */ (h('input', { name: 'name', placeholder: 'Your name', autocomplete: 'name', maxlength: '120', 'aria-label': 'Your name' }));
    const cPhone = /** @type {HTMLInputElement} */ (h('input', { name: 'phone', type: 'tel', inputmode: 'tel', placeholder: market === 'dubai' ? '+971 50 000 0000' : '+91 98xxx xxxxx', autocomplete: 'tel', maxlength: '30', 'aria-label': 'WhatsApp number' }));
    const cBtn = h('button', { type: 'submit', class: 'qdf-cta', text: 'Show my forecast' });
    const cMsg = h('p', { class: 'qdf-cap-msg', role: 'status' });
    cap.append(h('p', { class: 'qdf-cap-k', text: 'Your forecast is ready. Where should we send a copy?' }), h('div', { class: 'qdf-cap-row' }, [cName, cPhone]), cBtn,
      h('p', { class: 'qdf-foot', text: 'We will contact you about this forecast. We use your details only to respond to this enquiry.' }), cMsg);
    gate.append(cap);
    const OPEN_KEY = 'qd_forecast_open';
    const setOpen = (open) => { cap.hidden = open; cap.style.display = open ? 'none' : ''; for (const el of [results, rev]) el.style.display = open ? '' : 'none'; };
    const remembered = () => { try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (_) { return false; } };
    let sent = false;
    cap.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sent) return;
      const name = cName.value.trim(), phone = cPhone.value.trim(), digits = phone.replace(/\D/g, '');
      if (!name) { cMsg.textContent = 'Please add your name.'; cName.focus(); return; }
      // Same rule as lead-backend.gs: a number it would refuse reaches the CRM but never the Sheet or the email alert.
      if (digits.length < 8 || digits.length > 15 || !/^[+0-9\s().-]+$/.test(phone)) { cMsg.textContent = 'Please add one WhatsApp number with country code, using digits only.'; cPhone.focus(); return; }
      const r = F.forecast(meta, google, price, market).total;
      const summary = 'Meta ' + f.full(meta) + '/mo + Google ' + f.full(google) + '/mo; unit ' + f.full(price) + ' → ' + f.num(r.leads) + ' leads, ' + f.num(r.qualified) + ' qualified, ' + f.num(r.visits) + ' ' + C.visit.toLowerCase() + ', ' + f.num(r.bookings) + ' ' + C.book.toLowerCase() + ', pipeline ' + f.short(r.revenue) + ' (4 months)';
      const LC = G.QDLeadCapture, endpoint = cat && cat.endpoint;
      const lead = Object.assign({ name, phone, project: 'Pricing calculator forecast', catchment: C.endpointMarket, budget: f.short(meta + google) + ' / month', estimate: summary, source: market + ':pricing-forecast' },
        LC ? LC.context(location.href, document.referrer) : {});
      lead.request_id = LC ? LC.requestId() : String(Date.now()); lead.submitted = new Date().toISOString();
      cBtn.setAttribute('disabled', 'true');
      // The visitor has done their part, so the forecast opens now and the enquiry is sent behind it.
      gate.append(cMsg); setOpen(true); results.focus({ preventScroll: true });
      cMsg.textContent = 'Here is your forecast. Sending your copy request…';
      try {
        if (!LC || !endpoint) throw new Error('unavailable');
        await LC.send(endpoint, lead);
        sent = true; cMsg.textContent = 'Here is your forecast. We have your number and will send you a copy.';
        try { localStorage.setItem(OPEN_KEY, '1'); } catch (_) { /* private mode: asked again next visit */ }
        if (G.gtag) G.gtag('event', 'generate_lead', { form_name: 'pricing_forecast', site_region: market });
      } catch (err) {
        cBtn.removeAttribute('disabled');
        const wa = 'https://wa.me/918861179992?text=' + encodeURIComponent('Hi QDnCo, please send my forecast: ' + summary + '. Name: ' + name);
        cMsg.replaceChildren(document.createTextNode('Here is your forecast. We could not confirm that your details reached us. '), h('a', { href: wa, target: '_blank', rel: 'noopener', text: 'Send it on WhatsApp instead' }), document.createTextNode('.'));
      }
    });
    const call = h('button', { type: 'button', class: 'qdf-cta qdf-cta-ghost', text: 'Or book a call ↗' });
    call.addEventListener('click', () => { window.dispatchEvent(new CustomEvent('qd-open-lead', { detail: { source: 'pricing-forecast', meta, google } })); });
    right.append(base, inc, other, sums, rev, call, h('p', { class: 'qdf-foot', text: C.foot }));

    host.replaceChildren(h('div', { class: 'qdf-grid' }, [left, right]));

    // ---------- behaviour
    const parse = (v, cap) => Math.max(0, Math.min(cap, Number(String(v).replace(/[^\d]/g, '')) || 0));
    function sync() {
      fm.input.value = f.num(meta); fg.input.value = f.num(google); fp.input.value = f.num(price);
      fm.range.value = String(Math.min(meta, C.spend.max)); fg.range.value = String(Math.min(google, C.spend.max)); fp.range.value = toPos(price);
      render();
    }
    const SPEND_CAP = C.spend.max * 20;
    fm.input.addEventListener('input', () => { meta = parse(fm.input.value, SPEND_CAP); fm.range.value = String(Math.min(meta, C.spend.max)); render(); });
    fg.input.addEventListener('input', () => { google = parse(fg.input.value, SPEND_CAP); fg.range.value = String(Math.min(google, C.spend.max)); render(); });
    fp.input.addEventListener('input', () => { price = parse(fp.input.value, C.price.max); fp.range.value = toPos(price); render(); });
    for (const x of [fm, fg, fp]) x.input.addEventListener('blur', () => { sync(); track(); });
    fm.range.addEventListener('input', () => { meta = Number(fm.range.value); fm.input.value = f.num(meta); render(); });
    fg.range.addEventListener('input', () => { google = Number(fg.range.value); fg.input.value = f.num(google); render(); });
    fp.range.addEventListener('input', () => { price = fromPos(fp.range.value); fp.input.value = f.num(price); render(); });
    for (const x of [fm, fg, fp]) x.range.addEventListener('change', track);
    let tracked = '';
    function track() {
      const key = meta + '/' + google + '/' + price; if (key === tracked) return; tracked = key;
      if (G.gtag) G.gtag('event', 'forecast_calculated', { meta_spend: meta, google_spend: google, total_spend: meta + google, unit_price: price, site_region: market });
    }

    function render() {
      const r = F.forecast(meta, google, price, market), t = r.total, monthly = meta + google;
      warn.textContent = monthly && monthly < RECOMMENDED ? 'We recommend about ' + f.short(RECOMMENDED) + ' a month or more. The numbers below still show what this budget can do.' : '';
      tiles.replaceChildren(...[
        [f.num(t.leads), 'Leads'], [f.num(t.qualified), 'Qualified leads'], [f.num(t.visits), C.visit], [f.num(t.bookings), C.book],
      ].map(([v, k]) => h('div', { class: 'qdf-tile' }, [h('b', { text: v }), h('span', { text: k })])),
      h('p', { class: 'qdf-tiles-note', text: 'Over 4 months on ' + f.short(t.spend) + ' of ad spend · ' + (t.visits ? 'about ' + f.full(Math.round(t.perVisit / 10) * 10) + ' of ad spend per ' + (market === 'dubai' ? 'meeting' : 'site visit') : 'enter a spend to see results') }));
      const head = h('tr', {}, ['', 'Ad spend', 'Leads', 'Qualified', C.visit, C.book].map((x) => h('th', { scope: 'col', text: x })));
      const body = r.rows.map((m) => h('tr', {}, [h('th', { scope: 'row' }, [document.createTextNode(m.label), m.note ? h('small', { text: m.note }) : null]),
        h('td', { text: f.short(m.spend) }), h('td', { text: f.num(m.leads) }), h('td', { text: f.num(m.qualified) + ' · ' + Math.round(m.qualRate * 100) + '%' }),
        h('td', { text: f.num(m.visits) }), h('td', { text: f.num(m.bookings) })]));
      const foot = h('tr', { class: 'qdf-total' }, [h('th', { scope: 'row', text: '4 months' }), h('td', { text: f.short(t.spend) }), h('td', { text: f.num(t.leads) }), h('td', { text: f.num(t.qualified) }), h('td', { text: f.num(t.visits) }), h('td', { text: f.num(t.bookings) })]);
      table.replaceChildren(h('table', {}, [h('thead', {}, [head]), h('tbody', {}, [...body, foot])]));

      const row = (k, v, strong) => [h('dt', { class: strong ? 'is-strong' : '', text: k }), h('dd', { class: strong ? 'is-strong' : '', text: v })];
      sums.replaceChildren(...(FEE ? [...row('Monthly retainer', f.full(FEE) + ' ' + C.feeTax), ...row('Retainer, 4 months', f.short(FEE * 4))] : []));
      rev.replaceChildren(
        h('p', { class: 'qdf-rev-k', text: 'Projected revenue pipeline influenced in 4 months' }),
        h('p', { class: 'qdf-rev-v', text: price && t.spend ? f.short(t.revenue) : 'Add your price per unit' }),
        h('dl', { class: 'qdf-sums qdf-sums-tight' }, [
          ...row('Ad spend, 4 months (' + C.tax + ' included)', f.short(t.spend)),
          ...row('Of which ' + C.tax + ' (' + C.taxPct + ')', f.short(t.tax)),
          ...row(C.book, f.num(t.bookings)),
          ...row('ROAS on ad spend', t.spend && price ? t.roas.toFixed(0) + '×' : '—', true),
        ]),
        h('p', { class: 'qdf-foot', text: 'Pipeline influenced, not booked sales. ROAS = pipeline ÷ ad spend; our retainer is not included.' }));
    }
    setOpen(remembered());
    sync();
  }

  function mountAll(root) { (root || document).querySelectorAll('[data-qd-forecast]').forEach(mount); }
  G.QDForecastWidget = { mountAll };
  if (document.readyState !== 'loading') mountAll(); else document.addEventListener('DOMContentLoaded', () => mountAll());
  window.dispatchEvent(new Event('qd-forecast-ready'));
})();
