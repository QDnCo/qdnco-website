/* QDnCo US pages: enquiry form, trade picker, lead cost calculator, region choice. */
(function () {
  'use strict';

  var LEAD_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzfTd1BieV-6g4OFB99RTufHTYxhFdS9J0w3qHik2IxxPDlJ2ss8Xkugcs10VINJBKb/exec';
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

  /** @param {string} raw @returns {string} E.164-style number; ten digits are treated as US */
  function usPhone(raw) {
    var digits = raw.replace(/\D/g, '');
    if (raw.trim().charAt(0) === '+') return '+' + digits;
    if (digits.length === 10) return '+1 ' + digits;
    if (digits.length === 11 && digits.charAt(0) === '1') return '+1 ' + digits.slice(1);
    return digits;
  }

  /** @param {string} field @param {string} value @returns {boolean} */
  function isValid(field, value) {
    if (field === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (field === 'phone') {
      var digits = usPhone(value).replace(/\D/g, '');
      return /^[+0-9\s().-]+$/.test(value) && digits.length >= 11 && digits.length <= 15;
    }
    return value.length > 0;
  }

  /** @param {HTMLFormElement} form @param {string} field @returns {boolean} */
  function checkField(form, field) {
    var control = form.elements[field];
    var ok = isValid(field, control.value.trim());
    control.setAttribute('aria-invalid', String(!ok));
    document.getElementById('e-' + field).textContent = ok ? '' : MESSAGES[field];
    return ok;
  }

  /** Maps the US fields to the ones the sheet and CRM already store. @param {HTMLFormElement} form @returns {object} */
  function buildLead(form) {
    var get = function (field) { return form.elements[field].value.trim(); };
    var lead = {
      name: get('name'),
      phone: usPhone(get('phone')),
      email: get('email'),
      project: ('US: ' + get('company') + ' (' + get('trade') + ')').slice(0, 200),
      catchment: 'United States, ' + get('city'),
      budget: 'Ad spend ' + get('spend') + ' per month',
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

  /** @param {HTMLFormElement} form @returns {void} */
  function setUpForm(form) {
    var fields = Object.keys(MESSAGES);
    var status = document.getElementById('form-status');
    var button = form.querySelector('button[type=submit]');
    var label = button.textContent;
    var pending = { signature: '', id: '' };
    // Rendered disabled, so that without this script the browser cannot put the answers in the address bar.
    button.disabled = false;

    form.addEventListener('focusout', function (event) {
      var control = event.target;
      if (MESSAGES[control.name] && control.value.trim()) checkField(form, control.name);
    });
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (button.disabled) return;
      var failed = fields.filter(function (field) { return !checkField(form, field); });
      if (failed.length) { form.elements[failed[0]].focus(); return; }
      var lead = buildLead(form);
      var signature = JSON.stringify(lead);
      if (pending.signature !== signature) pending = { signature: signature, id: window.QDLeadCapture.requestId() };
      lead.request_id = pending.id;
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      button.textContent = 'Sending';
      status.textContent = '';
      try {
        await window.QDLeadCapture.send(LEAD_ENDPOINT, lead);
        track('generate_lead', { form_name: 'us_plan', site_region: 'us' });
        showDone(form);
      } catch (error) {
        console.error('lead_send_failed', error);
        track('lead_form_error', { form_name: 'us_plan', site_region: 'us' });
        status.textContent = 'We could not confirm that your details arrived. They are still in the form, so please try again, or email qdnco01@gmail.com.';
      } finally {
        button.disabled = false;
        button.removeAttribute('aria-busy');
        button.textContent = label;
      }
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

  /** Recomputes the results from the current inputs. @param {number} fee @returns {void} */
  function showCosts(fee) {
    var cpl = Number(byId('c-cpl').value);
    var spend = Number(byId('c-spend').value);
    var good = Number(byId('c-good').value);
    var booked = Number(byId('c-booked').value);
    byId('o-spend').textContent = money(spend);
    byId('o-good').textContent = good + '%';
    byId('o-booked').textContent = booked + '%';
    if (!(cpl > 0)) return;
    var out = calculate(cpl, spend, good, booked, fee);
    byId('r-good').textContent = money(out.perGoodLead);
    byId('r-leads').textContent = count(out.leads);
    byId('r-jobs').textContent = count(out.jobs);
    byId('r-job').textContent = money(out.perJob);
    byId('r-share').textContent = Math.round(out.feeShare * 100) + '%';
  }

  /** @param {HTMLElement} box @returns {void} */
  function setUpCalculator(box) {
    var fee = Number(box.dataset.fee);
    var benchmarks = JSON.parse(box.dataset.cpl);

    function useBenchmark() {
      var source = box.querySelector('input[name=c-source]:checked').value;
      var published = benchmarks[byId('c-trade').value][source];
      byId('c-cpl').value = published.cpl;
      byId('cpl-note').textContent = published.note;
      showCosts(fee);
    }
    box.addEventListener('input', function (event) {
      if (event.target.id === 'c-trade' || event.target.name === 'c-source') useBenchmark();
      else showCosts(fee);
    });
    box.addEventListener('submit', function (event) { event.preventDefault(); });
    onTradePick(function (trade) {
      if (!benchmarks[trade]) return;
      byId('c-trade').value = trade;
      useBenchmark();
    });
    useBenchmark();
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
      if (started && !chosenInForm) form.elements.trade.value = label;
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

  var form = document.getElementById('lead-form');
  var calculator = document.getElementById('calc');
  if (form) { setUpForm(form); syncTradeToForm(form); }
  if (calculator) setUpCalculator(calculator);
  setUpRegionLink();
  setUpMenu();
})();
