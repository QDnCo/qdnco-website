/* QDnCo US pages: enquiry form, trade picker, lead cost calculator, region choice.
   Shares phone checking, lead sending and tracking with js/us-tools/widget.js as window.QDUsa. */
(function () {
  'use strict';

  var LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzfTd1BieV-6g4OFB99RTufHTYxhFdS9J0w3qHik2IxxPDlJ2ss8Xkugcs10VINJBKb/exec';
  var MAX_LEAD_PRICE = 5000;
  var MESSAGES = {
    name: 'Enter your name.',
    company: 'Enter your business name.',
    email: 'Enter an email address, like name@company.com.',
    phone: 'Enter a phone number with area code.',
    trade: 'Choose your trade.',
    city: 'Enter the city and state you serve.',
    spend: 'Choose a range. A rough one is fine.',
  };

  /** @param {string} name @param {object} params @returns {void} */
  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  /**
   * Splits what people type into a number and an extension. Without a leading +, it must be a US number.
   * @param {string} raw @returns {{number:string, extension:string}|null} null when it cannot be dialled
   */
  function parsePhone(raw) {
    var parts = /^(.*?)(?:[\s,]*(?:ext\.?|extension|x|#)\s*(\d{1,6}))?$/i.exec(raw.trim());
    if (!parts || !/^[+\d\s().\/\u2010-\u2015-]+$/.test(parts[1])) return null;
    var digits = parts[1].replace(/\D/g, '');
    var extension = parts[2] || '';
    if (parts[1].charAt(0) === '+' && digits.charAt(0) !== '1') return digits.length >= 8 && digits.length <= 15 ? { number: '+' + digits, extension: extension } : null;
    var local = digits.length === 11 && digits.charAt(0) === '1' ? digits.slice(1) : digits;
    return /^[2-9]\d{9}$/.test(local) ? { number: '+1 ' + local, extension: extension } : null;
  }

  /** @param {string} field @param {string} value @returns {boolean} */
  function isValid(field, value) {
    if (field === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (field === 'phone') return parsePhone(value) !== null;
    return value.length > 0;
  }

  /** Tells the styled dropdown (us-select.js) that its select changed in code. @param {HTMLElement} control @returns {void} */
  function syncDropdown(control) {
    control.dispatchEvent(new Event('qd:sync'));
  }

  /** @param {HTMLFormElement} form @param {string} field @returns {boolean} */
  function checkField(form, field) {
    var control = form.elements[field];
    var ok = isValid(field, control.value.trim());
    control.setAttribute('aria-invalid', String(!ok));
    document.getElementById('e-' + field).textContent = ok ? '' : MESSAGES[field];
    syncDropdown(control);
    return ok;
  }

  /** Maps the US fields to the ones the sheet and CRM already store. @param {HTMLFormElement} form @returns {object} */
  function buildLead(form) {
    var get = function (field) { return form.elements[field].value.trim(); };
    var phone = parsePhone(get('phone'));
    var spend = get('spend');
    var lead = {
      name: get('name'),
      phone: phone.number,
      email: get('email'),
      project: ('US: ' + get('company') + ' (' + get('trade') + ')' + (phone.extension ? ', phone ext. ' + phone.extension : '')).slice(0, 200),
      catchment: 'United States, ' + get('city'),
      budget: /^Not /.test(spend) ? spend : 'Ad spend ' + spend + ' per month',
      source: 'US page',
    };
    return Object.assign(lead, window.QDLeadCapture.context(location.href, document.referrer));
  }

  /** @param {HTMLFormElement} form @returns {void} */
  function showDone(form) {
    var done = document.getElementById('lead-done');
    form.hidden = true;
    done.hidden = false;
    done.focus();
  }

  /** @param {HTMLButtonElement} button @param {boolean} busy @returns {void} */
  function setBusy(button, busy) {
    button.disabled = busy;
    button.setAttribute('aria-busy', String(busy));
    button.textContent = busy ? 'Sending' : button.dataset.label;
  }

  /** The same answers sent again keep their receipt number, so a retry is not stored twice. @param {object} lead @param {{signature:string, id:string}} last @returns {void} */
  function addReceipt(lead, last) {
    var signature = JSON.stringify(lead);
    if (last.signature !== signature) { last.signature = signature; last.id = window.QDLeadCapture.requestId(); }
    lead.request_id = last.id;
  }

  /** Sends a lead from a calculator to the same place as the form. @param {object} lead @returns {Promise<object>} */
  function sendLead(lead) {
    var full = Object.assign(lead, window.QDLeadCapture.context(location.href, document.referrer));
    full.request_id = window.QDLeadCapture.requestId();
    return window.QDLeadCapture.send(LEAD_ENDPOINT, full);
  }

  /** @param {HTMLFormElement} form @param {HTMLButtonElement} button @param {{signature:string, id:string}} last @returns {Promise<void>} */
  async function sendForm(form, button, last) {
    var status = document.getElementById('form-status');
    status.textContent = '';
    setBusy(button, true);
    try {
      var lead = buildLead(form);
      addReceipt(lead, last);
      await window.QDLeadCapture.send(LEAD_ENDPOINT, lead);
      track('generate_lead', { form_name: 'us_plan', site_region: 'us' });
      showDone(form);
    } catch (error) {
      console.error('lead_send_failed', error);
      track('lead_form_error', { form_name: 'us_plan', site_region: 'us' });
      status.textContent = 'We could not confirm that your details arrived. They are still in the form, so please try again, or email qdnco01@gmail.com.';
    } finally {
      setBusy(button, false);
    }
  }

  /** @param {HTMLFormElement} form @returns {void} */
  function setUpForm(form) {
    var button = form.querySelector('button[type=submit]');
    var last = { signature: '', id: '' };
    var recheck = function (event) {
      var control = event.target;
      if (MESSAGES[control.name] && control.value.trim()) checkField(form, control.name);
    };
    button.dataset.label = button.textContent;
    // Rendered disabled, so that without this script the browser cannot put the answers in the address bar.
    button.disabled = false;
    form.addEventListener('focusout', recheck);
    form.addEventListener('change', recheck);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (button.disabled) return;
      var failed = Object.keys(MESSAGES).filter(function (field) { return !checkField(form, field); });
      if (failed.length) form.elements[failed[0]].focus();
      else sendForm(form, button, last);
    });
  }

  /** Same arithmetic as calculate() in scripts/generate/us/calculator.mjs. @returns {object} */
  function calculate(cpl, spend, good, booked, fee) {
    var leads = spend / cpl;
    var goodLeads = leads * good / 100;
    var jobs = goodLeads * booked / 100;
    var total = spend + fee;
    return { leads: leads, perGoodLead: total / goodLeads, jobs: jobs, perJob: total / jobs, feeShare: fee / total };
  }

  /** @param {number} value @returns {string} */
  function money(value) {
    return '$' + Math.round(value).toLocaleString('en-US');
  }

  /** @param {number} value @returns {string} small counts keep one decimal so 0.4 never reads as 0 */
  function count(value) {
    return value < 10 ? String(Math.round(value * 10) / 10) : Math.round(value).toLocaleString('en-US');
  }

  /** @param {string} id @returns {HTMLElement} */
  function byId(id) {
    return document.getElementById(id);
  }

  /** Colors the part of each slider left of its handle. @param {HTMLElement} box @returns {void} */
  function fillSliders(box) {
    box.querySelectorAll('input[type=range]').forEach(function (slider) {
      slider.style.setProperty('--p', (slider.value - slider.min) / (slider.max - slider.min) * 100 + '%');
    });
  }

  /** @param {number} cpl @returns {boolean} */
  function isUsablePrice(cpl) {
    return cpl >= 1 && cpl <= MAX_LEAD_PRICE;
  }

  /** Shows the results for the current inputs, or dashes when the lead price cannot be used. @param {number} fee @param {string} note where the price comes from @returns {void} */
  function showCosts(fee, note) {
    var cpl = Number(byId('c-cpl').value);
    var spend = Number(byId('c-spend').value);
    var good = Number(byId('c-good').value);
    var booked = Number(byId('c-booked').value);
    var usable = isUsablePrice(cpl);
    var out = calculate(cpl, spend, good, booked, fee);
    var show = function (id, text) { byId(id).textContent = usable ? text : '–'; };
    byId('o-spend').textContent = money(spend);
    byId('o-good').textContent = good + '%';
    byId('o-booked').textContent = booked + '%';
    byId('cpl-note').textContent = usable ? note : 'Enter a lead price between $1 and $5,000.';
    show('r-good', money(out.perGoodLead));
    show('r-leads', count(out.leads));
    show('r-jobs', count(out.jobs));
    show('r-job', money(out.perJob));
    byId('r-share').textContent = Math.round(out.feeShare * 100) + '%';
  }

  /** @param {HTMLElement} box @returns {void} */
  function setUpCalculator(box) {
    var fee = Number(box.dataset.fee);
    var benchmarks = JSON.parse(box.dataset.cpl);
    var published = function () { return benchmarks[byId('c-trade').value][box.querySelector('input[name=c-source]:checked').value]; };
    var update = function () {
      var isPublished = Number(byId('c-cpl').value) === published().cpl;
      showCosts(fee, isPublished ? published().note : 'Your own number.');
      fillSliders(box);
    };
    var applyBenchmark = function () {
      byId('c-cpl').value = published().cpl;
      update();
    };
    box.addEventListener('input', function (event) {
      if (event.target.id === 'c-trade' || event.target.name === 'c-source') applyBenchmark();
      else update();
    });
    box.addEventListener('submit', function (event) { event.preventDefault(); });
    onTradePick(function (trade) {
      if (!benchmarks[trade]) return;
      byId('c-trade').value = trade;
      syncDropdown(byId('c-trade'));
      applyBenchmark();
    });
    applyBenchmark();
  }

  /** Runs now for the checked trade (browsers restore it on reload) and again on every change. @param {(trade:string, label:string) => void} handler @returns {void} */
  function onTradePick(handler) {
    document.querySelectorAll('input[name=trade-pick]').forEach(function (radio) {
      var run = function () { handler(radio.value, radio.closest('label').textContent.trim()); };
      radio.addEventListener('change', run);
      if (radio.checked) run();
    });
  }

  /** Carries the hero's trade choice into the form, unless the visitor already chose one there. @param {HTMLFormElement} form @returns {void} */
  function syncTradeToForm(form) {
    var chosenInForm = false;
    var started = false;
    form.elements.trade.addEventListener('change', function () { chosenInForm = true; });
    onTradePick(function (trade, label) {
      if (started) track('us_trade_pick', { trade: trade });
      if (!started || chosenInForm) return;
      form.elements.trade.value = label;
      syncDropdown(form.elements.trade);
    });
    started = true;
  }

  /** Remembers a switch to the India site so the US redirect leaves this visitor alone. @returns {void} */
  function setUpRegionLink() {
    document.querySelectorAll('[data-region]').forEach(function (link) {
      link.addEventListener('click', function () {
        document.cookie = 'qd_region=' + link.dataset.region + ';path=/;max-age=31536000;samesite=lax' + (location.protocol === 'https:' ? ';secure' : '');
      });
    });
  }

  /** Closes the mobile menu after a link is used. @returns {void} */
  function setUpMenu() {
    var menu = document.querySelector('.menu');
    if (!menu) return;
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) menu.open = false;
    });
  }

  window.QDUsa = { parsePhone: parsePhone, sendLead: sendLead, track: track };

  var form = document.getElementById('lead-form');
  var calculator = document.getElementById('calc');
  if (form) { setUpForm(form); syncTradeToForm(form); }
  if (calculator) setUpCalculator(calculator);
  setUpRegionLink();
  setUpMenu();
})();
