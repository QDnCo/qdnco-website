/* QDnCo US pages: replaces the browser's dropdown list with one in the site's own style.
   The real <select> stays in the page and keeps the value, so the form and calculator read it as before.
   Touch screens keep their built-in picker, and without this script the plain <select> still works. */
(function (root) {
  'use strict';

  var TICK = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.6 3.6 7.4-8"/></svg>';
  var TYPE_PAUSE_MS = 600;
  var open = null;

  /** @param {string} tag @param {Record<string, string>} attributes @returns {HTMLElement} */
  function make(tag, attributes) {
    var node = document.createElement(tag);
    Object.keys(attributes).forEach(function (name) { node.setAttribute(name, attributes[name]); });
    return node;
  }

  /** Builds the button and list next to a select. @param {HTMLSelectElement} select @returns {object} the dropdown's parts */
  function build(select) {
    var label = document.querySelector('label[for="' + select.id + '"]');
    label.id = label.id || 'l-' + select.id;
    var box = make('div', { class: 'dd' });
    var button = make('button', { type: 'button', class: 'dd-btn', role: 'combobox', id: 'b-' + select.id, 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': 'm-' + select.id, 'aria-labelledby': label.id + ' b-' + select.id });
    var list = make('ul', { class: 'dd-list', role: 'listbox', id: 'm-' + select.id, 'aria-labelledby': label.id });
    list.hidden = true;
    if (select.hasAttribute('aria-describedby')) button.setAttribute('aria-describedby', select.getAttribute('aria-describedby'));
    var choices = Array.from(select.options).filter(function (option) { return option.value; });
    var items = choices.map(function (option, i) {
      var item = make('li', { role: 'option', id: 'm-' + select.id + '-' + i });
      item.innerHTML = '<span></span>' + TICK;
      item.firstChild.textContent = option.textContent;
      list.appendChild(item);
      return item;
    });
    box.append(button, list);
    return { select: select, box: box, button: button, list: list, choices: choices, items: items, active: 0, typed: '', typedAt: 0 };
  }

  /** Copies the select's value and error state to the visible button. @param {object} dd @returns {void} */
  function refresh(dd) {
    var chosen = dd.select.options[dd.select.selectedIndex];
    dd.button.textContent = chosen ? chosen.textContent : '';
    dd.button.classList.toggle('is-empty', !dd.select.value);
    dd.button.setAttribute('aria-invalid', dd.select.getAttribute('aria-invalid') || 'false');
    dd.items.forEach(function (item, i) { item.setAttribute('aria-selected', String(dd.choices[i] === chosen)); });
  }

  /** @param {object} dd @param {number} index @returns {void} */
  function setActive(dd, index) {
    dd.active = Math.max(0, Math.min(dd.items.length - 1, index));
    dd.items.forEach(function (item, i) { item.classList.toggle('is-active', i === dd.active); });
    dd.button.setAttribute('aria-activedescendant', dd.items[dd.active].id);
    dd.items[dd.active].scrollIntoView({ block: 'nearest' });
  }

  /** @returns {void} */
  function hide() {
    if (!open) return;
    open.list.hidden = true;
    open.box.classList.remove('is-open', 'is-up');
    open.button.setAttribute('aria-expanded', 'false');
    open.button.removeAttribute('aria-activedescendant');
    open = null;
  }

  /** Opens below the button, or above it when there is more room there. @param {object} dd @returns {void} */
  function show(dd) {
    hide();
    open = dd;
    dd.list.hidden = false;
    var place = dd.button.getBoundingClientRect();
    var below = root.innerHeight - place.bottom;
    dd.box.classList.toggle('is-up', below < dd.list.offsetHeight + 16 && place.top > below);
    dd.box.classList.add('is-open');
    dd.button.setAttribute('aria-expanded', 'true');
    setActive(dd, Math.max(0, dd.choices.indexOf(dd.select.options[dd.select.selectedIndex])));
  }

  /** @param {object} dd @param {number} index @returns {void} */
  function choose(dd, index) {
    dd.select.selectedIndex = dd.choices[index].index;
    hide();
    dd.select.dispatchEvent(new Event('input', { bubbles: true }));
    dd.select.dispatchEvent(new Event('change', { bubbles: true }));
    refresh(dd);
  }

  /** Jumps to the next choice that starts with the letters typed. @param {object} dd @param {string} letter @returns {void} */
  function typeAhead(dd, letter) {
    var now = Date.now();
    dd.typed = now - dd.typedAt > TYPE_PAUSE_MS ? letter : dd.typed + letter;
    dd.typedAt = now;
    var match = dd.choices.findIndex(function (option) { return option.textContent.replace(/^\$/, '').toLowerCase().indexOf(dd.typed.toLowerCase()) === 0; });
    if (match >= 0) setActive(dd, match);
  }

  /** @param {object} dd @param {KeyboardEvent} event @returns {void} */
  function onKey(dd, event) {
    var key = event.key;
    var isOpen = open === dd;
    var letter = key.length === 1 && key !== ' ' && !event.metaKey && !event.ctrlKey && !event.altKey;
    var moves = { ArrowDown: dd.active + 1, ArrowUp: dd.active - 1, Home: 0, End: dd.items.length - 1 };
    if (key === 'Tab') { hide(); return; }
    if (key === 'Escape' && !isOpen) return;
    if (!letter && !(key in moves) && ['Enter', ' ', 'Escape'].indexOf(key) < 0) return;
    event.preventDefault();
    if (key === 'Escape') { hide(); return; }
    if (!isOpen) { show(dd); if (letter) typeAhead(dd, key); return; }
    if (letter) typeAhead(dd, key);
    else if (key in moves) setActive(dd, moves[key]);
    else choose(dd, dd.active);
  }

  /** @param {object} dd @returns {void} */
  function listen(dd) {
    dd.button.addEventListener('click', function () { if (open === dd) hide(); else show(dd); });
    dd.button.addEventListener('keydown', function (event) { onKey(dd, event); });
    dd.button.addEventListener('blur', hide);
    dd.list.addEventListener('mousedown', function (event) { event.preventDefault(); });
    dd.items.forEach(function (item, i) {
      item.addEventListener('click', function () { choose(dd, i); });
      item.addEventListener('mousemove', function () { if (dd.active !== i) setActive(dd, i); });
    });
    // The label and the form's error handling focus the select; pass that on to the button.
    dd.select.addEventListener('focus', function () { dd.button.focus(); });
    dd.select.addEventListener('qd:sync', function () { refresh(dd); });
    root.addEventListener('pageshow', function () { refresh(dd); });
  }

  /** @param {HTMLSelectElement} select @returns {void} */
  function enhance(select) {
    var dd = build(select);
    select.classList.add('vh');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.after(dd.box);
    listen(dd);
    refresh(dd);
  }

  if (root.matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('main select').forEach(enhance);
})(window);
