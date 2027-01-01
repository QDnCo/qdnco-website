// @ts-check
/**
 * Runs every <div data-us-tool="estimate|budget|lead-cost|compare"> on the USA pages.
 * Fields carry data-in, results carry data-out with data-fmt. Arithmetic is in engine.js; the HTML is written by
 * scripts/generate/us/tool-parts.mjs. The ad budget estimate asks for a name and phone first, like the India and Dubai one.
 */
(function () {
  'use strict';
  const G = /** @type {any} */ (globalThis);
  const T = G.QDUsTools;
  const OPEN_KEY = 'qd_us_estimate_open';
  if (!T) return;

  const dollars = (/** @type {number} */ n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
  /** @type {Record<string, (n:number) => string>} */
  const FORMATS = {
    money: dollars,
    count: (n) => (n < 10 ? String(Math.round(n * 10) / 10) : Math.round(n).toLocaleString('en-US')),
    up: (n) => Math.ceil(n - 1e-9).toLocaleString('en-US'),
    pct: (n) => Math.round(n * 100) + '%',
    cents: (n) => '$' + n.toFixed(2),
  };

  /** @param {HTMLElement} box @returns {Record<string, any>} numbers by field name; the trade and source stay text */
  function read(box) {
    /** @type {Record<string, any>} */
    const values = { fee: Number(box.dataset.fee || 0) };
    box.querySelectorAll('[data-in]').forEach((el) => {
      const input = /** @type {HTMLInputElement} */ (el);
      const key = input.dataset.in || '';
      if (input.type === 'radio') { if (input.checked) values[key] = input.value; return; }
      values[key] = input.tagName === 'SELECT' ? input.value : Math.max(0, Number(input.value) || 0);
    });
    return values;
  }

  /** @param {HTMLElement} box @param {Record<string, number|null>} results @returns {void} */
  function show(box, results) {
    box.querySelectorAll('[data-out]').forEach((el) => {
      const out = /** @type {HTMLElement} */ (el);
      const value = results[out.dataset.out || ''];
      const usable = typeof value === 'number' && Number.isFinite(value);
      out.textContent = usable ? FORMATS[out.dataset.fmt || 'count'](value) : out.dataset.empty || '–';
    });
  }

  /** Keeps the number beside each slider, and its colored part, in step. @param {HTMLElement} box @returns {void} */
  function syncSliders(box) {
    box.querySelectorAll('input[type=range]').forEach((el) => {
      const slider = /** @type {HTMLInputElement} */ (el);
      const min = Number(slider.min), max = Number(slider.max), value = Number(slider.value);
      slider.style.setProperty('--p', (value - min) / (max - min) * 100 + '%');
      const label = box.querySelector('output[for="' + slider.id + '"]');
      if (label) label.textContent = slider.dataset.unit === 'money' ? dollars(value) : value + (slider.dataset.unit || '');
    });
  }

  /** @param {Record<string, any>} v @returns {string} */
  function compareSummary(v) {
    const a = T.sourceCosts({ spend: v.spendA, leads: v.leadsA, booked: v.bookedA, paid: v.paidA }).perPaid;
    const b = T.sourceCosts({ spend: v.spendB, leads: v.leadsB, booked: v.bookedB, paid: v.paidB }).perPaid;
    if (a === null || b === null) return 'Add at least one paid job to each source to compare them.';
    if (Math.round(a) === Math.round(b)) return 'Both sources cost about the same for each paid job.';
    return (a < b ? 'Source A' : 'Source B') + ' costs ' + dollars(Math.abs(a - b)) + ' less for each paid job.';
  }

  /** @param {Record<string, any>} v @returns {Record<string, number|null>} */
  function compareResults(v) {
    /** @type {Record<string, number|null>} */
    const out = {};
    for (const side of ['A', 'B']) {
      const costs = T.sourceCosts({ spend: v['spend' + side], leads: v['leads' + side], booked: v['booked' + side], paid: v['paid' + side] });
      for (const key of Object.keys(costs)) out[key + side] = costs[key];
    }
    return out;
  }

  /** @param {HTMLElement} box @param {Record<string, any>} rates @returns {void} */
  function update(box, rates) {
    const v = read(box);
    const tool = box.dataset.usTool;
    syncSliders(box);
    if (tool === 'estimate') show(box, T.estimate(v, rates[v.trade]));
    else if (tool === 'budget') show(box, T.budget(v, rates[v.trade]));
    else if (tool === 'lead-cost') show(box, T.leadCost(v));
    else show(box, compareResults(v));
    const summary = box.querySelector('[data-summary]');
    if (summary) summary.textContent = compareSummary(v);
  }

  /** Loads a trade's published starting values. @param {HTMLElement} box @param {Record<string, any>} rates @returns {void} */
  function applyTrade(box, rates) {
    const rate = rates[read(box).trade];
    for (const [field, value] of [['jobSearch', rate.search.job], ['jobLsa', rate.lsa.job]]) {
      /** @type {HTMLInputElement} */ (box.querySelector('[data-in=' + field + ']')).value = value === null ? '' : String(value);
    }
    const close = /** @type {HTMLInputElement} */ (box.querySelector('[data-in=close]'));
    const note = box.querySelector('[data-note]');
    close.value = String(rate.close);
    if (note) note.textContent = rate.note;
  }

  /** The trade buttons at the top of /usa/ also set the calculator. @param {HTMLSelectElement} select @returns {void} */
  function followTradePicker(select) {
    document.querySelectorAll('input[name=trade-pick]').forEach((el) => {
      const radio = /** @type {HTMLInputElement} */ (el);
      const run = () => {
        if (!Array.from(select.options).some((option) => option.value === radio.value)) return;
        select.value = radio.value;
        select.dispatchEvent(new Event('qd:sync'));
        select.dispatchEvent(new Event('input', { bubbles: true }));
      };
      radio.addEventListener('change', run);
      if (radio.checked) run();
    });
  }

  /** @returns {boolean} */
  function alreadyOpen() {
    try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (_) { return false; /* private mode: ask again */ }
  }

  /** @returns {void} */
  function rememberOpen() {
    try { localStorage.setItem(OPEN_KEY, '1'); } catch (_) { /* private mode: asked again next visit */ }
  }

  /** What the visitor saw, in one line for the sheet and CRM. @param {HTMLElement} box @param {Record<string, any>} rates @param {string} name @param {{number:string, extension:string}} phone @returns {object} */
  function estimateLead(box, rates, name, phone) {
    const v = read(box);
    const r = T.estimate(v, rates[v.trade]);
    const trade = /** @type {HTMLSelectElement} */ (box.querySelector('[data-in=trade]')).selectedOptions[0].text;
    const estimate = 'Search ' + dollars(v.search) + ' + LSA ' + dollars(v.lsa) + ' a month; average job ' + (v.jobSearch ? dollars(v.jobSearch) : 'not given') + ' from Search, ' + (v.jobLsa ? dollars(v.jobLsa) : 'not given') + ' from LSA' +
      '; shown: ' + FORMATS.count(r.leads) + ' leads, ' + FORMATS.count(r.booked) + ' booked, ' + FORMATS.count(r.paid) + ' paid jobs';
    return { name, phone: phone.number, project: 'US: Google Ads calculator (' + trade + ')' + (phone.extension ? ', phone ext. ' + phone.extension : ''),
      catchment: 'United States', budget: 'Ad spend ' + dollars(r.spend) + ' per month', estimate, source: 'US page' };
  }

  /** @param {HTMLFormElement} gate @param {string} field @param {string} message @returns {void} */
  function setError(gate, field, message) {
    const input = /** @type {HTMLInputElement} */ (gate.elements.namedItem(field));
    input.setAttribute('aria-invalid', String(Boolean(message)));
    const line = document.getElementById(input.getAttribute('aria-describedby') || '');
    if (line) line.textContent = message;
  }

  /** @param {HTMLFormElement} gate @returns {{name:string, phone:{number:string, extension:string}}|null} null after showing what is missing */
  function checkGate(gate) {
    const field = (/** @type {string} */ id) => /** @type {HTMLInputElement} */ (gate.elements.namedItem(id));
    const name = field('name').value.trim();
    const phone = G.QDUsa.parsePhone(field('phone').value);
    setError(gate, 'name', name ? '' : 'Enter your name.');
    setError(gate, 'phone', phone ? '' : 'Enter a phone number with area code.');
    if (!name) field('name').focus();
    else if (!phone) field('phone').focus();
    return name && phone ? { name, phone } : null;
  }

  /** Name and phone first. The estimate opens at once and the enquiry is sent behind it. @param {HTMLElement} box @param {Record<string, any>} rates @returns {void} */
  function setUpGate(box, rates) {
    const gate = /** @type {HTMLFormElement|null} */ (box.querySelector('[data-gate]'));
    const results = /** @type {HTMLElement|null} */ (box.querySelector('[data-results]'));
    const status = /** @type {HTMLElement|null} */ (box.querySelector('[data-gate-status]'));
    if (!gate || !results || !status || !G.QDUsa) return;
    const open = () => { gate.hidden = true; results.hidden = false; };
    const button = /** @type {HTMLButtonElement} */ (gate.querySelector('button'));
    button.disabled = false;
    if (alreadyOpen()) open();
    gate.addEventListener('submit', async (event) => {
      event.preventDefault();
      const answers = checkGate(gate);
      if (!answers) return;
      open();
      results.focus({ preventScroll: true });
      status.textContent = 'Here is your estimate. Sending your details…';
      try {
        await G.QDUsa.sendLead(estimateLead(box, rates, answers.name, answers.phone));
        rememberOpen();
        G.QDUsa.track('generate_lead', { form_name: 'us_estimate', site_region: 'us' });
        status.textContent = 'Here is your estimate. We have your number and will get in touch about it.';
      } catch (error) {
        console.error('estimate_lead_failed', error);
        G.QDUsa.track('lead_form_error', { form_name: 'us_estimate', site_region: 'us' });
        status.textContent = 'Here is your estimate. We could not confirm that your details arrived, so please use the plan form below as well.';
      }
    });
  }

  /** @param {HTMLElement} box @returns {void} */
  function mount(box) {
    const rates = JSON.parse(box.dataset.rates || '{}');
    const trade = /** @type {HTMLSelectElement|null} */ (box.querySelector('[data-in=trade]'));
    let used = false;
    box.addEventListener('input', (event) => {
      if (event.target === trade) applyTrade(box, rates);
      update(box, rates);
      if (!used && event.isTrusted && G.QDUsa) { used = true; G.QDUsa.track('us_calculator_used', { calculator: box.dataset.usTool, site_region: 'us' }); }
    });
    const fields = box.querySelector('form.calc-in');
    if (fields) fields.addEventListener('submit', (event) => event.preventDefault());
    setUpGate(box, rates);
    if (trade) followTradePicker(trade);
    update(box, rates);
  }

  document.querySelectorAll('[data-us-tool]').forEach((box) => mount(/** @type {HTMLElement} */ (box)));
})();
